import {
  BookOpen,
  CalendarDays,
  Circle,
  CircleCheck,
  ClipboardCheck,
  FileText,
  GraduationCap,
  MessageSquareMore,
  Presentation,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import type { FeedbackCategory } from "@/server/services/feedback-types";
import { categoryLabels } from "./labels";

const categoryCards: Record<
  FeedbackCategory,
  {
    icon: LucideIcon;
    description: string;
  }
> = {
  GIANG_DAY: {
    icon: Presentation,
    description: "Cách giảng, hướng dẫn và hỗ trợ trong giờ học.",
  },
  NOI_DUNG_DE_CUONG: {
    icon: FileText,
    description: "Mục tiêu, nội dung và kế hoạch học tập.",
  },
  TAI_LIEU: {
    icon: BookOpen,
    description: "Giáo trình, bài đọc hoặc tài liệu của môn học.",
  },
  KIEM_TRA_DANH_GIA: {
    icon: ClipboardCheck,
    description: "Bài tập, kiểm tra và cách đánh giá trong học phần.",
  },
  THI_KET_THUC_HOC_PHAN: {
    icon: GraduationCap,
    description: "Tổ chức thi, đề thi hoặc vấn đề phát sinh trong kỳ thi.",
  },
  TO_CHUC_LOP_HOC: {
    icon: CalendarDays,
    description: "Lịch học, phòng học và tổ chức lớp.",
  },
  KHIEU_NAI_NGHIEM_TRONG: {
    icon: ShieldAlert,
    description: "Sự việc cần Phòng Thanh tra xem xét.",
  },
  KHAC: {
    icon: MessageSquareMore,
    description: "Vấn đề về học phần chưa có trong các mục trên.",
  },
};

export function FeedbackCategoryCards({
  categories,
  category,
  disabled,
  onChange,
}: {
  categories: readonly FeedbackCategory[];
  category: FeedbackCategory;
  disabled: boolean;
  onChange: (category: FeedbackCategory) => void;
}) {
  return (
    <fieldset disabled={disabled} className="min-w-0">
      <legend className="mb-3 text-sm font-semibold text-app-ink">
        Chọn nhanh loại phản hồi
      </legend>
      <div className="grid gap-2 min-[480px]:grid-cols-2">
        {categories.map((value) => {
          const { icon: Icon, description } = categoryCards[value];
          const ChoiceMark = value === category ? CircleCheck : Circle;
          const optionId = `feedback-category-card-${value}`;
          const sensitive = value === "KHIEU_NAI_NGHIEM_TRONG";
          return (
            <label key={value} className="relative block h-full min-w-0">
              <input
                type="radio"
                name="feedback-category-card"
                value={value}
                checked={value === category}
                onChange={() => onChange(value)}
                aria-labelledby={`${optionId}-label`}
                aria-describedby={`${optionId}-description`}
                className="peer sr-only"
              />
              <span className="ui-interactive flex h-full min-h-11 cursor-pointer items-start gap-3 rounded-app-control border border-app-control bg-app-surface p-3 hover:bg-app-primary-50 peer-checked:border-app-primary peer-checked:bg-app-primary-50 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-app-focus peer-disabled:cursor-not-allowed peer-disabled:opacity-75">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-app-control ${sensitive ? "bg-app-amber-soft text-app-amber" : "bg-app-primary-100 text-app-primary"}`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span className="ui-wrap min-w-0 flex-1">
                  <span
                    id={`${optionId}-label`}
                    className="block text-sm font-semibold leading-5 text-app-ink"
                  >
                    {categoryLabels[value]}
                  </span>
                  <span
                    id={`${optionId}-description`}
                    className="mt-1 block text-xs leading-5 text-app-muted"
                  >
                    {description}
                  </span>
                </span>
                <ChoiceMark
                  aria-hidden="true"
                  className={`mt-1 size-4 shrink-0 ${value === category ? "text-app-primary" : "text-app-muted"}`}
                />
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
