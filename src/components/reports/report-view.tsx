import { LockKeyhole, Table2 } from "lucide-react";
import { useId } from "react";
import type {
  ReportColumn,
  ReportRow,
  ReportSection,
} from "@/server/services/reports-types";

const countFormat = new Intl.NumberFormat("vi-VN", {
  maximumFractionDigits: 0,
});
const scoreFormat = new Intl.NumberFormat("vi-VN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const decimalFormat = new Intl.NumberFormat("vi-VN", {
  maximumFractionDigits: 2,
});
const percentFormat = new Intl.NumberFormat("vi-VN", {
  style: "percent",
  maximumFractionDigits: 2,
});

export function reportCellValue(row: ReportRow, column: ReportColumn) {
  return row.suppressed ? null : (row.cells[column.key] ?? null);
}
export function formatReportCell(
  value: string | number | null,
  format: ReportColumn["format"],
  suppressed = false,
): string {
  if (suppressed) return "Chưa đủ dữ liệu";
  if (value === null || (typeof value === "number" && !Number.isFinite(value)))
    return "—";
  if (typeof value === "string") return value;
  if (format === "percent") return percentFormat.format(value);
  if (format === "score") return scoreFormat.format(value);
  if (format === "count") return countFormat.format(value);
  return decimalFormat.format(value);
}

