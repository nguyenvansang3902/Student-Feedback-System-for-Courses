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
import { EditorialHeader } from "../design/editorial-header";
import { EmptyState, Skeleton } from "../design/primitives";
import { useCampaignResource } from "./campaign-client";
import {
  campaignNumber,
  CampaignStatus,
  scopeLabels,
  statusLabels,
  type CampaignSummary,
} from "./types";

const startDay = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh",
  day: "2-digit",
});
const startMonth = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Ho_Chi_Minh",
  month: "2-digit",
  year: "numeric",
});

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
      <EditorialHeader
        title="Đợt khảo sát môn học"
        description="Quản lý lịch mở, đóng và trạng thái của từng đợt khảo sát."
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
        className="campaign-filter mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-5"
      >
        <div className="col-span-2 min-w-0 md:col-span-1">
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
        <div className="min-w-0">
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
        <button
          className={secondaryStyle}
          type="submit"
          aria-label="Lọc danh sách"
        >
          Lọc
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
          <div className="agenda-heading">
            <h2>Lịch khảo sát</h2>
            <span>
              {campaignNumber.format(resource.data.total)} đợt · Giờ Việt Nam
            </span>
          </div>
          <div className="survey-agenda">
            {resource.data.items.map((item) => (
              <article
                key={item.id}
                className={`agenda-row ${item.status === "CHO_XAC_NHAN_DL" ? "agenda-awaiting" : ""}`}
              >
                <div className="agenda-date" aria-hidden="true">
                  <strong>{startDay.format(new Date(item.startsAt))}</strong>
                  <span>{startMonth.format(new Date(item.startsAt))}</span>
                </div>
                <div className="agenda-body">
                  <p className="agenda-scope">
                    {item.semesterCode} · {scopeLabels[item.scope]}
                  </p>
                  <h3>
                    <Link
                      className="ui-focus"
                      href={`/dot-khao-sat/${item.id}`}
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <dl className="agenda-details">
                    <div>
                      <dt>Bắt đầu</dt>
                      <dd>{formatVietnameseDateTime(item.startsAt)}</dd>
                    </div>
                    <div>
                      <dt>Kết thúc</dt>
                      <dd>{formatVietnameseDateTime(item.endsAt)}</dd>
                    </div>
                    <div>
                      <dt>Mẫu phiếu</dt>
                      <dd>
                        {item.templateName} · v{item.templateVersion}
                      </dd>
                    </div>
                  </dl>
                  <p className="agenda-note">
                    {campaignNumber.format(item.sectionCount)} lớp trong phạm vi
                    {item.semesterLocked ? " · Học kỳ đã khóa sổ" : ""}
                  </p>
                </div>
                <div className="agenda-action">
                  <CampaignStatus status={item.status} />
                  <Link className="ui-focus" href={`/dot-khao-sat/${item.id}`}>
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
