"use client";
import { useState } from "react";
import { Notice, Pager, secondaryStyle } from "../admin/ui";
import { useCampaignResource } from "./campaign-client";
import { campaignNumber, type CampaignProgress as Progress } from "./types";

export function CampaignProgress({ id }: { id: string }) {
  const [page, setPage] = useState(1);
  const resource = useCampaignResource<Progress>(
    `/api/campaigns/${id}/progress?page=${page}&pageSize=20`,
  );
  const item = resource.data;
  const percentage = (rate: number) => `${campaignNumber.format(rate * 100)}%`;
  return (
    <section
      aria-labelledby="campaign-progress-title"
      className="min-w-0 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="campaign-progress-title"
          className="text-lg font-bold text-app-ink"
        >
          Tiến độ hoàn thành
        </h2>
        <button
          className={secondaryStyle}
          type="button"
          disabled={resource.loading}
          onClick={resource.reload}
        >
          Cập nhật tiến độ
        </button>
      </div>
      <p className="mt-2 text-sm leading-7 text-app-muted">
        Số liệu lấy từ trạng thái nhiệm vụ đã chốt. Màn hình này không hiển thị
        danh tính hoặc câu trả lời của sinh viên.
      </p>
      <Notice message={resource.error} error />
      {resource.loading && (
        <p className="mt-5 text-sm text-app-muted" role="status">
          Đang tải tiến độ…
        </p>
      )}
      {item && (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Tổng nhiệm vụ", campaignNumber.format(item.total)],
              ["Đã hoàn thành", campaignNumber.format(item.done)],
              ["Chưa hoàn thành", campaignNumber.format(item.pending)],
              ["Tỷ lệ tham gia", percentage(item.participationRate)],
            ].map(([label, value]) => (
              <div
                key={label}
                className="min-w-0 rounded-app-control bg-app-subtle p-3 sm:p-4"
              >
                <p className="text-xs text-app-muted">{label}</p>
                <p className="mt-1 ui-wrap text-xl font-bold tabular-nums sm:text-2xl text-app-ink">
                  {value}
                </p>
              </div>
            ))}
          </div>
          <progress
            aria-label="Tiến độ hoàn thành khảo sát"
            className="mt-5 h-3 w-full accent-app-primary"
            value={item.done}
            max={Math.max(1, item.total)}
          />
          <div className="mt-5 space-y-3">
            {item.items.map((section) => (
              <div
                key={section.sectionId}
                className="flex flex-wrap items-center justify-between gap-3 min-w-0 rounded-app-control border border-app-line p-4"
              >
                <div className="min-w-0">
                  <h3 className="ui-wrap text-sm font-semibold text-app-ink">
                    {section.sectionCode}
                  </h3>
                  <p className="mt-1 ui-wrap text-xs leading-6 text-app-muted">
                    {section.courseName}
                  </p>
                </div>
                <p className="text-sm text-app-text">
                  <strong>
                    {campaignNumber.format(section.done)}/
                    {campaignNumber.format(section.total)}
                  </strong>{" "}
                  hoàn thành · {percentage(section.participationRate)}
                </p>
              </div>
            ))}
          </div>
          {!item.items.length && (
            <p className="mt-4 text-sm text-app-muted">
              Chưa có danh sách nhiệm vụ đã chốt.
            </p>
          )}
          <Pager page={page} total={item.totalSections} change={setPage} />
        </>
      )}
    </section>
  );
}
