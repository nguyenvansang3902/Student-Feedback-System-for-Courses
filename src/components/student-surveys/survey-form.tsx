"use client";
import {
  Check,
  ChevronLeft,
  ClipboardList,
  LockKeyhole,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
} from "react";
import type {
  StudentSurveyAnswerInput,
  StudentSurveyDetail,
  StudentSurveyQuestion,
  StudentSurveySubmitResult,
} from "@/server/services/student-survey-types";
import { buttonStyle, inputStyle, Notice, secondaryStyle } from "../admin/ui";
import { formatVietnameseDateTime } from "../design/date-time";
import { PageHeader } from "../design/primitives";
import { StatusIllustration } from "../design/status-illustration";
import {
  surveyMessageOf,
  surveyRequest,
  SurveyRequestError,
} from "./survey-client";
import {
  clearTaskSurveyDrafts,
  clearAllSurveyDrafts,
  isSurveyAnswerFilled,
  loadSurveyDraft,
  saveSurveyDraft,
  subscribeSurveyDraftEvents,
  type DraftContext,
  type SurveyAnswers,
} from "./survey-draft";
import { availabilityLabels, SurveyStatus } from "./survey-status";
import {
  createSurveyClock,
  readSurveyClock,
  syncSurveyClock,
} from "./survey-clock";
import style from "./survey-form.module.css";

type TaskResult = { item: StudentSurveyDetail; serverTime: string };

const questionLabels = {
  LIKERT: "Thang điểm",
  SINGLE_CHOICE: "Chọn một đáp án",
  MULTIPLE_CHOICE: "Chọn nhiều đáp án",
  BOOLEAN: "Có / Không",
  TEXT: "Tự luận",
};
const likertWords = {
  four: ["Rất không đồng ý", "Không đồng ý", "Đồng ý", "Rất đồng ý"],
  five: [
    "Rất không đồng ý",
    "Không đồng ý",
    "Trung lập",
    "Đồng ý",
    "Rất đồng ý",
  ],
};
const formatNumber = new Intl.NumberFormat("vi-VN");
const draftMessages = {
  empty:
    "Bản nháp được lưu tự động trên trình duyệt này khi sinh viên trả lời.",
  restored: "Đã khôi phục bản nháp của nhiệm vụ và phiên bản mẫu này.",
  expired: "Bản nháp cũ đã hết hạn và được xóa khỏi trình duyệt.",
  invalid:
    "Bản nháp cũ không hợp lệ và đã được xóa. Sinh viên có thể trả lời lại.",
  unavailable:
    "Trình duyệt không cho lưu nháp. Hãy giữ trang này mở đến khi nộp thành công.",
};

function focusSurveyTarget(target: HTMLElement | null) {
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "start" });
}

