import Link from "next/link";

export function Brand() {
  return (
    <Link
      href="/"
      className="ui-focus flex min-w-0 items-center gap-2.5 rounded-lg"
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 64 64"
        className="brand-mark size-10 shrink-0"
      >
        <rect width="64" height="64" rx="16" className="fill-app-primary" />
        <path
          d="M19 17h26a6 6 0 0 1 6 6v15a6 6 0 0 1-6 6H31l-9 6v-6h-3a6 6 0 0 1-6-6V23a6 6 0 0 1 6-6Z"
          className="fill-app-primary-100"
        />
        <g className="fill-app-primary">
          <rect x="21" y="31" width="5.5" height="7" rx="1.5" />
          <rect x="29.25" y="26" width="5.5" height="12" rx="1.5" />
          <rect x="37.5" y="21" width="5.5" height="17" rx="1.5" />
        </g>
        <circle cx="48" cy="16" r="6" className="fill-app-amber-400" />
      </svg>
      <span className="min-w-0">
        <span className="block text-sm leading-tight font-bold text-app-ink">
          Khảo sát &amp; phản hồi
        </span>
        <span className="sr-only"> — Trang chủ</span>
      </span>
    </Link>
  );
}
