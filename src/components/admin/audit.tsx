"use client";
import { useState, type FormEvent } from "react";
import { formatVietnameseDateTime } from "../design/date-time";
import { useAdminResource } from "./admin-client";
import { Field, inputStyle, Notice, Pager, secondaryStyle } from "./ui";
type AuditDTO = {
  id: string;
  actorId: string | null;
  action: string;
  objectType: string;
  objectId: string | null;
  redactedSummary: unknown;
  roleGrantReason: string | null;
  occurredAt: string;
};
export function AuditList() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const [validation, setValidation] = useState("");
  const query = new URLSearchParams({
    ...filters,
    page: String(page),
    pageSize: "20",
  });
  const resource = useAdminResource<{ items: AuditDTO[]; total: number }>(
    `/api/admin/audit?${query}`,
  );
  function filter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = (name: string) => String(form.get(name) ?? "").trim();
    const from = get("from"),
      to = get("to");
    if (from && to && from > to) {
      setValidation("Ngày kết thúc phải từ ngày bắt đầu trở đi.");
      return;
    }
    setValidation("");
    const next: Record<string, string> = {};
    for (const name of ["action", "actorId", "objectType"])
      if (get(name)) next[name] = get(name);
    if (from) next.from = `${from}T00:00:00+07:00`;
    if (to) next.to = `${to}T23:59:59.999+07:00`;
    setFilters(next);
    setPage(1);
  }
  return (
    <div>
      <h1 className="text-3xl font-bold text-app-ink">Nhật ký kiểm toán</h1>
      <p className="mt-3 text-sm leading-7 text-app-muted">
        Theo dõi thao tác hệ thống. Ngày và giờ hiển thị theo Việt Nam (UTC+7).
      </p>
      <form
        aria-label="Bộ lọc nhật ký"
        onSubmit={filter}
        onReset={() => {
          setFilters({});
          setPage(1);
          setValidation("");
        }}
        className="mt-6 grid items-end gap-4 rounded-app-card border border-app-line bg-app-surface p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3"
      >
        {[
          ["action", "Hành động"],
          ["actorId", "ID người thực hiện"],
          ["objectType", "Loại đối tượng"],
        ].map(([name, label]) => (
          <Field key={name} id={name} label={label}>
            <input
              id={name}
              name={name}
              maxLength={100}
              className={inputStyle}
            />
          </Field>
        ))}
        <Field id="from" label="Từ ngày">
          <input id="from" name="from" type="date" className={inputStyle} />
        </Field>
        <Field id="to" label="Đến hết ngày">
          <input id="to" name="to" type="date" className={inputStyle} />
        </Field>
        <div className="flex flex-wrap items-center gap-2">
          <button type="submit" className={secondaryStyle}>
            Lọc nhật ký
          </button>
          <button
            type="reset"
            className="ui-focus min-h-11 rounded px-2 text-sm font-semibold text-app-primary"
          >
            Xóa bộ lọc
          </button>
        </div>
      </form>
      <Notice message={validation || resource.error} error />
      {resource.loading && (
        <p role="status" className="py-7 text-sm text-app-muted">
          Đang tải nhật ký…
        </p>
      )}
      {resource.data && (
        <>
          <ol
            aria-label="Các sự kiện kiểm toán"
            className="ms-1.5 mt-5 space-y-3 border-s border-app-control ps-4"
          >
            {resource.data.items.map((item) => (
              <li
                key={item.id}
                className="relative rounded-app-card border border-app-line bg-app-surface p-4 before:absolute before:-start-[1.45rem] before:top-5 before:size-3 before:rounded-full before:border-2 before:border-app-control before:bg-app-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="wrap-anywhere text-sm font-bold text-app-ink">
                    {item.action}
                  </span>
                  <time
                    dateTime={item.occurredAt}
                    className="text-xs text-app-muted"
                  >
                    {formatVietnameseDateTime(item.occurredAt)}
                  </time>
                </div>
                <dl className="mt-2 grid gap-x-4 gap-y-2 text-xs leading-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-app-muted">Người thực hiện</dt>
                    <dd className="wrap-anywhere font-mono text-app-text">
                      {item.actorId ?? "Hệ thống / chưa xác thực"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-app-muted">Đối tượng</dt>
                    <dd className="wrap-anywhere font-mono text-app-text">
                      {item.objectType} · {item.objectId ?? "—"}
                    </dd>
                  </div>
                </dl>
                {item.roleGrantReason && (
                  <p className="mt-2 break-words">Lý do cấp quyền · {item.roleGrantReason}</p>
                )}
                {item.redactedSummary != null && (
                  <details className="mt-1 text-xs text-app-text">
                    <summary className="ui-focus min-h-11 cursor-pointer rounded py-3 font-semibold">
                      Tóm tắt đã che dữ liệu nhạy cảm
                    </summary>
                    <pre className="max-w-full wrap-anywhere whitespace-pre-wrap rounded-lg bg-app-subtle p-3">
                      {JSON.stringify(item.redactedSummary, null, 2)}
                    </pre>
                  </details>
                )}
              </li>
            ))}
          </ol>
          {resource.data.items.length === 0 && (
            <p
              role="status"
              className="mt-5 rounded-app-card border border-dashed border-app-control bg-app-surface p-5 text-sm text-app-muted"
            >
              Không có nhật ký phù hợp. Thử đổi khoảng ngày hoặc xóa bộ lọc.
            </p>
          )}
          <Pager page={page} total={resource.data.total} change={setPage} />
        </>
      )}
    </div>
  );
}
