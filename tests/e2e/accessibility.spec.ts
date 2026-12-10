import { roleLabels } from "../../src/components/auth/destination";
import { randomUUID } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import {
  expect,
  request as requestFactory,
  test,
  type APIRequestContext,
  type Locator,
  type Page,
  type TestInfo,
} from "@playwright/test";
import type { TemplateDetail } from "../../src/server/services/templates";
import type { CampaignDetail } from "../../src/server/services/campaign-types";
import {
  createGoldFixture,
  finishGoldFixture,
  goldItem,
  openGoldPage,
  type GoldFixture,
  type GoldClient,
} from "./fixtures";

test.describe.configure({ mode: "serial" });
const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "mobile360", width: 360, height: 800 },
] as const;
let fixture: GoldFixture;
let api: APIRequestContext | undefined;
let template: TemplateDetail;
let taskId = "";
let failed = false;

test.beforeAll(async () => {
  api = await requestFactory.newContext({ timeout: 60000 });
  fixture = await createGoldFixture(api);
  template = await goldItem<TemplateDetail>(
    fixture,
    fixture.quality,
    "/api/templates",
    {
      name: `${fixture.prefix} Mẫu kiểm bàn phím`,
      groups: [
        {
          title: "Nội dung khảo sát",
          position: 1,
          weight: 1,
          isAssessmentGroup: true,
          questions: [
            {
              label: "Mức độ rõ ràng của nội dung",
              type: "LIKERT",
              position: 1,
              required: true,
              allowNA: true,
              weight: 1,
              scaleMin: 1,
              scaleMax: 5,
              options: [],
            },
            {
              label: "Hình thức học phù hợp",
              type: "SINGLE_CHOICE",
              position: 2,
              required: false,
              allowNA: false,
              weight: 1,
              options: [
                { label: "Trực tiếp", position: 1 },
                { label: "Kết hợp", position: 2 },
              ],
            },
            {
              label: "Tài liệu cần bổ sung",
              type: "MULTIPLE_CHOICE",
              position: 3,
              required: false,
              allowNA: false,
              weight: 1,
              options: [
                { label: "Bài tập", position: 1 },
                { label: "Ví dụ", position: 2 },
              ],
            },
            {
              label: "Có đủ thời gian trao đổi",
              type: "BOOLEAN",
              position: 4,
              required: false,
              allowNA: false,
              weight: 1,
              options: [],
            },
            {
              label: "Góp ý về học phần",
              type: "TEXT",
              position: 5,
              required: false,
              allowNA: false,
              weight: 1,
              options: [],
            },
          ],
        },
      ],
    },
    201,
  );
  const now = Date.now();
  let campaign = await goldItem<CampaignDetail>(
    fixture,
    fixture.quality,
    "/api/campaigns",
    {
      title: `${fixture.prefix} Đợt kiểm bàn phím`,
      semesterId: fixture.semesterId,
      templateId: template.id,
      scope: "SECTIONS",
      sectionIds: [fixture.sectionIds[0]],
      startsAt: new Date(now - 60000).toISOString(),
      endsAt: new Date(now + 3600000).toISOString(),
      minResponses: 5,
      minRate: 0.3,
      warningScore: 3,
      explanationDays: 14,
      mandatory: false,
    },
    201,
  );
  for (const [client, action] of [
    [fixture.quality, "submit"],
    [fixture.training, "confirm"],
    [fixture.leader, "approve"],
  ] as const) {
    campaign = await goldItem<CampaignDetail>(
      fixture,
      client,
      `/api/campaigns/${campaign.id}/${action}`,
      {
        expectedRevision: campaign.revision,
        requestId: randomUUID(),
        ...(action === "confirm"
          ? {
              reason:
                "Đã đối chiếu dữ liệu giả phục vụ kiểm bàn phím và nhãn biểu mẫu.",
            }
          : {}),
      },
    );
  }
  expect(campaign.status).toBe("DANG_MO");
  const task = await fixture.db.surveyTask.findUniqueOrThrow({
    where: {
      campaignId_sectionId_studentId: {
        campaignId: campaign.id,
        sectionId: fixture.sectionIds[0],
        studentId: fixture.students[0].id,
      },
    },
    select: { id: true },
  });
  taskId = task.id;
});

