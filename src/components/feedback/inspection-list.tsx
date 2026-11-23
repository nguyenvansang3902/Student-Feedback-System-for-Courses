"use client";
import Link from "next/link";
import { useState } from "react";
import type { InspectionWorkflowList } from "@/server/services/inspection-workflow-types";
import { inspectionStatuses } from "@/server/inspection-contract";
import { inputStyle, Notice, Pager, secondaryStyle } from "../admin/ui";
import { formatVietnameseDateTime } from "../design/date-time";
import { useFeedbackResource } from "./feedback-client";
import {
  InspectionConflictNotice,
  InspectionStatus,
} from "./inspection-presentation";
import { statusLabels, violationLabels } from "./labels";

export function InspectionListPanel() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const resource = useFeedbackResource<InspectionWorkflowList>(
    `/api/inspection-cases?page=${page}&pageSize=20${status ? `&status=${status}` : ""}`,
  );
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-app-line bg-app-subtle p-4 sm:p-6">
        <div>
          <h1 className="text-2xl font-bold text-app-ink sm:text-3xl">
            Hồ sơ Thanh tra
          </h1>
          <p className="mt-2 text-sm leading-6 text-app-muted">
            Hồ sơ khiếu nại nghiêm trọng và hồ sơ lập từ cảnh báo khảo sát.
          </p>
        </div>
        <button
          className={secondaryStyle}
          disabled={resource.loading}
          onClick={resource.reload}
        >
          Tải lại
        </button>
      </div>
      <div className="mt-4">
        <InspectionConflictNotice>
          Hệ thống giới hạn danh sách theo quyền truy cập và quy định về xung
          đột lợi ích.
        </InspectionConflictNotice>
      </div>
      <label
        className="mt-5 block text-sm font-semibold text-app-ink"
        htmlFor="inspection-status-filter"
      >
        Lọc trạng thái
      </label>
      <select
        id="inspection-status-filter"
        value={status}
        className={`${inputStyle} mt-2 min-h-11 max-w-sm`}
        onChange={(event) => {
          setStatus(event.target.value);
          setPage(1);
        }}
      >
        <option value="">Tất cả trạng thái</option>
        {inspectionStatuses.map((value) => (
          <option key={value} value={value}>
            {statusLabels[value] ?? value}
          </option>
        ))}
      </select>
      <Notice error message={resource.error} />
      {resource.loading && (
        <p role="status" className="py-8 text-sm text-slate-500">
          Đang tải hồ sơ…
        </p>
      )}
      {resource.data && (
        <>
          <div className="mt-5 space-y-4">
            {resource.data.items.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-app-line bg-app-surface p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-app-muted">
                      {item.level === "summary"
                        ? "Thông tin tóm tắt"
                        : "Bản đầy đủ"}
                    </p>
                    <h2 className="mt-2 wrap-anywhere text-lg font-bold text-app-ink">
                      <Link
                        className="ui-focus rounded hover:underline"
                        href={`/thanh-tra/${item.id}`}
                      >
                        {item.violation
                          ? violationLabels[item.violation]
                          : item.source === "BAT_THUONG_KHAO_SAT"
                            ? "Bất thường khảo sát"
                            : "Khiếu nại nghiêm trọng"}
                      </Link>
                    </h2>
                  </div>
                  <InspectionStatus status={item.status} />
                  {item.isOverdue && (
                    <span className="rounded-md bg-app-danger-soft px-2.5 py-1 text-xs font-semibold leading-5 text-app-danger">
                      Quá hạn
                    </span>
                  )}
                </div>
                <p className="mt-3 text-xs leading-6 text-app-muted">
                  Tiếp nhận{" "}
                  <time dateTime={item.createdAt}>
                    {formatVietnameseDateTime(item.createdAt)}
                  </time>
                </p>
                <Link
                  href={`/thanh-tra/${item.id}`}
                  className={`${secondaryStyle} mt-4 inline-flex min-h-11 items-center`}
                >
                  {item.level === "summary" ? "Xem tóm tắt" : "Mở hồ sơ"}
                </Link>
              </article>
            ))}
          </div>
          {!resource.data.items.length && (
            <p className="mt-5 rounded-xl border border-dashed border-app-control bg-app-surface p-6 text-sm leading-7 text-app-muted">
              Chưa có hồ sơ trong phạm vi được truy cập.
            </p>
          )}
          <Pager page={page} total={resource.data.total} change={setPage} />
        </>
      )}
    </>
  );
}
