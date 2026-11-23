import {
  CalendarClock,
  CalendarX2,
  Check,
  Clock3,
  LockKeyhole,
} from "lucide-react";
import type { StudentSurveyAvailability } from "@/server/services/student-survey-types";
import { StatusBadge } from "../design/primitives";

export const availabilityLabels: Record<StudentSurveyAvailability, string> = {
  AVAILABLE: "Đang nhận phiếu",
  COMPLETED: "Đã nộp",
  NOT_OPEN: "Chưa đến thời gian làm",
  CLOSED: "Đã kết thúc",
  SEMESTER_LOCKED: "Học kỳ đã khóa sổ",
};

const availabilityAppearance = {
  AVAILABLE: { tone: "info", Icon: Clock3 },
  COMPLETED: { tone: "success", Icon: Check },
  NOT_OPEN: { tone: "neutral", Icon: CalendarClock },
  CLOSED: { tone: "neutral", Icon: CalendarX2 },
  SEMESTER_LOCKED: { tone: "warning", Icon: LockKeyhole },
} as const;

export function SurveyStatus({
  availability,
}: {
  availability: StudentSurveyAvailability;
}) {
  const { tone, Icon } = availabilityAppearance[availability];
  return (
    <StatusBadge tone={tone}>
      <Icon aria-hidden="true" className="me-1.5 size-3.5 shrink-0" />
      {availabilityLabels[availability]}
    </StatusBadge>
  );
}

export function surveyDate(value: string | null) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "—";
  return value.split("-").reverse().join("/");
}