test.afterEach(({ page }, info) => {
  void page;
  if (info.status !== info.expectedStatus) failed = true;
});
test.afterAll(async () => {
  try {
    if (fixture) await finishGoldFixture(fixture, !failed);
  } finally {
    await api?.dispose();
  }
});

async function noOverflow(page: Page) {
  const size = await page.evaluate(() => ({
    viewport: window.innerWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(
    size.content,
    "Không được tràn ngang toàn trang; bảng có vùng cuộn riêng vẫn được phép",
  ).toBeLessThanOrEqual(size.viewport + 1);
  await expect(page.locator("main")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(
    page.locator("input[placeholder], textarea[placeholder]"),
  ).toHaveCount(0);
}

async function visibleKeyboardFocus(locator: Locator) {
  await expect(locator).toBeFocused();
  const style = await locator.evaluate((element) => {
    const css = getComputedStyle(element);
    return {
      outline: css.outlineStyle,
      outlineWidth: parseFloat(css.outlineWidth),
      shadow: css.boxShadow,
    };
  });
  expect(
    (style.outline !== "none" && style.outlineWidth > 0) ||
      style.shadow !== "none",
    "Điều khiển đang focus cần có outline hoặc ring hiển thị",
  ).toBe(true);
}

async function scan(page: Page, info: TestInfo, name: string) {
  await noOverflow(page);
  // Chờ trạng thái giao diện ổn định sau hydration/enable; không đo màu trung gian
  // của transition đang chạy thành màu cuối của điều khiển. Không chờ spinner vô hạn.
  await page.evaluate(async () => {
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => resolve()),
    );
    const transitions = document.getAnimations().filter((animation) => {
      const timing = animation.effect?.getComputedTiming();
      return timing && Number.isFinite(timing.endTime);
    });
    await Promise.all(
      transitions.map((animation) => animation.finished.catch(() => undefined)),
    );
  });
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  await info.attach(`${name}-axe.json`, {
    body: JSON.stringify(
      {
        tool: results.testEngine,
        environment: results.testEnvironment,
        url: results.url,
        timestamp: results.timestamp,
        viewport: await page.evaluate(() => ({
          width: innerWidth,
          height: innerHeight,
        })),
        tags: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        passedRules: results.passes.length,
        violations: results.violations,
        incomplete: results.incomplete,
        note: "Mẫu kiểm tự động; incomplete cần rà tay. Không phải chứng nhận WCAG hoặc kiểm mọi trạng thái.",
      },
      null,
      2,
    ),
    contentType: "application/json",
  });
  if (results.violations.length)
    await page.screenshot({
      path: info.outputPath(`${name}-violation.png`),
      fullPage: true,
    });
  expect(
    results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      targets: violation.nodes.map((node) => node.target),
    })),
    name,
  ).toEqual([]);
}

async function expectDecorativeFilm(page: Page) {
  const film = page.locator("video.editorial-film");
  await expect(film).toHaveCount(1);
  await expect(film).toBeVisible();
  await expect(film).toHaveCSS("pointer-events", "none");
  await expect
    .poll(() =>
      film.evaluate(
        (node: HTMLVideoElement) =>
          node.autoplay &&
          node.muted &&
          node.loop &&
          node.playsInline &&
          node.inert &&
          !node.controls &&
          !node.paused &&
          node.currentTime > 0,
      ),
    )
    .toBe(true);
  return film;
}

