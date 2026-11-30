"use client";
import { MIN_PUBLICATION_RESPONSES } from "../../lib/survey-publication";
import { useState, type FormEvent } from "react";
import type {
  SurveySettings,
  SurveySettingsDTO,
} from "@/server/services/survey-settings";
import { adminRequest, useAdminResource } from "./admin-client";
import { SettingsCard } from "./settings-card";
import {
  buttonStyle,
  Field,
  inputStyle,
  Notice,
  secondaryStyle,
  vietnamTime,
} from "./ui";

const groups = [
  {
    key: "participation",
    title: "Điều kiện tổng hợp",
    description:
      "Ngưỡng số phiếu và tỉ lệ tham gia mặc định cho đợt khảo sát mới.",
  },
  {
    key: "results",
    title: "Cảnh báo và giải trình",
    description:
      "Mức điểm cảnh báo và thời hạn giải trình mặc định của đợt mới.",
  },
  {
    key: "readiness",
    title: "Kiểm tra dữ liệu",
    description:
      "Cảnh báo khi lớp có nhiều giảng viên trước khi mở đợt khảo sát.",
  },
] as const;

const fields: {
  key: keyof SurveySettings;
  group: (typeof groups)[number]["key"];
  label: string;
  hint: string;
  min: number;
  max: number;
  step: string;
}[] = [
  {
    key: "minResponses",
    group: "participation",
    label: "Số phiếu tối thiểu mặc định",
    hint: `Mỗi đợt cần ít nhất ${MIN_PUBLICATION_RESPONSES} phiếu để công bố kết quả.`,
    min: MIN_PUBLICATION_RESPONSES,
    max: 1000,
    step: "1",
  },
  {
    key: "minRate",
    group: "participation",
    label: "Tỉ lệ tham gia tối thiểu mặc định (%)",
    hint: "Nhập phần trăm từ 0 đến 100.",
    min: 0,
    max: 100,
    step: "0.01",
  },
  {
    key: "warningScore",
    group: "results",
    label: "Ngưỡng điểm cảnh báo mặc định",
    hint: "Giá trị từ 1 đến 5. Đợt mới có thể chọn ngưỡng riêng.",
    min: 1,
    max: 5,
    step: "0.01",
  },
  {
    key: "explanationDays",
    group: "results",
    label: "Hạn giải trình mặc định (ngày)",
    hint: "Giá trị từ 1 đến 365 ngày.",
    min: 1,
    max: 365,
    step: "1",
  },
  {
    key: "multiTeacherWarningThreshold",
    group: "readiness",
    label: "Cảnh báo từ bao nhiêu giảng viên trong một lớp",
    hint: "Áp dụng khi kiểm tra sẵn sàng RS-04. Tối thiểu 2 giảng viên.",
    min: 2,
    max: 20,
    step: "1",
  },
];

export function SurveySettingsPanel() {
  const resource = useAdminResource<{ item: SurveySettingsDTO }>(
    "/api/survey-settings",
  );
  const [message, setMessage] = useState("");
  return (
    <div>
      <h1 className="text-3xl font-bold text-app-ink">
        Cấu hình ngưỡng khảo sát
      </h1>
      <p className="mt-3 text-sm leading-7 text-app-muted">
        Các ngưỡng mặc định áp dụng cho đợt mới. Đợt đã tạo tiếp tục dùng ngưỡng
        được đặt khi cấu hình đợt.
      </p>
      <Notice message={resource.error} error />
      <Notice message={message} />
      {resource.loading && (
        <p role="status" className="py-7 text-sm text-app-muted">
          Đang tải cấu hình…
        </p>
      )}
      {resource.data && (
        <SettingsForm
          initial={resource.data.item}
          reload={resource.reload}
          saved={() => {
            setMessage("Đã lưu cấu hình ngưỡng khảo sát.");
            resource.reload();
          }}
        />
      )}
    </div>
  );
}

function SettingsForm({
  initial,
  saved,
  reload,
}: {
  initial: SurveySettingsDTO;
  saved: () => void;
  reload: () => void;
}) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget,
      data = new FormData(form);
    const settings = Object.fromEntries(
      fields.map(({ key }) => [
        key,
        Number(data.get(key)) / (key === "minRate" ? 100 : 1),
      ]),
    );
    setBusy(true);
    setError("");
    try {
      await adminRequest("/api/survey-settings", {
        ...settings,
        expectedUpdatedAt: initial.updatedAt,
        stepUpCode: String(data.get("stepUpCode") ?? ""),
      });
      saved();
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Chưa lưu được cấu hình.",
      );
    } finally {
      (form.elements.namedItem("stepUpCode") as HTMLInputElement).value = "";
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} aria-busy={busy} className="mt-6 space-y-4">
      <p className="text-xs leading-6 text-app-muted">
        {initial.updatedAt
          ? `Cập nhật gần nhất: ${vietnamTime(initial.updatedAt)}`
          : "Đang dùng giá trị mặc định."}
      </p>
      <fieldset disabled={busy} className="min-w-0 space-y-4">
        <legend className="sr-only">Các ngưỡng khảo sát</legend>
        {groups.map((group) => (
          <SettingsCard
            key={group.key}
            title={group.title}
            description={group.description}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {fields
                .filter((field) => field.group === group.key)
                .map(({ key, label, hint, min, max, step }) => (
                  <Field
                    key={key}
                    id={`survey-settings-${key}`}
                    label={label}
                    hint={hint}
                  >
                    <input
                      id={`survey-settings-${key}`}
                      name={key}
                      type="number"
                      required
                      min={min}
                      max={max}
                      step={step}
                      defaultValue={
                        initial[key] * (key === "minRate" ? 100 : 1)
                      }
                      className={inputStyle}
                    />
                  </Field>
                ))}
            </div>
          </SettingsCard>
        ))}
      </fieldset>
      <p className="rounded-xl bg-app-subtle p-4 text-sm leading-7 text-app-text">
        Không thể tắt các kiểm tra chặn: lớp chưa có giảng viên, lớp chưa có
        sinh viên đăng ký và học kỳ đã khóa sổ.
      </p>
      <SettingsCard
        title="Xác nhận thay đổi"
        description="Dùng mã xác thực hai bước hiện tại của quản trị viên để lưu."
      >
        <div className="max-w-sm">
          <Field
            id="survey-settings-step-up"
            label="Mã TOTP hiện tại"
            hint="Nếu mã vừa được dùng, đợi chu kỳ mới trước khi lưu."
          >
            <input
              id="survey-settings-step-up"
              name="stepUpCode"
              required
              pattern="[0-9]{6}"
              maxLength={6}
              inputMode="numeric"
              autoComplete="one-time-code"
              disabled={busy}
              className={inputStyle}
            />
          </Field>
        </div>
      </SettingsCard>
      <Notice message={error} error />
      <div className="flex flex-wrap gap-3">
        <button disabled={busy} className={buttonStyle}>
          {busy ? "Đang lưu…" : "Lưu cấu hình"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={reload}
          className={secondaryStyle}
        >
          Tải lại cấu hình
        </button>
      </div>
    </form>
  );
}