function SurveyQuestion({
  question,
  index,
  answer,
  disabled,
  invalid,
  change,
}: {
  question: StudentSurveyQuestion;
  index: string;
  answer?: StudentSurveyAnswerInput;
  disabled: boolean;
  invalid: boolean;
  change: (answer: StudentSurveyAnswerInput) => void;
}) {
  const id = `survey-question-${question.id}`;
  const na = !!answer?.isNotApplicable;
  const likert = question.type === "LIKERT";
  const set = (value: Omit<StudentSurveyAnswerInput, "questionId">) =>
    change({ questionId: question.id, ...value });
  const choices = likert
    ? Array.from(
        { length: (question.scaleMax ?? 5) - (question.scaleMin ?? 1) + 1 },
        (_, at) => ({
          id: String(at + (question.scaleMin ?? 1)),
          label: String(at + (question.scaleMin ?? 1)),
        }),
      )
    : question.type === "BOOLEAN"
      ? [
          { id: "true", label: "Có" },
          { id: "false", label: "Không" },
        ]
      : question.options;
  return (
    <fieldset
      id={id}
      tabIndex={-1}
      disabled={disabled}
      aria-describedby={`${id}-hint${invalid ? ` ${id}-error` : ""}`}
      className={`min-w-0 rounded-app-control border p-3 focus:outline-2 focus:outline-offset-2 focus:outline-app-focus sm:p-4 ${invalid ? "border-app-danger bg-app-danger-soft/40" : "border-app-line"}`}
    >
      <legend className="ui-wrap max-w-full px-1.5 text-base leading-6 font-semibold text-app-ink">
        {index}. {question.label}{" "}
        {question.required && (
          <span className="text-app-danger">
            * <span className="sr-only">Bắt buộc</span>
          </span>
        )}
      </legend>
      <p id={`${id}-hint`} className="mb-3 text-xs leading-5 text-app-muted">
        {questionLabels[question.type]} ·{" "}
        {question.required ? "Bắt buộc" : "Không bắt buộc"}
        {likert ? ` · ${question.scaleMin}–${question.scaleMax} điểm` : ""}
      </p>
      {question.type === "TEXT" ? (
        <>
          <label htmlFor={`${id}-text`} className="sr-only">
            Câu trả lời cho {question.label}
          </label>
          <textarea
            id={`${id}-text`}
            rows={4}
            maxLength={4000}
            className={`${inputStyle} min-w-0 resize-y`}
            value={answer?.valueText ?? ""}
            disabled={na || disabled}
            aria-required={question.required && !na}
            aria-invalid={invalid}
            aria-describedby={`${id}-count`}
            onChange={(event) => set({ valueText: event.target.value })}
          />
          <p
            id={`${id}-count`}
            className="mt-2 text-right text-xs text-app-muted tabular-nums"
          >
            {formatNumber.format(answer?.valueText?.length ?? 0)} / 4.000 ký tự
          </p>
        </>
      ) : (
        <div
          className={
            likert
              ? `grid gap-2 ${choices.length === 4 ? "md:grid-cols-4" : "md:grid-cols-5"}`
              : "grid gap-2"
          }
        >
          {choices.map((choice, choiceIndex) => {
            const checked = likert
              ? answer?.valueNumber === Number(choice.id)
              : question.type === "BOOLEAN"
                ? typeof answer?.valueBoolean === "boolean" &&
                  String(answer.valueBoolean) === choice.id
                : !!answer?.valueOptionIds?.includes(choice.id);
            const selected = checked && !na;
            const meaning = likert
              ? (choices.length === 4 ? likertWords.four : likertWords.five)[
                  choiceIndex
                ]
              : undefined;
            const meaningId = `${id}-choice-${choice.id}-meaning`;
            return (
              <label
                key={choice.id}
                className={`ui-interactive flex min-h-11 min-w-0 items-center gap-2 rounded-app-control border px-2.5 py-2 text-sm leading-5 ${likert ? "md:flex-wrap md:content-center md:justify-center md:text-center" : ""} ${selected ? "border-app-primary bg-app-primary-100 text-app-primary-dark" : "border-app-control bg-app-surface text-app-text"} ${na || disabled ? "cursor-not-allowed" : "cursor-pointer hover:bg-app-primary-50"}`}
              >
                <input
                  type={
                    question.type === "MULTIPLE_CHOICE" ? "checkbox" : "radio"
                  }
                  name={id}
                  value={choice.id}
                  checked={selected}
                  disabled={na || disabled}
                  aria-required={question.required && !na}
                  aria-invalid={invalid}
                  aria-label={meaning ? choice.label : undefined}
                  aria-describedby={meaning ? meaningId : undefined}
                  className="ui-focus size-4 shrink-0 accent-app-primary"
                  onChange={(event) => {
                    if (likert) set({ valueNumber: Number(choice.id) });
                    else if (question.type === "BOOLEAN")
                      set({ valueBoolean: choice.id === "true" });
                    else if (question.type === "SINGLE_CHOICE")
                      set({ valueOptionIds: [choice.id] });
                    else
                      set({
                        valueOptionIds: event.target.checked
                          ? [...(answer?.valueOptionIds ?? []), choice.id]
                          : (answer?.valueOptionIds ?? []).filter(
                              (value) => value !== choice.id,
                            ),
                      });
                  }}
                />
                <span
                  className={`ui-wrap min-w-0 ${likert ? "font-semibold tabular-nums" : "flex-1"}`}
                >
                  {choice.label}
                </span>
                {meaning && (
                  <span
                    id={meaningId}
                    className="ui-wrap min-w-0 flex-1 text-xs text-app-muted md:basis-full"
                  >
                    {meaning}
                  </span>
                )}
                {selected && (
                  <Check
                    aria-hidden="true"
                    className="size-4 shrink-0 text-app-primary md:order-first"
                  />
                )}
              </label>
            );
          })}
        </div>
      )}
      {question.allowNA && (
        <label className="mt-3 flex min-h-11 items-center gap-3 border-t border-app-line py-2 text-sm leading-6 text-app-text">
          <input
            type="checkbox"
            checked={na}
            disabled={disabled}
            className="ui-focus size-4 shrink-0 accent-app-primary"
            onChange={(event) =>
              set(event.target.checked ? { isNotApplicable: true } : {})
            }
          />
          <span>Không áp dụng với tôi</span>
        </label>
      )}
      {!question.required && !na && isSurveyAnswerFilled(question, answer) && (
        <button
          type="button"
          className="ui-focus mt-1 min-h-11 rounded-app-control px-1 text-sm font-semibold text-app-primary underline underline-offset-4"
          onClick={() => set({})}
        >
          Bỏ câu trả lời này
        </button>
      )}
      {invalid && (
        <p
          id={`${id}-error`}
          className="mt-3 text-sm font-medium text-app-danger"
        >
          {question.allowNA
            ? "Hãy trả lời câu này hoặc chọn Không áp dụng với tôi."
            : "Hãy trả lời câu bắt buộc này."}
        </p>
      )}
    </fieldset>
  );
}