test("Video minh họa tự phát, bỏ qua thao tác bấm và tự lặp", async ({
  page,
}) => {
  await page.goto("/");
  const film = await expectDecorativeFilm(page);
  const bounds = await film.boundingBox();
  if (!bounds) throw new Error("Khung video chưa hiển thị.");
  const previous = await film.evaluate(
    (node: HTMLVideoElement) => node.currentTime,
  );
  await page.mouse.click(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await expect
    .poll(() => film.evaluate((node: HTMLVideoElement) => node.currentTime))
    .toBeGreaterThan(previous);
  await film.evaluate((node: HTMLVideoElement) => {
    node.currentTime = node.duration - 0.4;
  });
  await expect
    .poll(() =>
      film.evaluate(
        (node: HTMLVideoElement) =>
          !node.paused && node.currentTime > 0 && node.currentTime < 2,
      ),
    )
    .toBe(true);
});

test("Lịch học cho đợt mới và nhận diện của mười vai trò", async ({ page }) => {
  const clients = [
    [fixture.students[0], "SV", "ballot"],
    [fixture.teacher, "GV", "dialogue"],
    [fixture.head, "TBM", "olive"],
    [fixture.dean, "TK", "column"],
    [fixture.quality, "CDC", "review"],
    [fixture.leader, "LĐ", "balance"],
    [fixture.admin, "QTV", "amphora"],
    [fixture.training, "PĐT", "curriculum"],
    [fixture.exam, "PKT", "compass"],
    [fixture.inspector, "PTT", "inspection"],
  ] as const;
  for (const [client, initials, scene] of clients) {
    await openGoldPage(page, fixture, client, "/khong-gian/" + client.role);
    await page.setViewportSize(viewports[0]);
    await expectDecorativeFilm(page);
    const menu = page.locator("header summary");
    await expect(menu.getByText(initials, { exact: true })).toHaveCount(0);
    await expect(menu).toHaveAccessibleName(
      "Menu tài khoản · " + roleLabels[client.role],
    );
    await expect(
      menu.getByText(roleLabels[client.role], { exact: true }),
    ).toBeVisible();
    await expect(menu).not.toContainText(client.actor.displayName);
    for (const theme of ["light", "dark"]) {
      const dark =
        (await page.locator("html").getAttribute("data-theme")) === "dark";
      if (dark !== (theme === "dark"))
        await page.locator("[data-theme-toggle]").click();
      await expect(page.locator("header .account-emblem")).toHaveCSS(
        "background-image",
        new RegExp("/editorial/" + scene + "\\.webp"),
      );
    }
    expect((await page.request.get("/editorial/" + scene + ".webp")).ok()).toBe(
      true,
    );
    if (client.role === "ADMIN") continue;
    const links = page.getByRole("navigation", {
      name: "Chức năng theo vai trò",
    });
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await expect(links).toHaveCSS("display", "flex");
      await expect(links).toHaveCSS("gap", "12px");
      await noOverflow(page);
    }
  }

  await openGoldPage(page, fixture, fixture.quality, "/dot-khao-sat/moi");
  await expectDecorativeFilm(page);
  const year = page.getByLabel("Năm học", { exact: true });
  const term = page.getByLabel("Học kỳ", { exact: true });
  const currentYear = Number(
    new Intl.DateTimeFormat("en", {
      year: "numeric",
      timeZone: "Asia/Ho_Chi_Minh",
    }).format(new Date()),
  );
  const years = Array.from(
    { length: 6 },
    (_, index) => currentYear - 3 + index,
  );
  await expect(year.locator("option")).toHaveText(
    years.map((y) => `${y}–${y + 1}`),
  );
  await expect(year).toHaveValue(String(currentYear));
  await year.selectOption(String(years[0]));
  await expect(term.locator("option")).toHaveText([
    "Chọn học kỳ",
    "Học kỳ 1 (HKI)",
    "Học kỳ 2 (HKII)",
    "Học kỳ 3 (HKIII)",
  ]);
  await term.selectOption({ label: "Học kỳ 2 (HKII)" });
  await year.selectOption(String(currentYear));
  await expect(term).toHaveValue("");
  await expect(page.getByRole("searchbox")).toHaveCount(0);
  await expect(page.getByLabel("Mẫu phiếu", { exact: true })).toHaveCount(0);
  const previousDefault = await fixture.db.surveyTemplate.findFirst({
    where: { isDefault: true },
    select: { id: true },
  });
  if (!previousDefault) {
    await fixture.db.surveyTemplate.update({
      where: { id: template.id },
      data: { isDefault: true },
    });
  }
  try {
    await page.reload();
    await year.selectOption(String(years[5]));
    await term.selectOption({ label: "Học kỳ 2 (HKII)" });
    const semesterId = await term.inputValue();
    const title = fixture.prefix + " Bản nháp theo năm học";
    await page.getByLabel("Tên đợt khảo sát").fill(title);
    await page.getByRole("button", { name: "Tạo bản nháp" }).click();
    await page.waitForURL(/\/dot-khao-sat\/[a-f0-9-]{36}$/);
    const id = new URL(page.url()).pathname.split("/").at(-1)!;
    const draft = await fixture.db.surveyCampaign.findUniqueOrThrow({
      where: { id },
      select: { semesterId: true, templateId: true, title: true },
    });
    expect(draft).toEqual({
      title,
      semesterId,
      templateId: previousDefault?.id ?? template.id,
    });
  } finally {
    if (!previousDefault) {
      await fixture.db.surveyTemplate.update({
        where: { id: template.id },
        data: { isDefault: false },
      });
    }
  }
});