export function ReportDataTable({
  section,
  id,
}: {
  section: ReportSection;
  id?: string;
}) {
  const wide = section.columns.length > 7;
  return (
    <div
      id={id}
      role="region"
      aria-label={`Bảng số liệu ${section.title}`}
      tabIndex={0}
      className="ui-focus mt-5 max-h-[32rem] scroll-mt-16 overflow-auto rounded-app-control border border-app-line"
    >
      <table
        data-report-wide={wide ? "" : undefined}
        className="w-full min-w-[32rem] border-separate border-spacing-0 text-left text-sm"
      >
        <caption className="sr-only">Số liệu {section.title}</caption>
        <thead className="sticky top-0 bg-app-subtle text-app-text">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              Mục
            </th>
            {section.columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`px-4 py-3 font-semibold ${column.format === "text" ? "" : "text-right"}`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {section.rows.map((row) => (
            <tr key={row.key} className="hover:bg-app-subtle">
              <th
                scope="row"
                className="ui-wrap max-w-sm border-t border-app-line px-4 py-3 font-medium text-app-ink"
              >
                {row.label}
              </th>
              {row.suppressed ? (
                <td
                  colSpan={section.columns.length}
                  className="border-t border-app-line px-4 py-3 text-app-amber"
                >
                  <span className="inline-flex items-center gap-2">
                    <LockKeyhole
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                    Chưa đủ dữ liệu
                  </span>
                </td>
              ) : (
                section.columns.map((column) => (
                  <td
                    key={column.key}
                    data-report-print-label={wide ? column.label : undefined}
                    className={`ui-wrap border-t border-app-line px-4 py-3 text-app-text ${column.format === "text" ? "" : "text-right tabular-nums"}`}
                  >
                    {formatReportCell(
                      reportCellValue(row, column),
                      column.format,
                    )}
                  </td>
                ))
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ReportMetricCards({ section }: { section: ReportSection }) {
  const columns = section.columns.filter((column) => column.format !== "text");
  const rows = section.rows.filter((row) => !row.suppressed);
  const metrics =
    rows.length === 1
      ? columns.map((column) => ({
          key: column.key,
          label: column.label,
          value: reportCellValue(rows[0], column),
          format: column.format,
          rowLabel: section.rows.length === 1 ? null : rows[0].label,
        }))
      : columns.length === 1 && rows.length <= 8
        ? rows.map((row) => ({
            key: row.key,
            label: row.label,
            value: reportCellValue(row, columns[0]),
            format: columns[0].format,
            rowLabel: null,
          }))
        : [];
  if (!metrics.length) return null;
  return (
    <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric) => (
        <div
          key={metric.key}
          className="min-w-0 rounded-app-control border border-app-line bg-app-primary-50 p-4"
        >
          <dt className="ui-wrap text-sm font-medium text-app-muted">
            {metric.label}
            {metric.rowLabel && (
              <span className="block text-xs">{metric.rowLabel}</span>
            )}
          </dt>
          <dd className="ui-wrap mt-1 text-3xl font-bold text-app-primary tabular-nums">
            {formatReportCell(metric.value, metric.format)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ReportBarChart({
  section,
  column,
  tableId,
}: {
  section: ReportSection;
  column: ReportColumn;
  tableId: string;
}) {
  const titleId = useId();
  const values = section.rows.flatMap((row) => {
    const value = reportCellValue(row, column);
    return typeof value === "number" && Number.isFinite(value) && value >= 0
      ? [{ key: row.key, label: row.label, value }]
      : [];
  });
  if (!values.length) return null;
  const max =
    column.format === "percent"
      ? 1
      : column.format === "score"
        ? 5
        : Math.max(1, ...values.map(({ value }) => value));
  const isOverdue = /overdue|late|qua_han/i.test(column.key);
  return (
    <figure
      className="min-w-0 rounded-app-control border border-app-line bg-app-surface p-3 sm:p-4"
      aria-labelledby={titleId}
    >
      <figcaption id={titleId} className="ui-wrap font-semibold text-app-ink">
        {column.label}
      </figcaption>
      <p className="mt-1 text-xs text-app-muted tabular-nums">
        Thang biểu đồ 0–{formatReportCell(max, column.format)}
      </p>
      <ul className="mt-3 space-y-3">
        {values.slice(0, 20).map(({ key, label, value }) => (
          <li
            key={key}
            className="ui-focus group rounded-app-control px-2 py-1"
            tabIndex={0}
            title={`${label}: ${formatReportCell(value, column.format)}`}
          >
            <div className="mb-1.5 flex items-start justify-between gap-2 text-sm leading-5">
              <span className="ui-wrap min-w-0 text-app-text">{label}</span>
              <strong className="shrink-0 text-app-ink tabular-nums">
                {formatReportCell(value, column.format)}
              </strong>
            </div>
            <div
              aria-hidden="true"
              className="h-2 overflow-hidden rounded-full bg-app-subtle"
            >
              <div
                className={`h-full rounded-full ${isOverdue ? "bg-app-danger" : "bg-app-primary"}`}
                style={{
                  width: `${Math.max(0, Math.min(100, (value / max) * 100))}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      {values.length > 20 && (
        <p className="mt-3 text-xs leading-6 text-app-muted">
          Biểu đồ hiển thị 20 mục đầu. Bảng số liệu có đầy đủ các mục.
        </p>
      )}
      <a
        href={`#${tableId}`}
        aria-describedby={titleId}
        className="ui-focus mt-3 inline-flex min-h-11 items-center gap-2 rounded-app-control px-2 text-sm font-semibold text-app-primary hover:bg-app-primary-50"
      >
        <Table2 aria-hidden="true" className="size-4 shrink-0" />
        Xem dạng bảng
      </a>
    </figure>
  );
}

export function ReportSectionView({ section }: { section: ReportSection }) {
  const tableId = useId();
  const chartColumns = section.columns
    .filter((column) => column.format !== "text")
    .slice(0, 2);
  return (
    <section className="min-w-0 rounded-app-card border border-app-line bg-app-surface p-3 shadow-app-card sm:p-6">
      <h2 className="ui-wrap text-xl font-bold text-app-ink">
        {section.title}
      </h2>
      {section.message && (
        <p className="ui-wrap mt-3 rounded-app-control bg-app-amber-50 p-3 text-sm leading-6 text-app-amber">
          {section.message}
        </p>
      )}
      {section.rows.length > 0 ? (
        <>
          <ReportMetricCards section={section} />
          {section.rows.length > 1 && chartColumns.length > 0 && (
            <div className="mt-5 grid min-w-0 gap-4 lg:grid-cols-2">
              {chartColumns.map((column) => (
                <ReportBarChart
                  key={column.key}
                  section={section}
                  column={column}
                  tableId={tableId}
                />
              ))}
            </div>
          )}
          <ReportDataTable section={section} id={tableId} />
        </>
      ) : (
        <p className="mt-4 text-sm leading-6 text-app-muted">
          Chưa có dữ liệu theo bộ lọc đã chọn.
        </p>
      )}
    </section>
  );
}
