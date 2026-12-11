import { LockKeyhole } from "lucide-react";
import type {
  ResultBucket,
  ResultsCampaign,
} from "@/server/services/survey-results-types";
import type { SurveyGroupScore } from "@/server/services/survey-score";
import { CampaignStatus } from "../campaigns/types";
import { PageHeader, StatCard } from "../design/primitives";
import {
  countText,
  CriteriaChart,
  LikertChart,
  numberText,
  ParticipationChart,
  rateText,
} from "./result-charts";

export const levelNames = {
  CLASS: "Lớp học phần",
  COURSE: "Môn học",
  DEPARTMENT: "Bộ môn",
  FACULTY: "Khoa",
};

export function ResultCampaignHeading({
  campaign,
}: {
  campaign: ResultsCampaign;
}) {
  return (
    <PageHeader
      className="mt-5"
      title={campaign.title}
      description={
        <>
          <p>
            {campaign.semesterName} · {campaign.templateName}
          </p>
          <p className="mt-1 text-xs">
            Ngưỡng công bố: {countText(campaign.minResponses)} phiếu và{" "}
            {rateText(campaign.minRate)} tham gia
            {campaign.semesterLocked ? " · Học kỳ đã khóa sổ" : ""}
          </p>
        </>
      }
      actions={<CampaignStatus status={campaign.status} />}
    />
  );
}

export function ResultSummary({
  result,
  compact = false,
}: {
  result: ResultBucket;
  compact?: boolean;
}) {
  if (!result.available) {
    return (
      <p className="ui-wrap mt-4 flex items-start gap-2 rounded-app-control bg-app-amber-50 p-3 text-sm leading-6 text-app-amber">
        <LockKeyhole aria-hidden="true" className="mt-1 size-4 shrink-0" />
        {result.message || "Chưa có dữ liệu được công bố"}
      </p>
    );
  }

  if (compact) {
    return (
      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-xs text-app-muted">Điểm tổng hợp</dt>
          <dd className="mt-1 text-xl font-bold text-app-ink tabular-nums">
            {numberText(result.overallScore)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-app-muted">Tỉ lệ tham gia</dt>
          <dd className="mt-1 text-xl font-bold text-app-ink tabular-nums">
            {rateText(result.participationRate)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-app-muted">Số phiếu</dt>
          <dd className="mt-1 font-semibold text-app-ink tabular-nums">
            {countText(result.responseCount)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-app-muted">Nhiệm vụ khảo sát</dt>
          <dd className="mt-1 font-semibold text-app-ink tabular-nums">
            {countText(result.taskCount)}
          </dd>
        </div>
        {result.rating && (
          <div className="col-span-2">
            <dt className="text-xs text-app-muted">Mức đánh giá</dt>
            <dd className="ui-wrap mt-1 font-medium text-app-text">
              {result.rating}
            </dd>
          </div>
        )}
      </dl>
    );
  }

  return (
    <div className="mt-4 grid min-w-0 items-start gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        label="Điểm tổng hợp"
        value={numberText(result.overallScore)}
        detail={
          result.overallScore === null
            ? "Chưa có câu trả lời tính điểm."
            : result.rating && `Mức đánh giá: ${result.rating}`
        }
      />
      <StatCard label="Số phiếu" value={countText(result.responseCount)} />
      <StatCard label="Nhiệm vụ khảo sát" value={countText(result.taskCount)} />
      {result.participationRate === null ? (
        <StatCard label="Tỉ lệ tham gia" value="—" />
      ) : (
        <ParticipationChart
          participationRate={result.participationRate}
          responseCount={result.responseCount}
          taskCount={result.taskCount}
        />
      )}
    </div>
  );
}

export function ResultGroups({
  result,
  departmentGroups,
}: {
  result: ResultBucket;
  departmentGroups?: readonly SurveyGroupScore[];
}) {
  if (!result.available || !result.groups.length) return null;
  return (
    <div className="mt-6 space-y-4">
      <CriteriaChart
        groups={result.groups}
        departmentGroups={departmentGroups}
      />
      {result.groups.map((group) => (
        <section
          key={group.groupId}
          className="rounded-app-control border border-app-line bg-app-surface p-3 sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="ui-wrap min-w-0 font-bold text-app-ink">
              {group.title}
            </h3>
            <p className="text-sm text-app-muted tabular-nums">
              Điểm nhóm{" "}
              <strong className="text-app-ink">
                {numberText(group.score)}
              </strong>
            </p>
          </div>
          <p className="mt-2 text-xs text-app-muted tabular-nums">
            Trọng số nhóm {new Intl.NumberFormat("vi-VN").format(group.weight)}
          </p>
          {group.questions.length > 0 && (
            <div className="mt-4 space-y-5">
              {group.questions.map((question) => (
                <div
                  key={question.questionId}
                  className="border-t border-app-line pt-4"
                >
                  <h4 className="ui-wrap text-sm font-semibold leading-6 text-app-ink">
                    {question.label}
                  </h4>
                  <p className="mt-2 text-xs leading-6 text-app-muted tabular-nums">
                    {countText(question.validCount)} hợp lệ ·{" "}
                    {countText(question.naCount)} không áp dụng ·{" "}
                    {countText(question.blankCount)} bỏ trống
                  </p>
                  {question.type === "LIKERT" ? (
                    <>
                      <p className="mt-1 text-sm text-app-text tabular-nums">
                        Trung bình{" "}
                        <strong>
                          {numberText(question.mean)}
                          {question.mean !== null && `/${question.scaleMax}`}
                        </strong>
                        {" · "}Trọng số{" "}
                        {new Intl.NumberFormat("vi-VN").format(question.weight)}
                      </p>
                      <LikertChart question={question} />
                    </>
                  ) : (
                    question.distribution.length > 0 && (
                      <dl className="mt-3 flex flex-wrap gap-2">
                        {question.distribution.map((entry) => (
                          <div
                            key={entry.value}
                            className="min-w-0 rounded-app-control bg-app-subtle px-3 py-2 text-xs text-app-muted"
                          >
                            <dt className="ui-wrap">{entry.label}</dt>
                            <dd className="mt-1 font-semibold text-app-ink tabular-nums">
                              {countText(entry.count)} lượt
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
