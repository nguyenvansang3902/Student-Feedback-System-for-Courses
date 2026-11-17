export function ErrorScreen({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto flex min-h-[min(100svh,42rem)] max-w-5xl items-center px-4 py-8 sm:px-8">
      <div className="grid w-full items-center gap-7 rounded-app-card border border-app-line bg-app-surface p-6 shadow-app-card sm:grid-cols-[1fr_11rem] sm:p-12">
        <div>
          <p className="text-sm font-semibold text-app-amber">500</p>
          <h1 className="mt-2 text-3xl leading-tight font-bold text-app-ink sm:text-5xl">
            Chưa tải được trang
          </h1>
          <p className="mt-4 max-w-lg leading-7 text-app-muted">
            Trang gặp sự cố khi tải. Thử lại hoặc về trang chủ để tiếp tục.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={retry}
              className="ui-focus ui-interactive inline-flex min-h-11 items-center rounded-app-control border border-app-primary bg-app-primary px-4 py-2 text-sm font-semibold text-white hover:bg-app-primary-dark"
            >
              Thử lại
            </button>
            {/* Điều hướng tài liệu mới để khôi phục sau lỗi trong cây ứng dụng. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="ui-focus ui-interactive inline-flex min-h-11 items-center rounded-app-control border border-app-control bg-app-surface px-4 py-2 text-sm font-semibold text-app-ink hover:bg-app-subtle"
            >
              Về trang chủ
            </a>
          </div>
        </div>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 168 128"
          className="order-first mx-auto w-28 sm:order-last sm:w-full"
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
          <circle cx="127" cy="34" r="7" className="fill-app-amber-400" />
          <g
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-app-primary"
          >
            <path
              d="M56 58a16 16 0 0 1 18-19l-9 11 8 8 11-9a16 16 0 0 1-19 18L47 86a5 5 0 0 1-7-7Z"
              className="fill-app-surface"
            />
            <path
              d="M83 83a9 9 0 0 1 8-9 13 13 0 0 1 25 3 8 8 0 0 1 12 7 8 8 0 0 1-8 8H92a9 9 0 0 1-9-9Z"
              className="fill-app-primary-200"
            />
          </g>
        </svg>
      </div>
    </main>
  );
}
