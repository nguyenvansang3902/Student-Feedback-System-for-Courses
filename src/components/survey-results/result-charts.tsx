import { BarChart3, Table2 } from "lucide-react";
import { useId, type ReactNode } from "react";
import type {
  SurveyGroupScore,
  SurveyQuestionScore,
} from "@/server/services/survey-score";

const countFormat = new Intl.NumberFormat("vi-VN");
const scoreFormat = new Intl.NumberFormat("vi-VN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const percentFormat = new Intl.NumberFormat("vi-VN", {
  style: "percent",
  maximumFractionDigits: 2,
});

export const countText = (value: number | null) =>
  value === null ? "—" : countFormat.format(value);
export const numberText = (value: number | null) =>
  value === null ? "—" : scoreFormat.format(value);
export const rateText = (value: number | null) =>
  value === null ? "—" : percentFormat.format(value);

function ChartTable({
  title,
  headings,
  rows,
}: {
  title: string;
  headings: string[];
  rows: { id: string; label: string; cells: string[] }[];
}) {
  return (
    <details className="mt-3">
      <summary
        aria-label={`Xem dạng bảng — ${title}`}
        className="ui-focus inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-app-control px-2 text-sm font-semibold text-app-primary hover:bg-app-primary-50"
      >
        <Table2 aria-hidden="true" className="size-4 shrink-0" />
        Xem dạng bảng
      </summary>
      <div
        role="region"
        aria-label={`Bảng số liệu ${title}`}
        tabIndex={0}
        className="ui-focus mt-2 max-h-[24rem] overflow-auto rounded-app-control border border-app-line"
      >
        <table className="w-full min-w-56 border-separate border-spacing-0 text-sm">
          <caption className="sr-only">{title}</caption>
          <thead className="sticky top-0 bg-app-subtle text-app-muted">
            <tr>
              {headings.map((heading, index) => (
                <th
                  key={heading}
                  scope="col"
                  className={`px-3 py-2 ${index === 0 ? "text-left" : "text-right"}`}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ id, label, cells }) => (
              <tr key={id} className="hover:bg-app-subtle">
                <th
                  scope="row"
                  className="ui-wrap border-t border-app-line px-3 py-2 text-left font-medium text-app-text"
                >
                  {label}
                </th>
                {cells.map((cell, index) => (
                  <td
                    key={headings[index + 1]}
                    className="whitespace-nowrap border-t border-app-line px-3 py-2 text-right text-app-text tabular-nums"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function ChartFrame({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const titleId = useId();
  return (
    <figure aria-labelledby={titleId} className="min-w-0">
      <figcaption
        id={titleId}
        className="ui-wrap flex items-start gap-2 text-sm font-semibold text-app-ink"
      >
        <BarChart3
          aria-hidden="true"
          className="size-4 shrink-0 text-app-primary"
        />
        {title}
      </figcaption>
      {children}
    </figure>
  );
}

export function ParticipationChart({
  participationRate,
  responseCount,
  taskCount,
}: {
  participationRate: number;
  responseCount: number | null;
  taskCount: number | null;
}) {
  const rows = [
    {
      id: "rate",
      label: "Tỉ lệ tham gia",
      cells: [rateText(participationRate)],
    },
  ];
  if (responseCount !== null)
    rows.push({
      id: "responses",
      label: "Số phiếu",
      cells: [countText(responseCount)],
    });
  if (taskCount !== null)
    rows.push({
      id: "tasks",
      label: "Nhiệm vụ khảo sát",
      cells: [countText(taskCount)],
    });
  const rate = Math.min(1, Math.max(0, participationRate));
  return (
    <div className="min-w-0 rounded-app-control border border-app-line bg-app-surface p-3">
      <ChartFrame title="Tỉ lệ tham gia">
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="size-11 shrink-0 text-app-primary"
            fill="none"
            strokeWidth="4"
          >
            <circle cx="22" cy="22" r="18" className="stroke-app-line" />
            <circle
              cx="22"
              cy="22"
              r="18"
              stroke="currentColor"
              strokeLinecap="round"
              transform="rotate(-90 22 22)"
              pathLength="100"
              strokeDasharray={`${rate * 100} 100`}
            />
          </svg>
          <div className="min-w-0">
            <p className="ui-wrap text-2xl font-bold text-app-primary tabular-nums">
              {rateText(participationRate)}
            </p>
            {responseCount !== null && taskCount !== null && (
              <p className="ui-wrap mt-1 text-xs text-app-muted tabular-nums">
                {countText(responseCount)} phiếu / {countText(taskCount)} nhiệm
                vụ
              </p>
            )}
          </div>
        </div>
        <ChartTable
          title="Tỉ lệ tham gia"
          headings={["Chỉ số", "Giá trị"]}
          rows={rows}
        />
      </ChartFrame>
    </div>
  );
}

const likertColors = [
  "bg-app-danger",
  "bg-app-amber-600",
  "bg-app-control",
  "bg-app-primary-500",
  "bg-app-primary",
];

export function LikertChart({ question }: { question: SurveyQuestionScore }) {
  const total = question.distribution.reduce(
    (sum, entry) => sum + entry.count,
    0,
  );
  const title = `Phân bố mức điểm — ${question.label}`;
  return (
    <div className="mt-3">
      <ChartFrame title={title}>
        {total > 0 ? (
          <>
            <div
              aria-hidden="true"
              className="mt-3 flex h-6 overflow-hidden rounded-app-control bg-app-subtle"
            >
              {question.distribution.map((entry, index) => (
                <div
                  key={entry.value}
                  className={likertColors[index % likertColors.length]}
                  style={{ width: `${(entry.count / total) * 100}%` }}
                />
              ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {question.distribution.map((entry, index) => (
                <li
                  key={entry.value}
                  tabIndex={0}
                  title={`${countText(entry.count)} lượt`}
                  className="ui-focus group min-w-16 rounded-app-control border border-app-line px-2 py-1 text-sm tabular-nums"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={`size-2 shrink-0 rounded-full ${likertColors[index % likertColors.length]}`}
                    />
                    <span className="break-all text-app-muted">
                      {entry.label}
                    </span>
                    <strong className="text-app-ink">
                      {rateText(entry.count / total)}
                    </strong>
                  </div>
                  <p className="text-xs text-app-muted opacity-0 group-hover:opacity-100 group-focus:opacity-100">
                    {countText(entry.count)} lượt
                  </p>
                </li>
              ))}
            </ul>
            <ChartTable
              title={title}
              headings={["Mức điểm", "Số lượt", "Tỉ lệ"]}
              rows={question.distribution.map((entry) => ({
                label: entry.label,
                id: entry.value,
                cells: [countText(entry.count), rateText(entry.count / total)],
              }))}
            />
          </>
        ) : (
          <p className="mt-2 text-sm text-app-muted">Chưa có điểm hợp lệ.</p>
        )}
      </ChartFrame>
    </div>
  );
}

export function CriteriaChart({
  groups,
  departmentGroups = [],
}: {
  groups: readonly SurveyGroupScore[];
  departmentGroups?: readonly SurveyGroupScore[];
}) {
  const rows = groups.flatMap((group) =>
    group.score === null
      ? []
      : [
          {
            id: group.groupId,
            title: group.title,
            score: group.score,
            reference:
              departmentGroups.find(
                (reference) => reference.groupId === group.groupId,
              )?.score ?? null,
          },
        ],
  );
  if (!rows.length) return null;
  const hasReference = rows.some(({ reference }) => reference !== null);
  return (
    <div className="rounded-app-control border border-app-line bg-app-surface p-3 sm:p-4">
      <ChartFrame title="Điểm theo nhóm tiêu chí">
        <p className="mt-2 text-xs text-app-muted">
          Thang biểu đồ 0–5{hasReference && " · Vạch dọc là điểm bộ môn"}
        </p>
        <ul className="mt-3 space-y-3">
          {rows.map(({ id, title, score, reference }) => (
            <li
              key={id}
              tabIndex={0}
              className="ui-focus group rounded-app-control px-2 py-1"
              title={
                reference !== null
                  ? `Bộ môn ${numberText(reference)}`
                  : numberText(score)
              }
            >
              <div className="mb-1.5 flex items-start justify-between gap-2 text-sm">
                <span className="ui-wrap min-w-0 text-app-text">{title}</span>
                <strong className="shrink-0 text-app-ink tabular-nums">
                  {numberText(score)}
                </strong>
              </div>
              <div
                aria-hidden="true"
                className="relative h-2 rounded-full bg-app-subtle"
              >
                <div
                  className="h-full rounded-full bg-app-primary"
                  style={{ width: `${score * 20}%` }}
                />
                {reference !== null && (
                  <span
                    className="absolute -top-0.5 h-3 w-0.5 -translate-x-1/2 rounded bg-app-ink"
                    style={{ left: `${reference * 20}%` }}
                  />
                )}
              </div>
              {reference !== null && (
                <p className="mt-1 text-xs text-app-muted opacity-0 group-hover:opacity-100 group-focus:opacity-100">
                  Bộ môn {numberText(reference)}
                </p>
              )}
            </li>
          ))}
        </ul>
        <ChartTable
          title="Điểm theo nhóm tiêu chí"
          headings={["Tiêu chí", "Điểm", ...(hasReference ? ["Bộ môn"] : [])]}
          rows={rows.map(({ id, title, score, reference }) => ({
            id,
            label: title,
            cells: [
              numberText(score),
              ...(hasReference ? [numberText(reference)] : []),
            ],
          }))}
        />
      </ChartFrame>
    </div>
  );
}
