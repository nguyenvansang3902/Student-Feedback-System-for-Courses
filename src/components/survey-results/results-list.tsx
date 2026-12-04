"use client";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import type {
  ResultsCampaign,
  ResultsPage,
} from "@/server/services/survey-results-types";
import { inputStyle, Notice, Pager, secondaryStyle } from "../admin/ui";
import { CampaignStatus } from "../campaigns/types";
import { EmptyState, PageHeader, Skeleton } from "../design/primitives";
import { useResultsResource } from "./results-client";

export function ResultsList() {
  const [page, setPage] = useState(1),
    [search, setSearch] = useState("");
  const query = new URLSearchParams({
    page: String(page),
    pageSize: "20",
    ...(search ? { search } : {}),
  });
  const resource = useResultsResource<ResultsPage<ResultsCampaign>>(
    `/api/survey-results?${query}`,
  );
  function filter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(
      String(new FormData(event.currentTarget).get("search") ?? "").trim(),
    );
    setPage(1);
  }
  return (
    <>
      <PageHeader
        illustration={
          <span
            aria-hidden="true"
            className="chapter-plate"
            data-chapter="columns"
          />
        }
        title="Kết quả khảo sát"
      />
      <form
        onSubmit={filter}
        className="mt-6 flex flex-wrap items-end gap-3 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-5"
      >
        <div className="min-w-0 flex-1 basis-64">
          <label
            htmlFor="results-search"
            className="mb-2 block text-sm font-semibold text-app-ink"
          >
            Tên đợt khảo sát
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-app-muted"
            />
            <input
              id="results-search"
              name="search"
              type="search"
              maxLength={100}
              className={`${inputStyle} pl-9`}
            />
          </div>
        </div>
        <button type="submit" className={secondaryStyle}>
          Tìm kiếm
        </button>
        <button
          type="button"
          className={secondaryStyle}
          onClick={resource.reload}
        >
          Tải lại
        </button>
      </form>
      {search && (
        <p className="ui-wrap mt-3 inline-block rounded-app-control bg-app-primary-50 px-3 py-1 text-sm font-medium text-app-primary">
          Đang tìm: {search}
        </p>
      )}
      <Notice message={resource.error} error />
      {resource.loading && (
        <div className="mt-6 space-y-3">
          <p role="status" className="text-sm text-app-muted">
            Đang tải danh sách…
          </p>
          <Skeleton className="h-28" />
        </div>
      )}
      {resource.data && (
        <>
          <div className="mt-5 space-y-4">
            {resource.data.items.map((item) => (
              <article
                key={item.id}
                className="min-w-0 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="ui-wrap text-lg font-bold text-app-ink">
                      <Link
                        href={`/ket-qua/${item.id}`}
                        className="ui-focus rounded-app-control text-app-primary hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h2>
                    <p className="ui-wrap mt-2 text-sm text-app-muted">
                      {item.semesterName} · {item.templateName}
                    </p>
                  </div>
                  <CampaignStatus status={item.status} />
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/ket-qua/${item.id}`} className={secondaryStyle}>
                    Xem kết quả
                  </Link>
                  {item.capabilities.moderate && (
                    <Link
                      href={`/kiem-duyet/${item.id}`}
                      className={secondaryStyle}
                    >
                      Kiểm duyệt góp ý
                    </Link>
                  )}
                  {item.capabilities.incomplete && (
                    <Link
                      href={`/chua-hoan-thanh/${item.id}`}
                      className={secondaryStyle}
                    >
                      Sinh viên chưa hoàn thành
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
          {!resource.data.items.length && (
            <div className="mt-5">
              <EmptyState title="Chưa có đợt khảo sát phù hợp trong phạm vi được giao.">
                {null}
              </EmptyState>
            </div>
          )}
          <Pager page={page} total={resource.data.total} change={setPage} />
        </>
      )}
    </>
  );
}
