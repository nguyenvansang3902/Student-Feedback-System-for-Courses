"use client";
import { formatVietnameseDateTime } from "../design/date-time";
import { CircleCheck, CircleMinus, CircleX, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { Notice, Pager, secondaryStyle } from "../admin/ui";
import { Skeleton, StatusBadge } from "../design/primitives";
import { campaignNumber, type CampaignReadiness } from "./types";

const rules = {
  "RS-01": "Giảng viên phụ trách",
  "RS-02": "Sinh viên đăng ký",
  "RS-03": "Trạng thái khóa học kỳ",
  "RS-04": "Lớp có nhiều giảng viên",
  "RS-05": "Số sinh viên và ngưỡng mẫu",
  "RS-06": "Tài khoản hoạt động và email",
};

const outcomeStyles = {
  pass: { tone: "success", label: "Đạt", Icon: CircleCheck },
  warning: { tone: "warning", label: "Cảnh báo", Icon: TriangleAlert },
  blocker: { tone: "danger", label: "Lỗi chặn", Icon: CircleX },
  noClass: { tone: "neutral", label: "Chưa có lớp", Icon: CircleMinus },
} as const;

function ReadinessOutcome({
  outcome,
}: {
  outcome: keyof typeof outcomeStyles;
}) {
  const { tone, label, Icon } = outcomeStyles[outcome];

  return (
    <StatusBadge tone={tone}>
      <span className="flex items-center gap-1.5">
        <Icon aria-hidden="true" className="size-4 shrink-0" />
        {label}
      </span>
    </StatusBadge>
  );
}

export function CampaignReadinessPanel({
  item,
  loading,
  error,
  reload,
}: {
  item?: CampaignReadiness;
  loading: boolean;
  error?: string;
  reload: () => void;
}) {
  const [page, setPage] = useState(1);
  const issues = item ? [...item.blockers, ...item.warnings] : [];
  const currentPage = Math.min(
    page,
    Math.max(1, Math.ceil(issues.length / 20)),
  );

  return (
    <section
      aria-labelledby="campaign-readiness-title"
      className="min-w-0 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2
            id="campaign-readiness-title"
            className="text-lg font-bold text-app-ink"
          >
            Kiểm tra dữ liệu sẵn sàng
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-app-muted">
            Phòng Đào tạo chỉ xác nhận khi không có lỗi chặn. Nếu có cảnh báo,
            cần ghi chú khi xác nhận.
          </p>
        </div>
        <button
          type="button"
          className={secondaryStyle}
          onClick={() => {
            setPage(1);
            reload();
          }}
          disabled={loading}
        >
          Kiểm tra lại
        </button>
      </div>
      <Notice message={error} error />
      {loading && (
        <div className="mt-4">
          <p role="status" className="text-sm text-app-muted">
            Đang đối chiếu phạm vi, giảng viên và đăng ký…
          </p>
          <Skeleton className="mt-2 h-14 w-full" />
        </div>
      )}
      {item && (
        <>
          <dl className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-app-control bg-app-subtle p-4">
              <dt className="text-xs text-app-muted">Lớp trong phạm vi</dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums text-app-ink">
                {campaignNumber.format(item.sectionCount)}
              </dd>
            </div>
            <div className="rounded-app-control bg-app-subtle p-4">
              <dt className="text-xs text-app-muted">Cặp sinh viên – lớp</dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums text-app-ink">
                {campaignNumber.format(item.pairCount)}
              </dd>
            </div>
            <div
              className={`rounded-app-control p-4 ${!item.canConfirm ? "bg-app-danger-soft text-app-danger" : item.warnings.length ? "bg-app-amber-soft text-app-amber" : "bg-app-success-soft text-app-success"}`}
            >
              <dt className="text-xs">Kết quả kiểm tra</dt>
              <dd className="mt-1 font-bold">
                {item.canConfirm
                  ? "Không có lỗi chặn"
                  : item.blockers.length
                    ? "Còn lỗi chặn"
                    : "Chưa có lớp trong phạm vi"}
                <span className="mt-1 block text-xs font-normal">
                  {campaignNumber.format(item.blockers.length)} lỗi chặn ·{" "}
                  {campaignNumber.format(item.warnings.length)} cảnh báo
                </span>
              </dd>
            </div>
          </dl>
          <dl className="mt-5 grid gap-2 sm:grid-cols-2">
            {Object.entries(rules).map(([code, label]) => {
              const outcome = item.blockers.some((issue) => issue.code === code)
                ? "blocker"
                : item.warnings.some((issue) => issue.code === code)
                  ? "warning"
                  : !item.sectionCount && code !== "RS-03"
                    ? "noClass"
                    : "pass";
              return (
                <div
                  key={code}
                  className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-app-control border border-app-line px-3 py-2 text-sm"
                >
                  <dt className="ui-wrap min-w-0 text-app-text">
                    <strong className="mr-1 text-app-ink">{code}</strong>{" "}
                    {label}
                  </dt>
                  <dd>
                    <ReadinessOutcome outcome={outcome} />
                  </dd>
                </div>
              );
            })}
          </dl>
          {issues.length > 0 && (
            <div className="mt-5">
              <h3 className="text-sm font-semibold text-app-ink">
                Nội dung cần kiểm tra
              </h3>
              <ul className="mt-3 space-y-2">
                {issues
                  .slice((currentPage - 1) * 20, currentPage * 20)
                  .map((issue, index) => (
                    <li
                      key={`${issue.code}:${issue.sectionId}:${index}`}
                      className={`ui-wrap rounded-app-control p-3 text-sm leading-6 ${issue.severity === "BLOCKING" ? "bg-app-danger-soft text-app-danger" : "bg-app-amber-soft text-app-amber"}`}
                    >
                      <p className="font-semibold">
                        {issue.code} · {issue.sectionCode ?? "Toàn đợt"} ·{" "}
                        {issue.severity === "BLOCKING"
                          ? "Lỗi chặn"
                          : "Cảnh báo"}
                      </p>
                      <p>{issue.message}</p>
                    </li>
                  ))}
              </ul>
              <Pager
                page={currentPage}
                total={issues.length}
                change={setPage}
              />
            </div>
          )}
          <p className="mt-4 text-xs leading-6 text-app-muted">
            Kiểm tra lúc {formatVietnameseDateTime(item.checkedAt)}. Hệ thống sẽ
            đối chiếu lại dữ liệu khi xác nhận.
          </p>
        </>
      )}
    </section>
  );
}
