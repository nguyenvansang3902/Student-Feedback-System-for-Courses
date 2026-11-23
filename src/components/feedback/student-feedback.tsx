import { History } from "lucide-react";
import type { FeedbackDetail } from "@/server/services/feedback-types";
import { formatVietnameseDateTime } from "../design/date-time";
import { Card, StatusBadge } from "../design/primitives";
import { eventLabels, statusLabels } from "./labels";

const studentEventLabels: Record<string, string> = {
  ...eventLabels,
  MO_LAI: "Mở lại phản hồi",
  LEO_THANG: "Chuyển cấp xử lý",
  KIEM_DUYET: "Kiểm duyệt phản hồi",
};

export function StudentFeedbackHistory({
  history,
}: {
  history: FeedbackDetail["history"];
}) {
  return (
    <Card className="p-4 sm:p-6">
      <section aria-labelledby="student-feedback-history">
        <h2
          id="student-feedback-history"
          className="flex items-center gap-2 text-lg font-bold text-app-ink"
        >
          <History
            aria-hidden="true"
            className="size-5 shrink-0 text-app-primary"
          />
          Lịch sử xử lý
        </h2>
        {history.length ? (
          <ol role="list" className="mt-5 space-y-4">
            {history.map((entry, index) => (
              <li
                key={entry.id}
                className="relative min-w-0 border-s-2 border-app-primary-200 ps-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute -start-1.5 top-1.5 size-2.5 rounded-full bg-app-primary"
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="ui-wrap min-w-0 text-sm font-semibold text-app-ink">
                    {studentEventLabels[entry.event] ?? "Cập nhật phản hồi"}
                  </p>
                  {index === history.length - 1 && (
                    <StatusBadge tone="info">Gần nhất</StatusBadge>
                  )}
                </div>
                <p className="ui-wrap mt-1 text-xs leading-6 text-app-muted">
                  <time dateTime={entry.occurredAt}>
                    {formatVietnameseDateTime(entry.occurredAt)}
                  </time>
                  {" · "}
                  {entry.actorLabel}
                </p>
                {entry.fromStatus !== entry.toStatus && (
                  <p className="ui-wrap mt-1 text-xs leading-5 text-app-muted">
                    {statusLabels[entry.fromStatus]} →{" "}
                    {statusLabels[entry.toStatus]}
                  </p>
                )}
                {entry.reason && (
                  <p className="ui-wrap mt-2 whitespace-pre-wrap text-sm leading-7 text-app-text">
                    {entry.reason}
                  </p>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-sm leading-6 text-app-muted">
            Chưa có cập nhật về quá trình xử lý.
          </p>
        )}
      </section>
    </Card>
  );
}
