import Link from "next/link";

export function Brand() {
  return (
    <Link
      href="/"
      className="ui-focus flex min-w-0 items-center gap-2.5 rounded-lg"
    >
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-xl bg-app-primary text-sm font-bold text-white"
      >
        KS
      </span>
      <span className="min-w-0">
        <span className="block text-sm leading-tight font-bold text-app-ink">
          Khảo sát &amp; phản hồi
        </span>
        <span className="sr-only"> — Trang chủ</span>
      </span>
    </Link>
  );
}