test("Điểm tối thiểu cho phép xóa trắng và đưa con trỏ về ô còn thiếu khi lưu", async ({
  page,
}) => {
  await openGoldPage(
    page,
    fixture,
    fixture.admin,
    "/quan-tri/cau-hinh-ket-qua",
  );
  const scores = page.getByLabel("Điểm tối thiểu", { exact: true });
  await scores.first().fill("4.5");
  await scores.first().clear();
  await expect(scores.first()).toHaveValue("");
  await scores.first().fill("5");
  await expect(scores.first()).toHaveValue("5");
  await scores.last().clear();
  await page.getByRole("button", { name: "Lưu cấu hình", exact: true }).click();
  await expect(scores.last()).toBeFocused();
  await expect(scores.last()).toHaveAccessibleDescription(
    "Vui lòng nhập điểm tối thiểu.",
  );
  await scores.last().fill("1");
  await expect(page.getByText("Vui lòng nhập điểm tối thiểu.")).toHaveCount(0);
});

test("BR-71 — biểu mẫu cấp quyền yêu cầu lý do theo vai trò", async ({
  page,
}) => {
  await openGoldPage(page, fixture, fixture.admin, "/quan-tri/nguoi-dung/tao");
  const role = page.getByLabel("Vai trò 1", { exact: true });
  const reason = page.getByLabel("Lý do cấp quyền", { exact: true });
  await expect(role).toHaveValue("SINH_VIEN");
  await expect(reason).toHaveCount(0);
  await role.selectOption("THANH_TRA");
  await expect(reason).toBeVisible();
  await expect(reason).toHaveAttribute("required", "");
  await expect(
    page.getByLabel("Mã TOTP của quản trị viên đang đăng nhập"),
  ).toBeVisible();
  await role.selectOption("GIANG_VIEN");
  await expect(reason).toHaveCount(0);
});

test("W13 NFR-15 — trang tài khoản công khai, bàn phím và axe ở desktop/360px", async ({
  page,
}, info) => {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const [path, buttonName] of [
      ["/dang-nhap", "Đăng nhập"],
      ["/kich-hoat", "Gửi liên kết kích hoạt"],
      ["/quen-mat-khau", "Gửi liên kết đặt lại mật khẩu"],
    ] as const) {
      await page.context().clearCookies();
      await page.goto(fixture.origin + path);
      await expect(
        page.getByRole("button", { name: buttonName, exact: true }),
      ).toBeEnabled();
      await scan(page, info, `public-${path.slice(1)}-${viewport.name}`);
      if (path === "/dang-nhap") {
        const identifier = page.getByLabel("Tài khoản hoặc email", {
          exact: true,
        });
        const password = page.getByLabel("Mật khẩu", { exact: true });
        await identifier.focus();
        await page.keyboard.press("Tab");
        await visibleKeyboardFocus(password);
        await page.keyboard.press("Tab");
        const toggle = page.getByRole("button", {
          name: "Hiện mật khẩu",
          exact: true,
        });
        await visibleKeyboardFocus(toggle);
        await page.keyboard.press("Space");
        await expect(password).toHaveAttribute("type", "text");
        await page.keyboard.press("Space");
        await expect(password).toHaveAttribute("type", "password");
        await page
          .getByRole("button", { name: "Đăng nhập", exact: true })
          .focus();
        await page.keyboard.press("Enter");
        await expect(identifier).toBeFocused();
        await expect(identifier).toHaveAttribute("aria-invalid", "true");
        await expect(identifier).toHaveAttribute(
          "aria-describedby",
          "identifier-error",
        );
        await expect(page.locator("#identifier-error")).toHaveText(
          "Nhập tài khoản hoặc email.",
        );
        await scan(page, info, `public-login-error-${viewport.name}`);
        await page.screenshot({
          path: info.outputPath(`login-keyboard-${viewport.name}.png`),
          fullPage: true,
        });
      } else {
        const email = page.getByLabel("Email tài khoản", { exact: true });
        await email.focus();
        await page.keyboard.press("Tab");
        await visibleKeyboardFocus(
          page.getByRole("button", { name: buttonName, exact: true }),
        );
      }
    }
  }
});

