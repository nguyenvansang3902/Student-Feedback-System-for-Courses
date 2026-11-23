"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import type { InspectionWorkflowDetail } from "@/server/services/inspection-workflow-types";
import {
  inspectionConclusionLabels,
  InspectionWorkflowPanel,
} from "./inspection-workflow-panel";
import {
  buttonStyle,
  Field,
  inputStyle,
  Notice,
  secondaryStyle,
} from "../admin/ui";
import { useClientReady } from "../auth/use-client-ready";
import { formatVietnameseDateTime } from "../design/date-time";
import {
  feedbackError,
  feedbackRequest,
  useFeedbackResource,
} from "./feedback-client";
import { FeedbackContent } from "./feedback-detail";
import {
  ConfidentialBanner,
  InspectionBadges,
  InspectionConflictNotice,
  InspectionJournal,
  InspectionProgress,
  InspectionStatus,
} from "./inspection-presentation";
import { Panel, statusLabels, violationLabels } from "./labels";

export function InspectionDetailPanel({ id }: { id: string }) {
  const ready = useClientReady();
  const resource = useFeedbackResource<{ item: InspectionWorkflowDetail }>(
    `/api/inspection-cases/${id}`,
  );
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const pending = useRef(false),
    requestId = useRef("");
  async function assign(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const item = resource.data?.item;
    if (!ready || !item || pending.current || !item.canAssign) return;
    const form = event.currentTarget,
      values = new FormData(form);
    pending.current = true;
    setBusy(true);
    setError("");
    requestId.current ||= crypto.randomUUID();
    try {
      await feedbackRequest(`/api/inspection-cases/${id}/assign`, {
        assigneeId: String(values.get("assigneeId") ?? ""),
        reason: String(values.get("reason") ?? "").trim(),
        revision: item.revision,
        requestId: requestId.current,
      });
      requestId.current = "";
      form.reset();
      resource.reload();
    } catch (caught) {
      setError(feedbackError(caught));
      resource.reload();
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  const item = resource.data?.item;
  return (
    <div className="[&_:where(a,button,input,select,textarea,[tabindex])]:scroll-mt-28">
      {item && <ConfidentialBanner />}
      <Link href="/thanh-tra" className={`${secondaryStyle} mb-5 inline-flex`}>
        ← Danh sách hồ sơ
      </Link>
      <Notice error message={resource.error ?? error} />
      {resource.loading && (
        <p role="status" className="py-8 text-sm text-slate-500">
          Đang tải hồ sơ…
        </p>
      )}
      {resource.error && (
        <button className={secondaryStyle} onClick={resource.reload}>
          Tải lại dữ liệu
        </button>
      )}
      {item && (
        <>
          <div className="mb-5 rounded-xl border border-app-line bg-app-subtle p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h1 className="text-2xl font-bold text-app-ink sm:text-3xl">
                {item.level === "summary"
                  ? "Tóm tắt hồ sơ Thanh tra"
                  : "Hồ sơ Thanh tra"}
              </h1>
              <InspectionStatus status={item.status} />
            </div>
            <p className="mt-2 text-sm leading-7 text-app-muted">
              {item.violation
                ? violationLabels[item.violation]
                : item.source === "BAT_THUONG_KHAO_SAT"
                  ? "Bất thường khảo sát"
                  : "Khiếu nại nghiêm trọng"}{" "}
              ·{" "}
              <time dateTime={item.createdAt}>
                {formatVietnameseDateTime(item.createdAt)}
              </time>
            </p>
            <InspectionBadges item={item} />
          </div>
          <div className="mb-5">
            <InspectionProgress status={item.status} />
          </div>
          {item.level === "summary" ? (
            <Panel title="Thông tin tóm tắt">
              <dl className="space-y-4 text-sm leading-7">
                <div>
                  <dt className="text-xs text-slate-500">Loại vi phạm</dt>
                  <dd>
                    {item.violation
                      ? violationLabels[item.violation]
                      : "Chưa phân loại"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Trạng thái</dt>
                  <dd>{statusLabels[item.status] ?? item.status}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Kết luận</dt>
                  <dd>
                    {item.conclusion
                      ? (inspectionConclusionLabels[item.conclusion] ??
                        item.conclusion)
                      : "Chưa có kết luận"}
                  </dd>
                </div>
              </dl>
            </Panel>
          ) : (
            <>
              <div
                role="note"
                className="mb-6 rounded-xl border border-app-line bg-app-subtle p-4 text-sm leading-7 text-app-text"
              >
                Hồ sơ được bảo mật theo quyền truy cập. Việc ghi nhận tại đây
                không thay thế quy trình thanh tra hoặc kỷ luật chính thức của
                trường.
              </div>
              {item.anomaly && (
                <div className="mb-6">
                  <Panel title="Chỉ số cảnh báo khảo sát">
                    <dl className="grid gap-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-slate-500">Số phiếu</dt>
                        <dd className="mt-1 font-semibold">
                          {item.anomaly.metrics.responseCount}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Tỉ lệ tham gia</dt>
                        <dd className="mt-1 font-semibold">
                          {(
                            item.anomaly.metrics.participationRate * 100
                          ).toFixed(2)}
                          %
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">
                          Tỉ lệ phiếu đồng nhất
                        </dt>
                        <dd className="mt-1 font-semibold">
                          {item.anomaly.metrics.uniformRate === null
                            ? "Không đủ câu thang điểm"
                            : `${(item.anomaly.metrics.uniformRate * 100).toFixed(2)}%`}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">
                          Chênh lệch tuyệt đối với học kỳ trước
                        </dt>
                        <dd className="mt-1 font-semibold">
                          {item.anomaly.metrics.scoreDeltaAbs === null
                            ? "Không có dữ liệu tương thích"
                            : `${item.anomaly.metrics.scoreDeltaAbs.toFixed(2)} điểm`}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      Chỉ số vượt ngưỡng là thông tin cần xem xét, chưa phải kết
                      luận vi phạm. Hồ sơ này không có sinh viên gửi nên không
                      gửi thông báo kết quả tới sinh viên.
                    </p>
                  </Panel>
                </div>
              )}
              {item.conclusion && (
                <div className="mb-6">
                  <Panel title="Kết luận đã lưu">
                    <dl className="space-y-4 text-sm leading-7">
                      <div>
                        <dt className="text-xs text-slate-500">Kết luận</dt>
                        <dd className="font-semibold text-slate-900">
                          {inspectionConclusionLabels[item.conclusion] ??
                            item.conclusion}
                        </dd>
                      </div>
                      {item.conclusionReason && (
                        <div>
                          <dt className="text-xs text-slate-500">
                            Lý do kết luận
                          </dt>
                          <dd className="mt-1 whitespace-pre-wrap break-words text-slate-700">
                            {item.conclusionReason}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </Panel>
                </div>
              )}
              {item.canAssign && (
                <div className="mb-6">
                  <Panel title="Giao xử lý">
                    <div className="mb-4">
                      <InspectionConflictNotice>
                        Danh sách chỉ gồm cán bộ có quyền xử lý và không có xung
                        đột lợi ích với hồ sơ.
                      </InspectionConflictNotice>
                    </div>
                    <p className="mb-4 text-sm text-slate-600">
                      Người đang được giao:{" "}
                      {item.assignee?.displayName ?? "Chưa có"}
                    </p>
                    {item.assignTargets.length ? (
                      <form
                        method="post"
                        className="space-y-4"
                        onSubmit={(event) => void assign(event)}
                        aria-busy={busy}
                      >
                        <Field
                          label="Cán bộ Thanh tra"
                          id="inspection-assignee"
                        >
                          <select
                            id="inspection-assignee"
                            name="assigneeId"
                            required
                            defaultValue=""
                            className={inputStyle}
                            disabled={!ready || busy}
                          >
                            <option value="" disabled>
                              Chưa chọn cán bộ xử lý
                            </option>
                            {item.assignTargets.map((target) => (
                              <option key={target.id} value={target.id}>
                                {target.displayName}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field
                          label="Lý do giao xử lý"
                          id="inspection-assign-reason"
                        >
                          <textarea
                            id="inspection-assign-reason"
                            name="reason"
                            required
                            minLength={10}
                            maxLength={1000}
                            rows={3}
                            className={inputStyle}
                            disabled={!ready || busy}
                          />
                        </Field>
                        <button
                          type="submit"
                          className={buttonStyle}
                          disabled={!ready || busy}
                        >
                          {busy ? "Đang cập nhật…" : "Giao xử lý"}
                        </button>
                      </form>
                    ) : (
                      <p className="text-sm leading-7 text-slate-600">
                        Chưa có cán bộ phù hợp để giao xử lý.
                      </p>
                    )}
                  </Panel>
                </div>
              )}
              {item.feedback && (
                <FeedbackContent
                  item={item.feedback}
                  reload={resource.reload}
                  inspection
                />
              )}
              <InspectionWorkflowPanel item={item} reload={resource.reload} />
              <div className="mt-6">
                <InspectionJournal events={item.events} />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
