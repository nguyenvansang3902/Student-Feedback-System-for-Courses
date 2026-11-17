import "dotenv/config";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";
import { InspectionStatus, Role } from "../src/generated/prisma/enums";
import type { AuthActor } from "../src/server/auth/types";
import {
  hasInspectionConflict,
  isInspectionOfficer,
} from "../src/server/policies/feedback";
import { readCampaignReadiness } from "../src/server/services/campaign-readiness";
import { demoId } from "../src/server/services/demo-seed";
import { addBusinessDays } from "../src/server/services/feedback-deadlines";
import { feedbackCategories } from "../src/server/services/feedback-types";
import { inspectionScope } from "../src/server/services/inspection-workflow";
import { parseSurveyAggregateDetails } from "../src/server/services/survey-score";

const databaseUrl = process.env.UI_DEMO_DATABASE_URL;
assert(
  databaseUrl,
  "TC-UI-18 cần UI_DEMO_DATABASE_URL của cơ sở dữ liệu thử riêng.",
);
const url = new URL(databaseUrl);
const database = decodeURIComponent(url.pathname.slice(1));
assert(
  url.protocol === "mysql:" &&
    ["localhost", "127.0.0.1"].includes(url.hostname) &&
    /^sfs_ui_d_[a-z0-9_]+$/.test(database),
  "TC-UI-18 chỉ đọc cơ sở dữ liệu thử UI-D riêng trên loopback.",
);
const args = process.argv.slice(2);
assert(
  !args.length || (args.length === 2 && args[0] === "--compare"),
  "Cách chạy: tsx scripts/verify-ui-demo.ts [--compare <snapshot.json>]",
);

const expectedServerUuid = process.env.UI_DEMO_SERVER_UUID;
const candidate = process.env.DATABASE_URL;
if (candidate) {
  const app = new URL(candidate);
  assert(
    (app.port || "3306") !== (url.port || "3306") ||
      decodeURIComponent(app.pathname.slice(1)) !== database ||
      !!expectedServerUuid,
    "Cần xác nhận máy chủ qua UI_DEMO_SERVER_UUID khi hai biến URL cùng đích.",
  );
}

const db = new PrismaClient({
  adapter: new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database,
    connectionLimit: 4,
  }),
});

const now = new Date();
const campaignKeys = {
  open: "ui-d:campaign:open",
  published: "ui-d:campaign:published",
  readiness: "ui-d:campaign:readiness",
};

function hashRows(rows: object[]) {
  // JSON strings are sorted so database traversal order cannot affect the check.
  return {
    count: rows.length,
    sha256: createHash("sha256")
      .update(JSON.stringify(rows.map((row) => JSON.stringify(row)).sort()))
      .digest("hex"),
  };
}

