export const statusIllustrations = {
  forbidden: "Không đủ quyền",
  missing: "Không tìm thấy",
  error: "Lỗi hệ thống",
  tasks: "Chưa có nhiệm vụ",
  feedback: "Chưa có phản hồi",
  results: "Chưa có kết quả",
  locked: "Kết quả thiếu mẫu",
  success: "Hoàn tất",
} as const;

type StatusKind = keyof typeof statusIllustrations;

export function StatusIllustration({
  kind,
  className,
}: {
  kind: StatusKind;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 168 128"
      className={className}
      fill="none"
    >
      <rect
        x="24"
        y="10"
        width="120"
        height="108"
        rx="26"
        className="fill-app-primary-50"
      />
      <circle cx="39" cy="36" r="7" className="fill-app-primary-200" />
      <path
        d="M130 28v18m-9-9h18"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-app-primary-300"
      />
      <path
        d="M32 95h23a7 7 0 0 1 7 7v3a7 7 0 0 1-7 7H43l-8 7v-7h-3a7 7 0 0 1-7-7v-3a7 7 0 0 1 7-7Z"
        className="fill-app-primary-200"
      />
      <circle cx="128" cy="101" r="8" className="fill-app-amber-400" />
      <g
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-app-primary"
      >
        {kind === "forbidden" && (
          <>
            <path d="M69 65V51a15 15 0 0 1 30 0v14" />
            <rect
              x="58"
              y="63"
              width="52"
              height="29"
              rx="9"
              className="fill-app-surface"
            />
            <path d="M84 74v7m35-24h11m-5.5-5.5v11" />
          </>
        )}
        {kind === "missing" && (
          <>
            <circle cx="79" cy="60" r="22" className="fill-app-surface" />
            <path d="m95 77 19 19M69 60h20" />
          </>
        )}
        {kind === "error" && (
          <>
            <path
              d="M56 58a16 16 0 0 1 18-19l-9 11 8 8 11-9a16 16 0 0 1-19 18L47 86a5 5 0 0 1-7-7Z"
              className="fill-app-surface"
            />
            <path
              d="M83 83a9 9 0 0 1 8-9 13 13 0 0 1 25 3 8 8 0 0 1 12 7 8 8 0 0 1-8 8H92a9 9 0 0 1-9-9Z"
              className="fill-app-primary-200"
            />
          </>
        )}
        {kind === "tasks" && (
          <>
            <rect
              x="56"
              y="38"
              width="56"
              height="57"
              rx="10"
              className="fill-app-surface"
            />
            <path d="M69 33v11m30-11v11M56 55h56m-39 20 7 7 15-16" />
          </>
        )}
        {kind === "feedback" && (
          <>
            <rect
              x="50"
              y="52"
              width="67"
              height="40"
              rx="9"
              className="fill-app-surface"
            />
            <path
              d="m51 59 32 20 33-20m-42-15h20a7 7 0 0 1 7 7v8H77l-8 7V51a7 7 0 0 1 5-7Z"
              className="fill-app-primary-200"
            />
          </>
        )}
        {kind === "results" && (
          <>
            <rect
              x="55"
              y="37"
              width="56"
              height="55"
              rx="10"
              className="fill-app-surface"
            />
            <path d="M67 76h20m-16-1V66m8 9V60m8 15V53" />
            <circle cx="105" cy="75" r="13" className="fill-app-primary-100" />
            <path d="m115 85 10 10" />
          </>
        )}
        {kind === "locked" && (
          <>
            <path d="M55 59V48a11 11 0 0 1 22 0v11" />
            <rect
              x="49"
              y="56"
              width="34"
              height="28"
              rx="7"
              className="fill-app-surface"
            />
            <path d="M66 66v8m26 17v-8m12 8V75m12 16V66" />
          </>
        )}
        {kind === "success" && (
          <>
            <circle cx="84" cy="63" r="30" className="fill-app-surface" />
            <path d="m70 63 9 9 19-20" />
          </>
        )}
      </g>
    </svg>
  );
}