export function StudentSurveyForm({
  initial,
  userId,
  serverTime,
}: {
  initial: StudentSurveyDetail;
  userId: string;
  serverTime: number;
}) {
  const router = useRouter();
  const [item, setItem] = useState(initial);
  const [draft, setDraft] = useState<{
    ready: boolean;
    answers: SurveyAnswers;
    message: string;
  }>({
    ready: false,
    answers: {},
    message: "Đang kiểm tra bản nháp trên thiết bị…",
  });
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [needsStatusCheck, setNeedsStatusCheck] = useState(false);
  const [invalidIds, setInvalidIds] = useState<string[]>([]);
  const focusValidation = useRef(false);
  const errorSummary = useRef<HTMLElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const submitBar = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const savingAllowed = useRef(true);
  const draftEpoch = useRef(0);
  const initialDraftNotice = useRef<{
    initial: StudentSurveyDetail;
    userId: string;
    state: "invalid" | "expired";
  } | null>(null);
  const clock = useRef(createSurveyClock(serverTime));
  const template = item.template;
  const context: DraftContext | null = template
    ? { userId, taskId: item.id, template, endsAt: item.endsAt }
    : null;
  const questions = template?.groups.flatMap((group) => group.questions) ?? [];
  const answered = questions.filter((question) =>
    isSurveyAnswerFilled(question, draft.answers[question.id]),
  ).length;
  const required = questions.filter((question) => question.required);
  const requiredAnswered = required.filter((question) =>
    isSurveyAnswerFilled(question, draft.answers[question.id]),
  ).length;

  useEffect(() => {
    if ((error || focusValidation.current) && errorSummary.current) {
      focusValidation.current = false;
      focusSurveyTarget(errorSummary.current);
    }
  }, [error, invalidIds]);

  useEffect(() => {
    if (!initial.canSubmit || !initial.template) {
      if (
        initial.status === "DONE" ||
        initial.availability === "CLOSED" ||
        initial.availability === "SEMESTER_LOCKED"
      ) {
        initialDraftNotice.current = null;
        clearTaskSurveyDrafts({ userId, taskId: initial.id });
      }
      return;
    }
    const epoch = draftEpoch.current;
    const loaded = loadSurveyDraft(
      {
        userId,
        taskId: initial.id,
        template: initial.template,
        endsAt: initial.endsAt,
      },
      undefined,
      readSurveyClock(clock.current),
    );
    // Replay effect không được làm mất thông báo sau khi nháp hỏng đã bị dọn.
    // Ref chỉ giữ trạng thái thông báo, không giữ thêm bản sao đáp án.
    if (loaded.state === "invalid" || loaded.state === "expired")
      initialDraftNotice.current = { initial, userId, state: loaded.state };
    else if (
      loaded.state === "empty" &&
      initialDraftNotice.current?.initial === initial &&
      initialDraftNotice.current.userId === userId
    )
      loaded.state = initialDraftNotice.current.state;
    queueMicrotask(() => {
      if (!savingAllowed.current || epoch !== draftEpoch.current) return;
      setDraft({
        ready: true,
        answers: loaded.answers,
        message: draftMessages[loaded.state],
      });
    });
  }, [initial, userId]);
  useEffect(() => {
    if (!draft.ready || !item.canSubmit || !item.template || busy) return;
    const timer = setTimeout(() => {
      if (
        savingAllowed.current &&
        !saveSurveyDraft(
          {
            userId,
            taskId: item.id,
            template: item.template!,
            endsAt: item.endsAt,
          },
          draft.answers,
          undefined,
          readSurveyClock(clock.current),
        )
      )
        setDraft((current) => ({
          ...current,
          message: draftMessages.unavailable,
        }));
    }, 500);
    return () => clearTimeout(timer);
  }, [draft.ready, draft.answers, item, userId, busy]);
  useEffect(() => {
    let active = true,
      reading = false;
    const check = async () => {
      if (reading) return;
      reading = true;
      const epoch = draftEpoch.current;
      try {
        const result = await surveyRequest<TaskResult>(
          `/api/student-surveys/${item.id}`,
        );
        if (!active || epoch !== draftEpoch.current) return;
        clock.current = syncSurveyClock(clock.current, result.serverTime);
        setItem(result.item);
        if (
          result.item.status === "DONE" ||
          ["CLOSED", "SEMESTER_LOCKED"].includes(result.item.availability)
        ) {
          savingAllowed.current = false;
          initialDraftNotice.current = null;
          clearTaskSurveyDrafts({ userId, taskId: item.id });
          setDraft({
            ready: false,
            answers: {},
            message:
              "Bản nháp đã được xóa vì nhiệm vụ đã hoàn thành hoặc không còn nhận phiếu.",
          });
          if (result.item.status === "DONE") {
            router.replace(`/khao-sat/${item.id}/da-nop`);
            router.refresh();
          }
        } else if (
          !item.canSubmit &&
          result.item.canSubmit &&
          result.item.template
        ) {
          const loaded = loadSurveyDraft(
            {
              userId,
              taskId: item.id,
              template: result.item.template,
              endsAt: result.item.endsAt,
            },
            undefined,
            readSurveyClock(clock.current),
          );
          savingAllowed.current = true;
          setDraft({
            ready: true,
            answers: loaded.answers,
            message: draftMessages[loaded.state],
          });
        }
      } catch {
        /* Khi offline, giữ nháp và để lần nộp/kiểm trạng thái tiếp theo xác minh ở máy chủ. */
      } finally {
        reading = false;
      }
    };
    const focus = () => {
      void check();
    };
    window.addEventListener("focus", focus);
    const timer = setInterval(() => {
      if (
        item.canSubmit &&
        readSurveyClock(clock.current) > new Date(item.endsAt).getTime()
      )
        void check();
    }, 1000);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("focus", focus);
    };
  }, [item.canSubmit, item.endsAt, item.id, router, userId]);

  useEffect(
    () =>
      subscribeSurveyDraftEvents((event) => {
        if (event.kind === "logout") {
          draftEpoch.current++;
          savingAllowed.current = false;
          initialDraftNotice.current = null;
          clearAllSurveyDrafts(undefined, false);
          setDraft({
            ready: false,
            answers: {},
            message: "Sinh viên đã đăng xuất ở tab khác.",
          });
          window.location.replace("/dang-nhap");
          return;
        }
        if (event.userId !== userId || event.taskId !== item.id) return;
        draftEpoch.current++;
        savingAllowed.current = false;
        initialDraftNotice.current = null;
        clearTaskSurveyDrafts({ userId, taskId: item.id }, undefined, false);
        setDraft({
          ready: false,
          answers: {},
          message:
            "Nháp đã được xóa ở tab khác. Hãy kiểm tra trạng thái nhiệm vụ.",
        });
        setNeedsStatusCheck(true);
      }),
    [item.id, userId],
  );

  function completed() {
    savingAllowed.current = false;
    initialDraftNotice.current = null;
    clearTaskSurveyDrafts({ userId, taskId: item.id });
    setDraft({ ready: false, answers: {}, message: "" });
    router.replace(`/khao-sat/${item.id}/da-nop`);
    router.refresh();
  }
  function change(answer: StudentSurveyAnswerInput) {
    if (!savingAllowed.current) return;
    const answers = { ...draft.answers, [answer.questionId]: answer };
    const saved = context
      ? saveSurveyDraft(
          context,
          answers,
          undefined,
          readSurveyClock(clock.current),
        )
      : false;
    setDraft((current) => ({
      ...current,
      answers,
      message: saved ? current.message : draftMessages.unavailable,
    }));
    setInvalidIds((current) =>
      current.filter((id) => id !== answer.questionId),
    );
    setError(undefined);
  }
  function applyTask(
    updated: StudentSurveyDetail,
    serverTime: string,
    epoch: number,
  ) {
    if (epoch !== draftEpoch.current) return false;
    clock.current = syncSurveyClock(clock.current, serverTime);
    setItem(updated);
    savingAllowed.current = updated.canSubmit;
    if (
      updated.canSubmit &&
      updated.template &&
      (!draft.ready ||
        updated.template.id !== template?.id ||
        updated.template.version !== template?.version)
    ) {
      const loaded = loadSurveyDraft(
        {
          userId,
          taskId: updated.id,
          template: updated.template,
          endsAt: updated.endsAt,
        },
        undefined,
        readSurveyClock(clock.current),
      );
      setDraft({
        ready: true,
        answers: loaded.answers,
        message: draftMessages[loaded.state],
      });
    }
    return true;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      pending.current ||
      !savingAllowed.current ||
      needsStatusCheck ||
      !item.canSubmit ||
      !context ||
      !draft.ready
    )
      return;
    const missing = required.filter(
      (question) => !isSurveyAnswerFilled(question, draft.answers[question.id]),
    );
    setInvalidIds(missing.map((question) => question.id));
    if (missing.length) {
      focusValidation.current = true;
      setError(undefined);
      return;
    }
    pending.current = true;
    setBusy(true);
    setError(undefined);
    saveSurveyDraft(
      context,
      draft.answers,
      undefined,
      readSurveyClock(clock.current),
    );
    try {
      const result = await surveyRequest<{ item: StudentSurveySubmitResult }>(
        `/api/student-surveys/${item.id}/submit`,
        {
          answers: questions
            .filter((question) =>
              isSurveyAnswerFilled(question, draft.answers[question.id]),
            )
            .map((question) => draft.answers[question.id]),
        },
      );
      if (result.item.status !== "DONE")
        throw new Error("Chưa xác định được trạng thái nộp phiếu.");
      completed();
    } catch (submitError) {
      // Mất phản hồi có thể xảy ra sau COMMIT. Chỉ đọc trạng thái, tuyệt đối không tự gửi lại POST.
      try {
        const epoch = draftEpoch.current;
        const result = await surveyRequest<TaskResult>(
          `/api/student-surveys/${item.id}`,
        );
        if (epoch !== draftEpoch.current) return;
        if (result.item.status === "DONE") {
          completed();
          return;
        }
        if (!applyTask(result.item, result.serverTime, epoch)) return;
        if (
          result.item.availability === "CLOSED" ||
          result.item.availability === "SEMESTER_LOCKED"
        ) {
          initialDraftNotice.current = null;
          clearTaskSurveyDrafts({ userId, taskId: item.id });
          setDraft({
            ready: false,
            answers: {},
            message: "Bản nháp đã được xóa vì khảo sát không còn nhận phiếu.",
          });
        }
        setError(
          submitError instanceof SurveyRequestError
            ? `${submitError.message}${result.item.canSubmit ? " Nhiệm vụ vẫn chưa hoàn thành; sinh viên có thể kiểm tra rồi tự nộp lại." : ""}`
            : "Chưa nhận được xác nhận nộp. Nhiệm vụ vẫn chưa hoàn thành; bản nháp được giữ để sinh viên kiểm tra rồi tự nộp lại.",
        );
      } catch {
        setNeedsStatusCheck(true);
        setError(
          "Chưa xác định được phiếu đã nộp hay chưa. Bản nháp vẫn được giữ. Hãy dùng nút Kiểm tra trạng thái trước khi nộp lại.",
        );
      }
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  async function checkStatus() {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    const epoch = draftEpoch.current;
    try {
      const result = await surveyRequest<TaskResult>(
        `/api/student-surveys/${item.id}`,
      );
      if (epoch !== draftEpoch.current) return;
      if (result.item.status === "DONE") {
        completed();
        return;
      }
      setNeedsStatusCheck(false);
      if (!applyTask(result.item, result.serverTime, epoch)) return;
      if (
        !result.item.canSubmit &&
        ["CLOSED", "SEMESTER_LOCKED"].includes(result.item.availability)
      ) {
        initialDraftNotice.current = null;
        clearTaskSurveyDrafts({ userId, taskId: item.id });
        setDraft({
          ready: false,
          answers: {},
          message: "Bản nháp đã được xóa vì khảo sát không còn nhận phiếu.",
        });
      }
      setError(
        result.item.canSubmit
          ? "Nhiệm vụ chưa hoàn thành. Sinh viên có thể kiểm tra câu trả lời rồi nộp."
          : availabilityLabels[result.item.availability],
      );
    } catch (statusError) {
      setError(surveyMessageOf(statusError));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  function keepFocusVisible(event: FocusEvent<HTMLFormElement>) {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.matches(":focus-visible"))
      return;
    requestAnimationFrame(() => {
      if (document.activeElement !== target) return;
      const progress = progressBar.current;
      const actions = submitBar.current;
      if (!progress || !actions) return;
      const progressRect = progress.getBoundingClientRect();
      const actionsRect = actions.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const top =
        !progress.contains(target) &&
        getComputedStyle(progress).position === "sticky" &&
        progressRect.top <= 68
          ? Math.max(72, progressRect.bottom + 8)
          : 72;
      const bottom =
        !actions.contains(target) &&
        getComputedStyle(actions).position === "sticky"
          ? Math.min(window.innerHeight - 8, actionsRect.top - 8)
          : window.innerHeight - 8;
      if (targetRect.top < top) window.scrollBy(0, targetRect.top - top);
      else if (
        targetRect.bottom > bottom &&
        targetRect.top < bottom + actionsRect.height
      )
        window.scrollBy(
          0,
          Math.min(targetRect.bottom - bottom, targetRect.top - top),
        );
    });
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Link
        href="/khao-sat"
        className="ui-focus inline-flex min-h-11 items-center gap-2 rounded-app-control px-1.5 text-sm font-semibold text-app-primary hover:underline hover:underline-offset-4"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
        Khảo sát của tôi
      </Link>
      <PageHeader
        className="mt-3"
        role="SINH_VIEN"
        eyebrow={`${item.semesterName} · ${item.sectionCode}`}
        title={item.courseName}
        description={item.campaignTitle}
        actions={<SurveyStatus availability={item.availability} />}
      />
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <dl className="grid content-start gap-3 rounded-app-card border border-app-line bg-app-surface px-4 py-4 text-sm min-[480px]:grid-cols-2">
          <div>
            <dt className="text-xs text-app-muted">Bắt đầu · giờ Việt Nam</dt>
            <dd className="mt-1 text-app-text">
              <time dateTime={item.startsAt}>
                {formatVietnameseDateTime(item.startsAt)}
              </time>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-app-muted">
              Kết thúc theo lịch · giờ Việt Nam
            </dt>
            <dd className="mt-1 text-app-text">
              <time dateTime={item.endsAt}>
                {formatVietnameseDateTime(item.endsAt)}
              </time>
            </dd>
          </div>
        </dl>
        <aside className="flex items-start gap-3 rounded-app-card border border-app-primary-200 bg-app-primary-50 p-4 text-sm leading-6 text-app-primary-dark">
          <LockKeyhole aria-hidden="true" className="mt-1 size-4 shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold">Quyền riêng tư của phiếu</p>
            <p className="mt-1">
              Phiếu trả lời được lưu riêng với trạng thái nhiệm vụ; dữ liệu ứng
              dụng không gắn phiếu với tài khoản của sinh viên. Nội dung tự luận
              có thể tự tiết lộ danh tính, vì vậy sinh viên nên tránh ghi tên
              hoặc mã sinh viên.
            </p>
          </div>
        </aside>
      </div>
      {!item.canSubmit || !template ? (
        <section className="mt-5 flex flex-wrap items-center gap-4 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:flex-nowrap sm:p-6">
          <StatusIllustration
            kind={item.availability === "NOT_OPEN" ? "tasks" : "locked"}
            className="size-24 shrink-0 sm:size-32"
          />
          <div className="min-w-0">
            <h2 className="text-xl font-bold text-app-ink">
              {availabilityLabels[item.availability]}
            </h2>
            <p className="mt-2 text-sm leading-6 text-app-muted">
              {item.availability === "NOT_OPEN"
                ? "Sinh viên có thể quay lại trong thời gian đợt khảo sát nhận phiếu."
                : "Nhiệm vụ hiện không nhận phiếu. Trạng thái và thời gian được máy chủ kiểm tra lại khi nộp."}
            </p>
            <Notice
              message={
                draft.message.includes("đã được xóa")
                  ? draft.message
                  : undefined
              }
            />
            <button
              type="button"
              className={`mt-4 ${secondaryStyle}`}
              disabled={busy}
              onClick={() => void checkStatus()}
            >
              Kiểm tra trạng thái
            </button>
            <Notice message={error} error />
          </div>
        </section>
      ) : (
        <>
          <aside className="mt-4 rounded-app-card border border-app-line bg-app-amber-50 p-4 text-sm leading-6 text-app-amber-950">
            <p className="font-semibold">Lưu ý khi dùng thiết bị chung</p>
            <p>
              Nháp chỉ lưu trên trình duyệt này, tối đa 7 ngày. Người dùng chung
              thiết bị có thể đọc nháp; hãy đăng xuất để xóa nháp sau khi sử
              dụng.
            </p>
            <p role="status" className="mt-2">
              {draft.message}
            </p>
          </aside>
          <form
            onSubmit={(event) => void submit(event)}
            onFocus={keepFocusVisible}
            className={`${style.form} mt-4 space-y-4`}
            noValidate
          >
            <div
              ref={progressBar}
              className={`${style.progress} rounded-app-card border border-app-line bg-app-surface px-4 py-3 shadow-app-card`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm tabular-nums">
                <p className="font-semibold text-app-ink">
                  Đã trả lời {formatNumber.format(answered)}/
                  {formatNumber.format(questions.length)} câu
                </p>
                <p className="text-xs text-app-muted">
                  Bắt buộc {formatNumber.format(requiredAnswered)}/
                  {formatNumber.format(required.length)}
                </p>
              </div>
              <progress
                aria-label="Tiến trình trả lời khảo sát"
                max={questions.length || 1}
                value={answered}
                className={`${style.meter} mt-2 block h-2 w-full overflow-hidden rounded-full bg-app-subtle`}
              />
            </div>
            {(error || invalidIds.length > 0) && (
              <section
                ref={errorSummary}
                tabIndex={-1}
                aria-labelledby="survey-error-summary"
                className="flex items-start gap-3 rounded-app-card border border-app-danger bg-app-danger-soft px-4 py-3 text-app-danger focus:outline-2 focus:outline-offset-2 focus:outline-app-focus"
              >
                <TriangleAlert
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0"
                />
                <div className="min-w-0">
                  <h2 id="survey-error-summary" className="font-semibold">
                    {invalidIds.length
                      ? "Câu bắt buộc chưa trả lời"
                      : "Trạng thái phiếu khảo sát"}
                  </h2>
                  <p role="alert" className="mt-1 text-sm leading-6">
                    {error ??
                      `Còn ${formatNumber.format(invalidIds.length)} câu bắt buộc. Chọn một câu để đến phần trả lời.`}
                  </p>
                  {invalidIds.length > 0 && (
                    <ul className="mt-1">
                      {questions
                        .filter((question) => invalidIds.includes(question.id))
                        .map((question) => {
                          const anchor = `survey-question-${question.id}`;
                          return (
                            <li key={question.id}>
                              <a
                                href={`#${anchor}`}
                                className="ui-focus ui-wrap inline-flex min-h-11 items-center rounded-app-control py-1 text-sm font-semibold underline underline-offset-4"
                                onClick={(event) => {
                                  event.preventDefault();
                                  focusSurveyTarget(
                                    document.getElementById(anchor),
                                  );
                                }}
                              >
                                {question.label}
                              </a>
                            </li>
                          );
                        })}
                    </ul>
                  )}
                </div>
              </section>
            )}
            <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_13rem]">
              <nav
                aria-label="Các nhóm câu hỏi"
                className={`${style.sidebar} hidden rounded-app-card border border-app-line bg-app-surface p-3 shadow-app-card xl:col-start-2 xl:row-start-1 xl:block`}
              >
                <p className="flex items-start gap-2 px-2 pb-2 text-sm font-semibold text-app-ink">
                  <ClipboardList
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-app-primary"
                  />
                  Các nhóm câu hỏi
                </p>
                <ol className="space-y-1">
                  {template.groups.map((group, index) => {
                    const anchor = `survey-group-${group.id}`;
                    return (
                      <li key={group.id}>
                        <a
                          href={`#${anchor}`}
                          className="ui-focus ui-wrap flex min-h-11 items-center rounded-app-control px-2 py-1 text-sm leading-5 text-app-primary hover:bg-app-primary-50"
                          onClick={(event) => {
                            event.preventDefault();
                            focusSurveyTarget(document.getElementById(anchor));
                          }}
                        >
                          {index + 1}. {group.title}
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
              <div className="min-w-0 space-y-4 xl:col-start-1 xl:row-start-1">
                <p className="ui-wrap px-1 text-xs leading-6 text-app-muted">
                  {template.name} · Phiên bản {template.version}. Dấu * là câu
                  bắt buộc.
                </p>
                {template.groups.map((group, groupIndex) => (
                  <section
                    key={group.id}
                    aria-labelledby={`survey-group-${group.id}`}
                    className="min-w-0 rounded-app-card border border-app-line bg-app-surface p-3 shadow-app-card sm:p-5"
                  >
                    <h2
                      id={`survey-group-${group.id}`}
                      tabIndex={-1}
                      className="ui-wrap flex min-w-0 items-start gap-2 rounded-app-control text-lg font-bold text-app-ink focus:outline-2 focus:outline-offset-2 focus:outline-app-focus sm:text-xl"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-grid size-7 shrink-0 place-items-center rounded-app-control bg-app-primary-100 text-sm text-app-primary-dark tabular-nums"
                      >
                        {groupIndex + 1}
                      </span>
                      <span>{group.title}</span>
                    </h2>
                    <div className="mt-4 space-y-4">
                      {group.questions.map((question, questionIndex) => (
                        <SurveyQuestion
                          key={question.id}
                          question={question}
                          index={`${groupIndex + 1}.${questionIndex + 1}`}
                          answer={draft.answers[question.id]}
                          disabled={busy || !draft.ready}
                          invalid={invalidIds.includes(question.id)}
                          change={change}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
            <section className="rounded-app-card border border-app-line bg-app-surface p-4 sm:p-6">
              <h2 className="text-lg font-bold text-app-ink">
                Kiểm tra trước khi nộp
              </h2>
              <p className="mt-2 text-sm leading-6 text-app-muted">
                Mỗi nhiệm vụ chỉ nộp một lần. Sau khi gửi thành công, sinh viên
                không thể đọc lại, sửa hoặc xóa nội dung phiếu.
              </p>
            </section>
            <div
              ref={submitBar}
              data-survey-actions
              className={`${style.actions} flex flex-wrap gap-2 rounded-app-card border border-app-line bg-app-surface p-2.5 shadow-app-raised sm:justify-end sm:p-3`}
            >
              <button
                type="submit"
                disabled={busy || needsStatusCheck || !draft.ready}
                className={`${buttonStyle} min-w-0 flex-1 max-sm:px-2 sm:flex-none`}
              >
                {busy ? "Đang kiểm tra và gửi…" : "Nộp phiếu khảo sát"}
              </button>
              <button
                type="button"
                className={`${secondaryStyle} min-w-0 flex-1 max-sm:px-2 sm:flex-none`}
                disabled={busy}
                onClick={() => void checkStatus()}
              >
                Kiểm tra trạng thái
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
