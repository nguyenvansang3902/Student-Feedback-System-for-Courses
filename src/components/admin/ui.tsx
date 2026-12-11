import { type ReactNode } from "react";
import { Alert, buttonClass } from "@/components/design/primitives";
export const inputStyle =
  "ui-control ui-focus w-full rounded-xl border border-app-control bg-app-surface px-3 py-2.5 text-sm text-app-ink disabled:bg-app-subtle";
export const buttonStyle = buttonClass({});
export const secondaryStyle = buttonClass({ variant: "secondary" });
export function Field({
  label,
  id,
  children,
  hint,
}: {
  label: string;
  id: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-app-text"
      >
        {label}
      </label>
      {children}
      {hint && <p className="mt-2 text-xs leading-6 text-app-muted">{hint}</p>}
    </div>
  );
}
export function Notice({
  message,
  error = false,
}: {
  message?: string;
  error?: boolean;
}) {
  return message ? (
    <div className="my-4">
      <Alert tone={error ? "danger" : "success"}>{message}</Alert>
    </div>
  ) : null;
}
export function Pager({
  page,
  total,
  pageSize = 20,
  change,
}: {
  page: number;
  total: number;
  pageSize?: number;
  change: (page: number) => void;
}) {
  return (
    <nav
      aria-label="Phân trang"
      className="mt-5 flex flex-wrap items-center justify-between gap-3"
    >
      <p className="text-sm text-app-muted">
        Trang {page} / {Math.max(1, Math.ceil(total / pageSize))} · {total} kết
        quả
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          className={secondaryStyle}
          disabled={page <= 1}
          onClick={() => change(page - 1)}
        >
          Trước
        </button>
        <button
          type="button"
          className={secondaryStyle}
          disabled={page * pageSize >= total}
          onClick={() => change(page + 1)}
        >
          Sau
        </button>
      </div>
    </nav>
  );
}
export function vietnamTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        dateStyle: "short",
        timeStyle: "medium",
      }).format(date);
}
