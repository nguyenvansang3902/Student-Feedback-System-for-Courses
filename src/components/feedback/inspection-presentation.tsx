import type { ReactNode } from "react";
import type { InspectionWorkflowDetail } from "@/server/services/inspection-workflow-types";
import { formatVietnameseDateTime } from "../design/date-time";
import { Panel, statusLabels } from "./labels";

const stages = ["TIEP_NHAN", "XAC_MINH", "KET_LUAN", "THONG_BAO", "DONG"];
const badgeStyle =
  "inline-flex max-w-full rounded-md border border-app-line bg-app-subtle px-2.5 py-1 text-xs font-semibold leading-5 text-app-text";

export function InspectionStatus({ status }: { status: string }) {
  return <span className={badgeStyle}>{statusLabels[status] ?? status}</span>;
}

export function ConfidentialBanner() {
  return (
    <p className="sticky top-[calc(4rem+1px)] z-(--app-z-sticky) -mx-4 mb-4 border-b border-slate-600 bg-slate-900 px-4 py-2.5 text-center text-xs font-bold tracking-[0.12em] text-white sm:mx-0 sm:rounded-b-lg">
      TÀI LIỆU MẬT
    </p>
  );
}

export function InspectionBadges({ item }: { item: InspectionWorkflowDetail }) {
  const identityLevel = item.feedback?.identityLevel;
  const identity =
    item.source === "BAT_THUONG_KHAO_SAT"
      ? "Không có người gửi"
      : item.level === "summary"
        ? "Ẩn trong bản tóm tắt"
        : identityLevel === "AN_DANH_HOAN_TOAN"
          ? "Ẩn danh với người xử lý"
          : identityLevel === "CHO_THANH_TRA_BIET"
            ? "Chỉ Phòng Thanh tra được biết"
            : "Không hiển thị trong hồ sơ";
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <span className={badgeStyle}>Mức bảo mật: Mật</span>
      <span className={badgeStyle}>Danh tính: {identity}</span>
    </div>
  );
}

export function InspectionConflictNotice({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <aside
      aria-label="Xung đột lợi ích"
      className="rounded-lg border border-app-line border-s-4 border-s-app-control bg-app-subtle px-4 py-3 text-sm leading-6 text-app-text"
    >
      <p className="font-semibold text-app-ink">Xung đột lợi ích</p>
      <p className="mt-1">{children}</p>
    </aside>
  );
}

export function InspectionProgress({ status }: { status: string }) {
  const currentIndex = stages.indexOf(status);
  const stopped = status === "TU_CHOI" || status === "CHUYEN_LAI";
  const activeIndex = stopped ? 0 : currentIndex;
  return (
    <Panel title="Tiến độ xử lý">
      <ol
        aria-label="Năm bước xử lý hồ sơ"
        className="grid gap-1.5 md:grid-cols-5"
      >
        {stages.map((stage, index) => {
          const active = index === activeIndex;
          const complete = index < activeIndex || status === "DONG";
          return (
            <li
              key={stage}
              aria-current={active ? "step" : undefined}
              className={`flex items-center gap-3 rounded-lg border px-2.5 py-2 md:flex-col md:items-start md:gap-2 ${active ? "border-app-control bg-app-subtle" : "border-app-line bg-app-surface"}`}
            >
              <span
                aria-hidden="true"
                className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${active || complete ? "bg-slate-800 text-white" : "border border-app-control text-app-text"}`}
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-app-ink">
                  {statusLabels[stage]}
                </p>
                <p className="text-xs leading-5 text-app-muted">
                  {complete
                    ? "Đã hoàn tất"
                    : active
                      ? stopped
                        ? `Dừng: ${statusLabels[status]}`
                        : "Bước hiện tại"
                      : "Chưa thực hiện"}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}

export function InspectionJournal({
  events,
}: {
  events: InspectionWorkflowDetail["events"];
}) {
  return (
    <Panel title="Nhật ký hồ sơ">
      {events?.length ? (
        <ol
          aria-label="Các cập nhật theo thời gian"
          className="ms-1.5 border-s border-app-control ps-5"
        >
          {events.map((entry) => (
            <li
              key={entry.id}
              className="relative pb-5 before:absolute before:-start-[1.7rem] before:top-1.5 before:size-3 before:rounded-full before:border-2 before:border-app-control before:bg-app-surface last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="wrap-anywhere text-sm font-semibold text-app-ink">
                  {entry.fromStatus === entry.toStatus
                    ? "Cập nhật hồ sơ"
                    : (statusLabels[entry.toStatus] ?? entry.toStatus)}
                </p>
                <time
                  className="text-xs leading-6 text-app-muted"
                  dateTime={entry.occurredAt}
                >
                  {formatVietnameseDateTime(entry.occurredAt)}
                </time>
              </div>
              <p className="mt-1 wrap-anywhere text-sm leading-6 text-app-text">
                {entry.actorLabel}
              </p>
              {entry.reason && (
                <p className="mt-2 wrap-anywhere whitespace-pre-wrap text-sm leading-7 text-app-text">
                  {entry.reason}
                </p>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-sm text-app-muted">Chưa ghi nhận cập nhật.</p>
      )}
    </Panel>
  );
}