test("W13 FR-90/160 NFR-15 — dashboard mười vai trò với axe, bàn phím và 360px", async ({
  page,
}, info) => {
  const clients: GoldClient[] = [
    fixture.students[0],
    fixture.teacher,
    fixture.head,
    fixture.dean,
    fixture.quality,
    fixture.leader,
    fixture.admin,
    fixture.training,
    fixture.exam,
    fixture.inspector,
  ];
  for (const client of clients) {
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await openGoldPage(page, fixture, client, "/bao-cao");
      const apply = page.getByRole("button", {
        name: "Xem báo cáo",
        exact: true,
      });
      await expect(apply).toBeEnabled();
      const role = page.getByLabel("Góc nhìn theo vai trò", { exact: true });
      await role.selectOption(client.role);
      await expect(apply).toBeEnabled();
      await apply.focus();
      await page.keyboard.press("Enter");
      await expect(
        page.getByText("Đang tổng hợp báo cáo…", { exact: true }),
      ).not.toBeVisible();
      await expect(page.locator("main h2").first()).toBeVisible();
      await apply.focus();
      await visibleKeyboardFocus(apply);
      if (viewport.name === "mobile360") {
        const table = page
          .getByRole("region", { name: /^Bảng số liệu / })
          .first();
        if (await table.count()) {
          await table.focus();
          await visibleKeyboardFocus(table);
          await page.keyboard.press("ArrowRight");
          await expect
            .poll(() => table.evaluate((element) => element.scrollLeft))
            .toBeGreaterThan(0);
          await page.keyboard.press("ArrowLeft");
          await expect
            .poll(() => table.evaluate((element) => element.scrollLeft))
            .toBe(0);
        }
      }
      await scan(page, info, `${client.role.toLowerCase()}-${viewport.name}`);
      if (
        viewport.name === "mobile360" &&
        ["ADMIN", "THANH_TRA"].includes(client.role)
      )
        await page.screenshot({
          path: info.outputPath(
            `${client.role.toLowerCase()}-${viewport.name}.png`,
          ),
          fullPage: true,
        });
    }
  }
});

