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
  vietnamTime,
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
import {
  categoryLabels,
  FeedbackStatus,
  severityLabels,
  statusLabels,
} from "./labels";
import { StudentFeedbackStatus } from "./student-feedback";

function StudentFeedbackCard({ item }: { item: FeedbackListItem }) {
  const href = `/phan-hoi/${item.id}`;
  return (
    <article className="rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <StudentFeedbackStatus status={item.status} />
        {item.isOverdue && <StatusBadge tone="warning">Quá hạn</StatusBadge>}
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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold text-slate-950">
            Hàng đợi phản hồi
          </h1>
          {canCreate && (
            <Link href="/phan-hoi/gui" className={buttonStyle}>
              Gửi phản hồi
            </Link>
          )}
        </div>
      )}
      {canCreate && canProcess && (
        <div
          className="mt-5 flex gap-3"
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
        className={`mt-6 flex flex-wrap items-end gap-4 ${studentView ? "rounded-app-card border border-app-line bg-app-surface p-4 sm:p-5" : "rounded-2xl border border-slate-200 bg-white p-5"}`}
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
      {resource.loading &&
        (studentView ? (
          <Card className="mt-5 space-y-3 p-4">
            <p role="status" className="text-sm text-app-muted">
              Đang tải phản hồi…
            </p>
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-10 w-full" />
          </Card>
        ) : (
          <p role="status" className="py-8 text-sm text-slate-500">
            Đang tải phản hồi…
          </p>
        ))}
      {resource.data && (
        <>
          <div className="mt-5 space-y-4">
            {resource.data.items.map((item) =>
              studentView ? (
                <StudentFeedbackCard key={item.id} item={item} />
              ) : (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs leading-6 text-slate-500">
                        {categoryLabels[item.category]} ·{" "}
                        {severityLabels[item.severity]}
                      </p>
                      <h2 className="mt-2 break-words text-lg font-bold text-slate-950">
                        <Link
                          href={`/phan-hoi/${item.id}`}
                          className="rounded hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-700"
                        >
                          {item.title}
                        </Link>
                      </h2>
                    </div>
                    <FeedbackStatus status={item.status} />
                    {item.isOverdue && (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                        Quá hạn
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.section.code} · {item.section.courseName}
                    <br />
                    {item.section.semesterName}
                  </p>
                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    {item.authorLabel} · {vietnamTime(item.createdAt)}
                    <br />
                    Người xử lý: {item.assignee?.displayName ?? "Chờ tiếp nhận"}
                  </p>
                  <Link
                    href={`/phan-hoi/${item.id}`}
                    className={`${secondaryStyle} mt-4 inline-flex`}
                  >
                    Xem chi tiết
                  </Link>
                </article>
              ),
            )}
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
              <p className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
                Chưa có phản hồi phù hợp trong danh sách này.
              </p>
            ))}
          <Pager page={page} total={resource.data.total} change={setPage} />
        </>
      )}
    </>
  );
}
