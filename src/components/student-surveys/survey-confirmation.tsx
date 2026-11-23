"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import type { StudentSurveyDetail } from "@/server/services/student-survey-types";
import { buttonClass, PageHeader } from "../design/primitives";
import { StatusIllustration } from "../design/status-illustration";
import { clearTaskSurveyDrafts } from "./survey-draft";
import { surveyDate } from "./survey-status";
export function StudentSurveyConfirmation({
  item,
  userId,
}: {
  item: StudentSurveyDetail;
  userId: string;
}) {
  useEffect(() => {
    clearTaskSurveyDrafts({ userId, taskId: item.id });
  }, [userId, item.id]);
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Đã nộp khảo sát"
        role="SINH_VIEN"
        description={
          <p>
            Cảm ơn sinh viên đã gửi phiếu. Sau khi nộp, nội dung không hiển thị
            lại và phiếu không thể sửa, xóa hoặc nộp lại.
          </p>
        }
        illustration={<StatusIllustration kind="success" className="w-28" />}
      />
      <section
        aria-labelledby="survey-completion-details"
        className="mt-4 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-6"
      >
        <div className="flex items-center gap-2">
          <StatusIllustration
            kind="success"
            className="w-16 shrink-0 sm:hidden"
          />
          <h2
            id="survey-completion-details"
            className="text-lg font-semibold text-app-ink"
          >
            Phiếu đã ghi nhận
          </h2>
        </div>
        <dl className="mt-4 grid gap-4 rounded-app-control bg-app-subtle p-4 text-sm sm:grid-cols-2">
          <div className="min-w-0 sm:col-span-2">
            <dt className="text-xs text-app-muted">Môn học · lớp học phần</dt>
            <dd className="ui-wrap mt-1 font-semibold text-app-ink">
              {item.courseName} · {item.sectionCode}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs text-app-muted">Đợt khảo sát</dt>
            <dd className="ui-wrap mt-1 text-app-text">{item.campaignTitle}</dd>
          </div>
          <div>
            <dt className="text-xs text-app-muted">Ngày hoàn thành</dt>
            <dd className="mt-1 text-app-text tabular-nums">
              {surveyDate(item.doneDate)}
            </dd>
          </div>
        </dl>
        <Link
          href="/khao-sat"
          className={`mt-5 w-full sm:w-auto ${buttonClass()}`}
        >
          Về khảo sát của tôi
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
    </div>
  );
}