test("TC-UI-02/03/04/07/08/16 · FR-50/70/153 — khảo sát và phản hồi sinh viên", async ({
  page,
}, info) => {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    const student = fixture.students[0];
    if (viewport.name === "mobile360") {
      await fixture.db.teachingAssignment.create({
        data: {
          sectionId: fixture.sectionIds[0],
          teacherId: fixture.teacher2.id,
          isLead: false,
        },
      });
      await openGoldPage(page, fixture, student, "/khao-sat");
      await expect(page.locator(`a[href="/khao-sat/${taskId}"]`)).toBeVisible();
      await expect(
        page.getByText(
          `${fixture.teacher.actor.displayName}, ${fixture.teacher2.actor.displayName}`,
          { exact: true },
        ),
      ).toBeVisible();
      await scan(page, info, "student-tasks-mobile360");
      await page.screenshot({
        path: info.outputPath("ui3-tasks-360.jpg"),
        type: "jpeg",
        quality: 46,
      });
      await page.evaluate(
        ({ userId, task }) => {
          const prefix = `sfs:survey-draft:v1:${encodeURIComponent(userId)}:${encodeURIComponent(task)}:`;
          for (const key of Object.keys(localStorage)) {
            if (key.startsWith(prefix)) localStorage.removeItem(key);
          }
        },
        { userId: student.id, task: taskId },
      );
    }
    const origins = new Set<string>();
    const recordOrigin = (request: { url(): string }) => {
      const url = new URL(request.url());
      if (["http:", "https:"].includes(url.protocol)) origins.add(url.origin);
    };
    page.on("request", recordOrigin);
    await openGoldPage(page, fixture, student, `/khao-sat/${taskId}`);
    await expect(page.locator("[data-editorial-role]")).toHaveCount(0);
    await expectDecorativeFilm(page);
    const submit = page.getByRole("button", {
      name: "Nộp phiếu khảo sát",
      exact: true,
    });
    await expect(submit).toBeEnabled();
    const [likert, single, multiple, boolean, text] =
      template.groups[0].questions;
    const likertField = page.locator(`#survey-question-${likert.id}`);
    const progress = page.getByRole("progressbar", {
      name: "Tiến trình trả lời khảo sát",
    });
    await expect(progress).toHaveAttribute("value", "0");
    await submit.click();
    const summary = page.getByRole("region", {
      name: "Câu bắt buộc chưa trả lời",
    });
    await expect(summary).toBeFocused();
    await expect(
      summary.getByRole("link", { name: likert.label }),
    ).toHaveAttribute("href", `#survey-question-${likert.id}`);
    await likertField.getByRole("radio", { name: "2", exact: true }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(
      likertField.getByRole("radio", { name: "3", exact: true }),
    ).toBeChecked();
    await visibleKeyboardFocus(
      likertField.getByRole("radio", { name: "3", exact: true }),
    );
    await expect(progress).toHaveAttribute("value", "1");
    await page
      .locator(`#survey-question-${single.id}`)
      .getByRole("radio", { name: "Trực tiếp", exact: true })
      .check();
    const choice = page
      .locator(`#survey-question-${multiple.id}`)
      .getByRole("checkbox", { name: "Bài tập", exact: true });
    const wasChecked = await choice.isChecked();
    await choice.focus();
    await page.keyboard.press("Space");
    expect(await choice.isChecked()).toBe(!wasChecked);
    await page
      .locator(`#survey-question-${boolean.id}`)
      .getByRole("radio", { name: "Có", exact: true })
      .check();
    await expect(
      page.getByLabel(`Câu trả lời cho ${text.label}`, { exact: true }),
    ).toBeEditable();
    await scan(page, info, `student-survey-${viewport.name}`);
    const visible = await page.locator("body").innerText();
    for (const identifier of [
      student.actor.displayName,
      student.actor.loginCode,
      student.actor.email,
    ])
      expect(visible).not.toContain(identifier);
    expect([...origins]).toEqual([fixture.origin]);
    page.off("request", recordOrigin);
    if (viewport.name === "mobile360") {
      await page.screenshot({
        path: info.outputPath("student-survey-mobile360.png"),
        fullPage: true,
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: info.outputPath("ui3-survey-360.jpg"),
        type: "jpeg",
        quality: 46,
      });
    }

    await openGoldPage(page, fixture, student, "/phan-hoi/gui");
    const seriousType = page.getByRole("radio", {
      name: "Khiếu nại nghiêm trọng",
      exact: true,
    });
    await expect(seriousType).toBeEnabled();
    await page.getByText("Chọn từ danh sách", { exact: true }).click();
    const category = page.getByLabel("Loại phản hồi", { exact: true });
    await expect(category).toBeEnabled();
    await expect(page.getByLabel("Tiêu đề", { exact: true })).toBeEditable();
    await expect(
      page.getByLabel("Nội dung phản hồi", { exact: true }),
    ).toBeEditable();
    await scan(page, info, `student-feedback-${viewport.name}`);
    if (viewport.name === "mobile360") {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: info.outputPath("ui3-feedback-create-360.jpg"),
        type: "jpeg",
        quality: 46,
      });
    }
    await category.selectOption("KHIEU_NAI_NGHIEM_TRONG");
    await expect(seriousType).toBeChecked();
    await expect(
      page.getByLabel("Loại vi phạm", { exact: true }),
    ).toBeEnabled();
    const identity = page.getByRole("radio", {
      name: "Chỉ cho Phòng Thanh tra biết danh tính",
      exact: true,
    });
    await identity.focus();
    await page.keyboard.press("Space");
    await expect(identity).toBeChecked();
    await visibleKeyboardFocus(identity);
    await scan(page, info, `student-serious-feedback-${viewport.name}`);
  }
});