async function verifyAnonymity() {
  const schema = readFileSync(
    new URL("../prisma/schema.prisma", import.meta.url),
    "utf8",
  );
  const approved = {
    SurveyTask: [
      "id",
      "campaignId",
      "sectionId",
      "studentId",
      "status",
      "doneDate",
      "cohort",
      "student",
    ],
    SurveyResponse: [
      "id",
      "campaignId",
      "sectionId",
      "submittedDate",
      "answers",
    ],
    SurveyAnswer: [
      "id",
      "responseId",
      "questionId",
      "valueNumber",
      "valueText",
      "valueOptionIds",
      "valueBoolean",
      "isNotApplicable",
      "moderationStatus",
      "moderationReason",
      "response",
    ],
  };
  for (const [model, expected] of Object.entries(approved)) {
    const definition = new RegExp(`model ${model} \\{([\\s\\S]*?)\\n\\}`).exec(
      schema,
    )?.[1];
    assert(definition !== undefined, `Không tìm thấy model ${model}.`);
    const fields = [...definition.matchAll(/^\s*(\w+)\s+\w+\b/gm)].map(
      (entry) => entry[1],
    );
    assert.deepEqual(
      fields.sort(),
      [...expected].sort(),
      `Trường của model ${model} thay đổi.`,
    );
  }
  assert.match(schema, /answers\s+SurveyAnswer\[\]/);
  assert.match(
    schema,
    /response\s+SurveyResponse\s+@relation\(fields:\s*\[responseId\],\s*references:\s*\[id\]/,
  );
  const anonymousForeignKeys = await db.$queryRaw<
    {
      tableName: string;
      columnName: string;
      referenceTable: string;
      referenceColumn: string;
    }[]
  >`
    SELECT TABLE_NAME AS tableName, COLUMN_NAME AS columnName,
           REFERENCED_TABLE_NAME AS referenceTable, REFERENCED_COLUMN_NAME AS referenceColumn
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE TABLE_SCHEMA = DATABASE()
      AND REFERENCED_TABLE_NAME IS NOT NULL
      AND (
        TABLE_NAME IN ('SurveyResponse', 'SurveyAnswer')
        OR REFERENCED_TABLE_NAME IN ('SurveyResponse', 'SurveyAnswer')
      )
  `;
  assert.deepEqual(anonymousForeignKeys, [
    {
      tableName: "SurveyAnswer",
      columnName: "responseId",
      referenceTable: "SurveyResponse",
      referenceColumn: "id",
    },
  ]);
  return { prismaSchema: true, databaseForeignKeys: true };
}

async function verifySurvey() {
  const [open, published, pending] = await Promise.all(
    Object.values(campaignKeys).map((key) =>
      db.surveyCampaign.findUniqueOrThrow({
        where: { id: demoId(key) },
        include: { semester: { select: { lockedAt: true } } },
      }),
    ),
  );
  assert.equal(open.status, "DANG_MO", "S1: đợt cần ở trạng thái đang mở.");
  assert(
    open.startsAt <= now && now < open.endsAt,
    "S1: hiện tại cần nằm trong thời gian mở.",
  );
  const cohorts = await db.campaignSection.findMany({
    where: { campaignId: open.id },
    select: {
      sectionId: true,
      section: { select: { code: true } },
      _count: { select: { tasks: true } },
    },
    orderBy: { section: { code: "asc" } },
  });
  const [anonymousResponses, completedTasks] = await Promise.all([
    db.surveyResponse.groupBy({
      by: ["sectionId"],
      where: { campaignId: open.id },
      _count: { _all: true },
    }),
    db.surveyTask.groupBy({
      by: ["sectionId"],
      where: { campaignId: open.id, status: "DONE" },
      _count: { _all: true },
    }),
  ]);
  const submittedBySection = new Map(
    anonymousResponses.map((row) => [row.sectionId, row._count._all]),
  );
  const doneBySection = new Map(
    completedTasks.map((row) => [row.sectionId, row._count._all]),
  );
  const sections = cohorts.map((row) => {
    const tasks = row._count.tasks;
    const responses = submittedBySection.get(row.sectionId) ?? 0;
    assert(
      tasks > 0 && responses <= tasks,
      "S1: số phiếu của lớp không hợp lệ.",
    );
    assert.equal(
      responses,
      doneBySection.get(row.sectionId) ?? 0,
      "S1: số phiếu và số lượt đã hoàn thành khác nhau.",
    );
    return {
      id: row.sectionId,
      code: row.section.code,
      tasks,
      responses,
      rate: responses / tasks,
    };
  });
  const totalTasks = sections.reduce((sum, section) => sum + section.tasks, 0);
  const totalResponses = sections.reduce(
    (sum, section) => sum + section.responses,
    0,
  );
  const openRate = totalResponses / totalTasks;
  assert(openRate >= 0.55 && openRate <= 0.65, "S1: tỉ lệ đợt không gần 60%.");
  assert(
    sections.some((section) => section.rate >= 0.85),
    "S1: thiếu lớp gần đạt đủ phiếu.",
  );
  assert(
    sections.some((section) => section.rate < 0.3),
    "S1: thiếu lớp dưới 30%.",
  );

  assert.equal(published.status, "DA_CONG_BO", "S2: đợt cần đã công bố.");
  assert(published.endsAt < now, "S2: đợt chưa đóng.");
  const results = await db.aggregateResult.findMany({
    where: { campaignId: published.id },
    include: { cohort: { select: { section: { select: { code: true } } } } },
    orderBy: { sectionId: "asc" },
  });
  const scores = results
    .filter((row) => row.eligibleToPublish)
    .map((row) => {
      assert(row.overallScore !== null, "S2: kết quả đủ ngưỡng chưa có điểm.");
      const details = parseSurveyAggregateDetails(row.details);
      assert(
        details?.templateId === published.templateId,
        "S2: thiếu dữ liệu tổng hợp theo mẫu khảo sát.",
      );
      return {
        section: row.cohort.section.code,
        sectionId: row.sectionId,
        score: Number(row.overallScore),
      };
    });
  assert(
    scores.length >= 3,
    "S2: cần ít nhất ba lớp đủ ngưỡng với điểm đa dạng.",
  );
  const [min, max] = [
    Math.min(...scores.map((row) => row.score)),
    Math.max(...scores.map((row) => row.score)),
  ];
  assert(
    min >= 3 && min <= 3.4 && max >= 4.5 && max <= 4.9,
    "S2: dải điểm chưa trải từ khoảng 3,2 đến 4,7.",
  );
  const improvements = await db.improvementPlan.findMany({
    where: { campaignId: published.id, status: "CAN_GIAI_TRINH" },
    select: { sectionId: true, teacherId: true },
  });
  assert(
    improvements.some((plan) =>
      scores.some(
        (row) =>
          row.sectionId === plan.sectionId &&
          row.score < Number(published.warningScore),
      ),
    ),
    "S2: thiếu yêu cầu giải trình cho lớp dưới ngưỡng cảnh báo.",
  );

  const locked = results.filter((row) => !row.eligibleToPublish);
  assert(
    locked.some(
      (row) =>
        row.responseCount < published.minResponses ||
        Number(row.participationRate) < Number(published.minRate),
    ),
    "S3: thiếu lớp bị khóa do dưới ngưỡng phiếu.",
  );
  assert.equal(
    pending.status,
    "CHO_XAC_NHAN_DL",
    "S4: đợt phải chờ xác nhận dữ liệu.",
  );
  const { readiness } = await readCampaignReadiness(db, pending, now);
  assert.equal(
    readiness.blockers.length,
    0,
    "S4: đợt minh họa không được có lỗi chặn.",
  );
  assert.equal(
    readiness.warnings.length,
    1,
    "S4: cần đúng một cảnh báo sẵn sàng.",
  );
  assert(
    readiness.canConfirm,
    "S4: dữ liệu cần có thể xác nhận sau khi ghi lý do.",
  );

  return {
    S1: {
      campaignId: open.id,
      rate: openRate,
      tasks: totalTasks,
      responses: totalResponses,
      sections,
    },
    S2: {
      campaignId: published.id,
      scores,
      explanationPlans: improvements.length,
    },
    S3: {
      campaignId: published.id,
      lockedSections: locked.map((row) => ({
        id: row.sectionId,
        code: row.cohort.section.code,
      })),
    },
    S4: {
      campaignId: pending.id,
      warnings: readiness.warnings.map((warning) => warning.code),
    },
  };
}

async function verifyFeedback() {
  const added = ["near-due", "overdue", "escalated"];
  const feedbackIds = [
    ...added.map((key) => demoId(`ui-d:feedback:${key}`)),
    ...Object.values(InspectionStatus).map((status) =>
      demoId(`ui-d:inspection-feedback:${status}`),
    ),
    ...Array.from({ length: 9 }, (_, index) =>
      demoId(`week10:feedback:${index}`),
    ),
  ];
  const rows = await db.feedback.findMany({
    where: { id: { in: feedbackIds } },
    include: { escalations: true, history: { select: { event: true } } },
  });
  assert.equal(rows.length, feedbackIds.length, "S5: thiếu phản hồi minh họa.");
  const categories = [...new Set(rows.map((row) => row.category))].sort();
  assert.deepEqual(
    categories,
    [...feedbackCategories].sort(),
    "S5: cần đủ tám loại phản hồi.",
  );
  const statuses = [...new Set(rows.map((row) => row.status))].sort();
  assert(statuses.length >= 4, "S5: trạng thái phản hồi chưa đa dạng.");
  const [near, overdue, escalated] = added.map((key) =>
    rows.find((row) => row.id === demoId(`ui-d:feedback:${key}`))!,
  );
  assert(
    !near.isOverdue &&
      near.replyDueAt.getTime() > now.getTime() &&
      near.replyDueAt <= addBusinessDays(now, 1),
    "S5: phản hồi sắp quá hạn phải còn tối đa một ngày làm việc.",
  );
  assert(
    overdue.isOverdue &&
      overdue.replyDueAt <= now &&
      overdue.escalationLevel === 0,
    "S5: thiếu phản hồi quá hạn chưa leo thang.",
  );
  assert(
    escalated.isOverdue &&
      escalated.replyDueAt <= now &&
      escalated.escalationLevel > 0 &&
      escalated.escalations.some(
        (item) => item.level === escalated.escalationLevel,
      ) &&
      escalated.history.some((item) => item.event === "LEO_THANG"),
    "S5: thiếu phản hồi và lịch sử leo thang đồng nhất.",
  );

  const expectedStatuses = Object.values(InspectionStatus).sort();
  const cases = await db.inspectionCase.findMany({
    where: {
      id: {
        in: expectedStatuses.map((status) =>
          demoId(`ui-d:inspection:${status}`),
        ),
      },
    },
    include: {
      events: { select: { event: true, toStatus: true } },
      section: {
        select: {
          teaching: { select: { teacherId: true } },
          course: {
            select: {
              departmentId: true,
              department: { select: { facultyId: true } },
            },
          },
        },
      },
    },
  });
  assert.deepEqual(
    cases.map((item) => item.status).sort(),
    expectedStatuses,
    "S6: thiếu một bước hồ sơ.",
  );
  assert(
    cases.every((item) =>
      item.events.some((event) => event.toStatus === item.status),
    ),
    "S6: các bước hồ sơ cần có lịch sử phù hợp.",
  );
  const conflictCase = cases.find(
    (item) => item.id === demoId("ui-d:inspection:XAC_MINH"),
  )!;
  assert(
    conflictCase.assigneeId,
    "S6: hồ sơ xung đột chưa được giao cho cán bộ khác.",
  );
  const [conflicted, assigned] = await Promise.all(
    [demoId("ui-d:inspector-conflict"), conflictCase.assigneeId].map((id) =>
      db.user.findUniqueOrThrow({ where: { id }, include: { roles: true } }),
    ),
  );
  function actor(user: typeof conflicted): AuthActor {
    return {
      userId: user.id,
      displayName: user.displayName,
      email: user.email,
      loginCode: user.loginCode,
      roles: user.roles.map(({ role }) => role),
      assignments: user.roles,
      purpose: "FULL",
      sessionId: "TC-UI-18",
      familyId: "TC-UI-18",
      mfa: false,
      mustChangePassword: false,
    };
  }
  const scope = {
    departmentId: conflictCase.section.course.departmentId,
    facultyId: conflictCase.section.course.department.facultyId,
    teacherIds: conflictCase.section.teaching.map((item) => item.teacherId),
  };
  assert(conflicted.roles.some(({ role }) => role === "THANH_TRA"));
  assert(conflicted.roles.some(({ role }) => role === "GIANG_VIEN"));
  assert(hasInspectionConflict(actor(conflicted), scope));
  assert(!isInspectionOfficer(actor(conflicted), scope));
  assert(isInspectionOfficer(actor(assigned), scope));
  const visibility = await Promise.all(
    [conflicted, assigned].map((user) =>
      db.inspectionCase.count({
        where: { id: conflictCase.id, section: inspectionScope(actor(user)) },
      }),
    ),
  );
  assert.deepEqual(
    visibility,
    [0, 1],
    "S6: phạm vi đọc cần loại người có xung đột.",
  );
  return {
    S5: {
      categories,
      statuses,
      nearDueId: near.id,
      overdueId: overdue.id,
      escalatedId: escalated.id,
      escalationLevel: escalated.escalationLevel,
    },
    S6: {
      statuses: expectedStatuses,
      conflictCaseId: conflictCase.id,
      conflictedOfficerExcluded: true,
    },
  };
}

async function verifyAccountsAndAnomalies() {
  const [flags, grants, courses] = await Promise.all([
    db.surveyAnomalyFlag.findMany({
      where: { campaignId: demoId("week12:campaign") },
      select: { id: true, ruleCode: true, status: true },
      orderBy: { ruleCode: "asc" },
    }),
    db.roleAssignment.findMany({
      where: { user: { email: { endsWith: ".invalid" }, status: "ACTIVE" } },
      select: { role: true, user: { select: { id: true, loginCode: true } } },
    }),
    db.course.count({ where: { code: { startsWith: "DEMO-" } } }),
  ]);
  assert(
    flags.some((flag) => flag.status === "CHO_XEM_XET"),
    "S7: thiếu cờ bất thường chờ xem xét.",
  );
  const roles = [...new Set(grants.map((grant) => grant.role))].sort();
  assert.deepEqual(
    roles,
    Object.values(Role).sort(),
    "S8: cần tài khoản giả hoạt động đủ mười vai trò, bao gồm ADMIN tạo qua console.",
  );
  const count = (role: Role, prefix: string) =>
    new Set(
      grants
        .filter(
          (row) => row.role === role && row.user.loginCode.startsWith(prefix),
        )
        .map((row) => row.user.id),
    ).size;
  const students = count("SINH_VIEN", "DEMO-SV");
  const teachers = count("GIANG_VIEN", "DEMO-GV");
  assert(
    students >= 60 && teachers >= 8 && courses >= 12,
    "S8: thiếu quy mô tài khoản hoặc môn học.",
  );
  const adminIds = grants
    .filter((row) => row.role === "ADMIN")
    .map((row) => row.user.id);
  const provisionedAdmin = await db.auditLog.findFirst({
    where: {
      action: "ADMIN_CREATED_BY_CONSOLE",
      objectType: "User",
      objectId: { in: adminIds },
    },
    select: { id: true },
  });
  assert(
    provisionedAdmin,
    "S8: thiếu dấu vết cấp tài khoản ADMIN qua console.",
  );
  return {
    S7: { campaignId: demoId("week12:campaign"), flags },
    S8: {
      roles,
      students,
      teachers,
      courses,
      adminProvisioning: "server-console",
    },
  };
}

async function snapshot() {
  // The database is dedicated to this run. Omit authentication and audit data.
  const tables = {
    faculty: db.faculty.findMany(),
    department: db.department.findMany(),
    course: db.course.findMany(),
    semester: db.semester.findMany(),
    courseSection: db.courseSection.findMany(),
    teaching: db.teachingAssignment.findMany(),
    enrollment: db.enrollment.findMany(),
    users: db.user.findMany({
      select: {
        id: true,
        loginCode: true,
        email: true,
        displayName: true,
        status: true,
        mustChangePassword: true,
      },
    }),
    roles: db.roleAssignment.findMany(),
    templates: db.surveyTemplate.findMany(),
    criterionGroups: db.criterionGroup.findMany(),
    questions: db.question.findMany(),
    questionOptions: db.questionOption.findMany(),
    campaigns: db.surveyCampaign.findMany(),
    campaignSections: db.campaignSection.findMany(),
    campaignHistory: db.campaignHistory.findMany(),
    tasks: db.surveyTask.findMany(),
    responses: db.surveyResponse.findMany(),
    answers: db.surveyAnswer.findMany(),
    aggregateResults: db.aggregateResult.findMany(),
    improvements: db.improvementPlan.findMany(),
    improvementHistory: db.improvementHistory.findMany(),
    dataConfirmations: db.campaignDataConfirmation.findMany(),
    feedback: db.feedback.findMany(),
    feedbackHistory: db.feedbackHistory.findMany(),
    feedbackRecipients: db.feedbackRecipient.findMany(),
    feedbackMessages: db.feedbackMessage.findMany(),
    feedbackRatings: db.feedbackRating.findMany(),
    escalations: db.slaEscalation.findMany(),
    flags: db.surveyAnomalyFlag.findMany(),
    flagEvents: db.surveyAnomalyReviewEvent.findMany(),
    inspectionCases: db.inspectionCase.findMany(),
    inspectionEvents: db.inspectionCaseEvent.findMany(),
    inspectionNotes: db.inspectionCaseNote.findMany(),
  };
  return Object.fromEntries(
    await Promise.all(
      Object.entries(tables).map(async ([name, rows]) => [
        name,
        hashRows(await rows),
      ]),
    ),
  );
}

try {
  if (expectedServerUuid) {
    const [server] = await db.$queryRaw<{ uuid: string }[]>`
      SELECT @@server_uuid AS uuid
    `;
    assert.equal(
      server?.uuid,
      expectedServerUuid,
      "Máy chủ UI-D không khớp UUID đã xác nhận.",
    );
  }
  const anonymity = await verifyAnonymity();
  const scenarios = {
    ...(await verifySurvey()),
    ...(await verifyFeedback()),
    ...(await verifyAccountsAndAnomalies()),
  };
  const tables = await snapshot();
  const current = {
    id: "TC-UI-18",
    scenarios,
    anonymity,
    sha256: createHash("sha256").update(JSON.stringify(tables)).digest("hex"),
    tables,
  };
  if (args[0] === "--compare") {
    const previous: unknown = JSON.parse(
      readFileSync(args[1], "utf8").replace(/^\uFEFF/, ""),
    );
    assert.deepEqual(
      current,
      previous,
      "TC-UI-18: hai lần seed cho ảnh chụp dữ liệu khác nhau.",
    );
  }
  console.log(JSON.stringify(current, null, 2));
} finally {
  await db.$disconnect();
}
