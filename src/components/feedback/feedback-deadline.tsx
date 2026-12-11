import type { FeedbackListItem } from "@/server/services/feedback-types";
import { formatVietnameseDateTime } from "../design/date-time";
import { StatusBadge } from "../design/primitives";

export function FeedbackDeadline({
  item,
  receivedAt,
}: {
  item: FeedbackListItem;
  receivedAt?: number;
}) {
  if (!["MOI", "DA_TIEP_NHAN", "DANG_XU_LY"].includes(item.status)) return null;

  const accept = item.status === "MOI" ? item.acceptDueAt : undefined;
  const earlierAccept =
    accept && (!item.replyDueAt || accept < item.replyDueAt);
  const due = earlierAccept ? accept : item.replyDueAt;
  if (!due || receivedAt === undefined) return null;

  const remaining = Date.parse(due) - receivedAt;
  const soon = remaining <= 86_400_000;
  const tone = item.isOverdue ? "danger" : soon ? "warning" : "success";
  const status = item.isOverdue ? "Quá hạn" : soon ? "Sắp đến hạn" : "Còn hạn";
  const label = earlierAccept
    ? "Hạn tiếp nhận"
    : item.inspectionId
      ? "Hạn hoàn tất"
      : "Hạn trả lời";

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs leading-5 text-app-muted">
      <StatusBadge tone={tone}>{status}</StatusBadge>
      <span>
        {label} · <time dateTime={due}>{formatVietnameseDateTime(due)}</time>
      </span>
    </div>
  );
}
