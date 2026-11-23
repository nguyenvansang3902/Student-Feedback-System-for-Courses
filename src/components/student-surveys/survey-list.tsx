"use client";
import {
  ArrowRight,
  CalendarClock,
  ClipboardList,
  Timer,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import type {
  StudentSurveyList as SurveyListData,
  StudentSurveyListItem,
} from "@/server/services/student-survey-types";
import {
  Button,
  Card,
  PageHeader,
  RoleIllustration,
  Skeleton,
  StatusBadge,
  buttonClass,
} from "../design/primitives";
import { formatVietnameseDateTime } from "../design/date-time";
import { StatusIllustration } from "../design/status-illustration";
import { Field, inputStyle, Notice, Pager } from "../admin/ui";
import { useSurveyResource } from "./survey-client";
import { clearTaskSurveyDrafts } from "./survey-draft";
import { SurveyStatus, surveyDate } from "./survey-status";

type SurveyListResponse = SurveyListData & { serverTime?: string };

const dayMillis = 24 * 60 * 60 * 1000;
const numberFormat = new Intl.NumberFormat("vi-VN");
function ScheduleTime({ value }: { value: string }) {
  const millis = Date.parse(value);
  return Number.isFinite(millis) ? (
    <time dateTime={value}>{formatVietnameseDateTime(value)}</time>
  ) : (
    "—"
  );
}

function DeadlineBadge({
  endsAt,
  serverTime,
}: {
  endsAt: string;
  serverTime: string | undefined;
}) {
  const remaining = Date.parse(endsAt) - Date.parse(serverTime ?? "");
  if (!Number.isFinite(remaining) || remaining < 0) return null;
  const days = Math.ceil(remaining / dayMillis);
  const Icon = days <= 1 ? TriangleAlert : Timer;
  return (
    <StatusBadge tone={days <= 1 ? "danger" : days <= 3 ? "warning" : "info"}>
      <Icon aria-hidden="true" className="me-1.5 size-3.5 shrink-0" />
      {days === 0 ? "Đến hạn nộp" : `Còn ${numberFormat.format(days)} ngày`}
    </StatusBadge>
  );
}

function SurveyTaskCard({
  item,
  serverTime,
}: {
  item: StudentSurveyListItem;
  serverTime: string | undefined;
}) {
  const done = item.status === "DONE";
  return (
    <Card className="min-w-0 p-4 sm:p-6">
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-app-control bg-app-primary-100 text-app-primary"
        >
          <ClipboardList className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="ui-wrap text-xs leading-5 font-semibold text-app-muted">
            {item.semesterName} · {item.sectionCode}
          </p>
          <h2 className="ui-wrap mt-1 text-lg leading-snug font-bold text-app-ink sm:text-xl">
            {item.courseName}
          </h2>
          <p className="ui-wrap mt-1 text-sm leading-6 text-app-text">
            {item.campaignTitle}
          </p>
          {item.lecturerNames.length > 0 && (
            <dl className="mt-2 text-sm leading-6">
              <dt className="text-xs font-medium text-app-muted">
                Giảng viên theo phân công hiện tại
              </dt>
              <dd className="ui-wrap text-app-text">
                {item.lecturerNames.join(", ")}
              </dd>
            </dl>
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-start gap-2">
        <SurveyStatus availability={item.availability} />
        {!done && <StatusBadge>Chưa nộp</StatusBadge>}
        {item.canSubmit && (
          <DeadlineBadge endsAt={item.endsAt} serverTime={serverTime} />
        )}
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-3 rounded-app-control bg-app-subtle p-3 text-sm sm:gap-x-6 sm:p-4">
        <div className="min-w-0">
          <dt className="flex items-center gap-2 text-xs font-semibold text-app-muted">
            <CalendarClock
              aria-hidden="true"
              className="size-4 shrink-0 text-app-primary"
            />
            Hạn nộp
          </dt>
          <dd className="ui-wrap mt-1 font-semibold text-app-ink tabular-nums">
            <ScheduleTime value={item.endsAt} />
          </dd>
        </div>
        <div className="min-w-0 border-s border-app-line ps-3">
          <dt className="text-xs font-semibold text-app-muted">Bắt đầu</dt>
          <dd className="ui-wrap mt-1 text-app-text tabular-nums">
            <ScheduleTime value={item.startsAt} />
          </dd>
        </div>
      </dl>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {done && (
          <p className="ui-wrap text-xs leading-5 text-app-muted">
            Ngày hoàn thành: {surveyDate(item.doneDate)}
          </p>
        )}
        <Link
          href={`/khao-sat/${item.id}${done ? "/da-nop" : ""}`}
          className={`${buttonClass({ variant: item.canSubmit ? "primary" : "secondary" })} ms-auto w-full sm:w-auto`}
        >
          {done
            ? "Xem xác nhận"
            : item.canSubmit
              ? "Làm khảo sát"
              : "Xem lịch khảo sát"}
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </div>
    </Card>
  );
}

export function StudentSurveyList({ userId }: { userId: string }) {
  const [page, setPage] = useState(1),
    [status, setStatus] = useState("");
  const query = new URLSearchParams({
    page: String(page),
    pageSize: "20",
    ...(status ? { status } : {}),
  });
  const { data, error, loading, reload } =
    useSurveyResource<SurveyListResponse>(`/api/student-surveys?${query}`);
  useEffect(() => {
    for (const item of data?.items ?? [])
      if (
        item.status === "DONE" ||
        item.availability === "CLOSED" ||
        item.availability === "SEMESTER_LOCKED"
      )
        clearTaskSurveyDrafts({ userId, taskId: item.id });
  }, [data, userId]);
  function filter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(String(new FormData(event.currentTarget).get("status") ?? ""));
    setPage(1);
  }
  return (
    <>
      <PageHeader
        title="Khảo sát của tôi"
        description="Lịch khảo sát hiển thị theo giờ Việt Nam."
        role="SINH_VIEN"
        illustration={<RoleIllustration role="SINH_VIEN" />}
      />
      <form
        onSubmit={filter}
        className="mt-5 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-5"
      >
        <div className="grid items-end gap-3 min-[440px]:grid-cols-[minmax(0,20rem)_auto]">
          <Field id="survey-status" label="Trạng thái nhiệm vụ">
            <select name="status" id="survey-status" className={inputStyle}>
              <option value="">Tất cả nhiệm vụ</option>
              <option value="PENDING">Chưa hoàn thành</option>
              <option value="DONE">Đã hoàn thành</option>
            </select>
          </Field>
          <Button
            type="submit"
            variant="secondary"
            className="min-[440px]:justify-self-start"
          >
            Lọc danh sách
          </Button>
        </div>
      </form>
      <Notice message={error} error />
      {error && (
        <Button variant="secondary" onClick={reload}>
          Tải lại danh sách
        </Button>
      )}
      {loading && (
        <Card className="mt-5 space-y-3 p-5">
          <p role="status" className="text-sm text-app-muted">
            Đang tải khảo sát của sinh viên…
          </p>
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </Card>
      )}
      {data && (
        <>
          {data.items.length ? (
            <ul role="list" className="mt-5 grid gap-4">
              {data.items.map((item) => (
                <li key={item.id} className="min-w-0">
                  <SurveyTaskCard item={item} serverTime={data.serverTime} />
                </li>
              ))}
            </ul>
          ) : (
            <Card className="mt-5 p-6 text-center sm:p-8">
              <StatusIllustration kind="tasks" className="mx-auto h-24 w-32" />
              <h2 className="ui-wrap mt-2 text-lg font-bold text-app-ink">
                Chưa có khảo sát phù hợp
              </h2>
              <p className="ui-wrap mx-auto mt-2 max-w-sm text-sm leading-6 text-app-muted">
                Đổi bộ lọc hoặc quay lại khi lớp học phần có khảo sát.
              </p>
            </Card>
          )}
          <Pager page={page} total={data.total} change={setPage} />
        </>
      )}
    </>
  );
}
