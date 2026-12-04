"use client";
import { ArrowRight, BookOpen, Clock, MessageSquarePlus } from "lucide-react";
import Link from "next/link";
import { formatVietnameseDateTime } from "../design/date-time";
import { useState, type FormEvent } from "react";
import type {
  FeedbackList,
  FeedbackListItem,
} from "@/server/services/feedback-types";
import {
  buttonStyle,
  Field,
  inputStyle,
  Notice,
  Pager,
  secondaryStyle,
} from "../admin/ui";
import { useClientReady } from "../auth/use-client-ready";
import {
  Card,
  EmptyState,
  PageHeader,
  Skeleton,
  StatusBadge,
} from "../design/primitives";
import { useFeedbackResource } from "./feedback-client";
import { FeedbackDeadline } from "./feedback-deadline";
import {
  categoryLabels,
  FeedbackStatus,
  severityLabels,
  statusLabels,
  StudentFeedbackStatus,
} from "./labels";

function FeedbackCard({
  item,
  studentView,
  receivedAt,
}: {
  item: FeedbackListItem;
  studentView: boolean;
  receivedAt?: number;
}) {
  const href = `/phan-hoi/${item.id}`;
  return (
    <article className="rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        {studentView ? (
          <StudentFeedbackStatus status={item.status} />
        ) : (
          <FeedbackStatus status={item.status} />
        )}
        {studentView && item.isOverdue && (
          <StatusBadge tone="warning">Quá hạn</StatusBadge>
        )}
        <p className="ui-wrap text-xs font-medium text-app-muted">
          {categoryLabels[item.category]} · {severityLabels[item.severity]}
        </p>
      </div>
      <h2 className="ui-wrap mt-3 text-lg leading-7 font-bold text-app-ink">
        <Link
          href={href}
          className="ui-focus rounded hover:text-app-primary hover:underline"
        >
          {item.title}
        </Link>
      </h2>
      <div className="mt-3 space-y-2 text-sm leading-6 text-app-muted">
        <p className="ui-wrap flex items-start gap-2">
          <BookOpen
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-app-primary"
          />
          <span className="min-w-0">
            {item.section.code} · {item.section.courseName} ·{" "}
            {item.section.semesterName}
          </span>
        </p>
        <p className="ui-wrap flex items-start gap-2">
          <Clock
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-app-primary"
          />
          <span className="min-w-0">
            {item.authorLabel} ·{" "}
            <time dateTime={item.createdAt}>
              {formatVietnameseDateTime(item.createdAt)}
            </time>
          </span>
        </p>
        {!studentView && (
          <FeedbackDeadline item={item} receivedAt={receivedAt} />
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-app-line pt-4">
        <p className="ui-wrap min-w-0 flex-1 text-sm text-app-muted">
          Người xử lý: {item.assignee?.displayName ?? "Chờ tiếp nhận"}
        </p>
        <Link href={href} className={secondaryStyle}>
          Xem chi tiết
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}

export function FeedbackListPanel({
  canCreate,
  canProcess,
}: {
  canCreate: boolean;
  canProcess: boolean;
}) {
  const ready = useClientReady();
  const [view, setView] = useState(canCreate ? "mine" : "queue");
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ status: "", category: "" });
  const studentView = view === "mine";
  const query = new URLSearchParams({
    view,
    page: String(page),
    pageSize: "20",
    ...(filters.status ? { status: filters.status } : {}),
    ...(filters.category ? { category: filters.category } : {}),
  });
  const resource = useFeedbackResource<FeedbackList>(`/api/feedback?${query}`);
  function filter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    const data = new FormData(event.currentTarget);
    setFilters({
      status: String(data.get("status") ?? ""),
      category: String(data.get("category") ?? ""),
    });
    setPage(1);
  }
  return (
    <>
      {studentView ? (
        <PageHeader
          illustration={
            <span
              aria-hidden="true"
              className="chapter-plate"
              data-chapter="masks"
            />
          }
          role="SINH_VIEN"
          title="Phản hồi của tôi"
          description="Theo dõi trạng thái và đọc trao đổi của từng phản hồi đã gửi."
          actions={
            <Link href="/phan-hoi/gui" className={buttonStyle}>
              <MessageSquarePlus aria-hidden="true" className="size-4" />
              Gửi phản hồi
            </Link>
          }
        />
      ) : (
        <PageHeader
          illustration={
            <span
              aria-hidden="true"
              className="chapter-plate"
              data-chapter="masks"
            />
          }
          title="Hàng đợi phản hồi"
          actions={
            canCreate && (
              <Link href="/phan-hoi/gui" className={buttonStyle}>
                Gửi phản hồi
              </Link>
            )
          }
        />
      )}
      {canCreate && canProcess && (
        <div
          className="mt-5 flex flex-wrap gap-3"
          role="group"
          aria-label="Phạm vi phản hồi"
        >
          {[
            { value: "mine", label: "Phản hồi của tôi" },
            { value: "queue", label: "Hàng đợi xử lý" },
          ].map((item) => (
            <button
              key={item.value}
              disabled={!ready}
              aria-pressed={view === item.value}
              className={view === item.value ? buttonStyle : secondaryStyle}
              onClick={() => {
                setView(item.value);
                setPage(1);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
      <form
        method="post"
        onSubmit={filter}
        className="mt-6 flex flex-wrap items-end gap-4 rounded-app-card border border-app-line bg-app-surface p-4 sm:p-5"
      >
        <div className="min-w-0 flex-1 basis-56">
          <Field label="Loại phản hồi" id="list-feedback-category">
            <select
              id="list-feedback-category"
              name="category"
              className={inputStyle}
              disabled={!ready}
            >
              <option value="">Tất cả loại phản hồi</option>
              {Object.entries(categoryLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="min-w-0 flex-1 basis-48">
          <Field label="Trạng thái" id="list-feedback-status">
            <select
              id="list-feedback-status"
              name="status"
              className={inputStyle}
              disabled={!ready}
            >
              <option value="">Tất cả trạng thái</option>
              {[
                "MOI",
                "DA_TIEP_NHAN",
                "DANG_XU_LY",
                "DA_TRA_LOI",
                "DA_DONG",
                "TU_CHOI",
              ].map((value) => (
                <option key={value} value={value}>
                  {statusLabels[value]}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <button type="submit" className={secondaryStyle} disabled={!ready}>
          Lọc danh sách
        </button>
        <button
          type="button"
          className={secondaryStyle}
          onClick={resource.reload}
          disabled={!ready || resource.loading}
        >
          Tải lại
        </button>
      </form>
      <Notice error message={resource.error} />
      {resource.loading && (
        <Card className="mt-5 space-y-3 p-4">
          <p role="status" className="text-sm text-app-muted">
            Đang tải phản hồi…
          </p>
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-10 w-full" />
        </Card>
      )}
      {resource.data && (
        <>
          <div className="mt-5 space-y-4">
            {resource.data.items.map((item) => (
              <FeedbackCard
                key={item.id}
                item={item}
                studentView={studentView}
                receivedAt={resource.receivedAt}
              />
            ))}
          </div>
          {!resource.data.items.length &&
            (studentView ? (
              <EmptyState
                title={
                  filters.status || filters.category
                    ? "Chưa có phản hồi phù hợp"
                    : "Chưa có phản hồi đã gửi"
                }
              >
                {filters.status || filters.category
                  ? "Chọn loại hoặc trạng thái khác để xem thêm kết quả."
                  : "Phản hồi đã gửi và trạng thái xử lý sẽ xuất hiện ở đây."}
              </EmptyState>
            ) : (
              <EmptyState title="Chưa có phản hồi phù hợp">
                Thay đổi bộ lọc để xem các phản hồi khác trong phạm vi xử lý.
              </EmptyState>
            ))}
          <Pager page={page} total={resource.data.total} change={setPage} />
        </>
      )}
    </>
  );
}
