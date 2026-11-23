"use client";
import Link from "next/link";
import { formatVietnameseDateTime } from "../design/date-time";
import { useState, type FormEvent } from "react";
import {
  buttonStyle,
  inputStyle,
  Notice,
  Pager,
  secondaryStyle,
} from "../admin/ui";
import { EmptyState, PageHeader, Skeleton } from "../design/primitives";
import { useCampaignResource } from "./campaign-client";
import {
  campaignNumber,
  CampaignStatus,
  scopeLabels,
  statusLabels,
  type CampaignSummary,
} from "./types";

export function CampaignList({ canCreate }: { canCreate: boolean }) {
  const [page, setPage] = useState(1),
    [search, setSearch] = useState(""),
    [status, setStatus] = useState("");
  const query = new URLSearchParams({
    page: String(page),
    pageSize: "20",
    ...(search ? { search } : {}),
    ...(status ? { status } : {}),
  });
  const resource = useCampaignResource<{
    items: CampaignSummary[];
    total: number;
  }>(`/api/campaigns?${query}`);
  function filter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSearch(String(data.get("search") ?? "").trim());
    setStatus(String(data.get("status") ?? ""));
    setPage(1);
  }
  return (
    <>
      <PageHeader
        title="Đợt khảo sát môn học"
        description="Xem lịch, trạng thái và các bước xử lý của từng đợt khảo sát."
        actions={
          canCreate && (
            <Link href="/dot-khao-sat/moi" className={buttonStyle}>
              Tạo đợt khảo sát
            </Link>
          )
        }
      />
      <form
        onSubmit={filter}
        className="mt-6 flex flex-wrap items-end gap-4 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-5"
      >
        <div className="min-w-0 flex-1 basis-52">
          <label
            htmlFor="campaign-search"
            className="mb-2 block text-sm font-semibold text-app-text"
          >
            Tìm tên đợt
          </label>
          <input
            id="campaign-search"
            name="search"
            type="search"
            className={inputStyle}
            maxLength={100}
          />
        </div>
        <div className="min-w-0 flex-1 basis-52">
          <label
            htmlFor="campaign-status"
            className="mb-2 block text-sm font-semibold text-app-text"
          >
            Trạng thái
          </label>
          <select id="campaign-status" name="status" className={inputStyle}>
            <option value="">Tất cả trạng thái</option>
            {Object.entries(statusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <button className={secondaryStyle} type="submit">
          Lọc danh sách
        </button>
      </form>
      <Notice message={resource.error} error />
      {resource.loading && (
        <div className="mt-5">
          <p role="status" className="text-sm text-app-muted">
            Đang tải các đợt khảo sát…
          </p>
          <Skeleton className="mt-2 h-28 w-full" />
        </div>
      )}
      {resource.data && (
        <>
          <div className="mt-5 grid gap-4">
            {resource.data.items.map((item) => (
              <article
                key={item.id}
                className={`min-w-0 rounded-app-card border bg-app-surface p-4 shadow-app-card sm:p-6 ${item.status === "CHO_XAC_NHAN_DL" ? "border-app-amber-600" : "border-app-line"}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="ui-wrap text-xs font-medium text-app-muted">
                      {item.semesterCode} · {scopeLabels[item.scope]}
                    </p>
                    <h2 className="ui-wrap mt-2 text-lg font-bold text-app-ink">
                      <Link
                        href={`/dot-khao-sat/${item.id}`}
                        className="ui-focus rounded-app-control hover:text-app-primary hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h2>
                  </div>
                  <CampaignStatus status={item.status} />
                </div>
                <dl className="mt-4 grid gap-3 rounded-app-control bg-app-subtle p-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-app-muted">
                      Bắt đầu · giờ Việt Nam
                    </dt>
                    <dd className="mt-1 font-medium text-app-text">
                      {formatVietnameseDateTime(item.startsAt)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-app-muted">
                      Kết thúc · giờ Việt Nam
                    </dt>
                    <dd className="mt-1 font-medium text-app-text">
                      {formatVietnameseDateTime(item.endsAt)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-app-muted">Mẫu phiếu</dt>
                    <dd className="ui-wrap mt-1 text-app-text">
                      {item.templateName} · v{item.templateVersion}
                    </dd>
                  </div>
                </dl>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3">
                  <p className="text-xs leading-6 text-app-muted">
                    {campaignNumber.format(item.sectionCount)} lớp trong phạm vi
                    {item.semesterLocked ? " · Học kỳ đã khóa sổ" : ""}
                  </p>
                  <Link
                    className="ui-focus inline-flex min-h-11 items-center rounded-app-control text-sm font-semibold text-app-primary hover:underline"
                    href={`/dot-khao-sat/${item.id}`}
                  >
                    Xem chi tiết →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          {!resource.data.items.length && (
            <div className="mt-5">
              <EmptyState title="Chưa có đợt khảo sát phù hợp">
                {search || status
                  ? "Thử đổi bộ lọc để xem các đợt khác."
                  : "Các đợt khảo sát sẽ xuất hiện tại đây."}
              </EmptyState>
            </div>
          )}
          <Pager page={page} total={resource.data.total} change={setPage} />
        </>
      )}
    </>
  );
}
