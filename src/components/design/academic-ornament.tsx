/** Decorative marginal drawings. Their meaning is already carried by the surrounding page. */
export function AcademicOrnament({
  motif,
}: {
  motif: "torch" | "flask" | "quill";
}) {
  if (motif === "quill") {
    return (
      <svg
        className="academic-ornament quill-mark"
        viewBox="0 0 128 56"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <g
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 32h22m74 0h22" opacity=".4" />
          <path
            d="M56 18h24c8 0 9 11 2 11h-5m3-11c-9 0-7 10-4 16l5 11H56c-5-8-7-13-8-20"
            fill="var(--color-app-accent)"
            fillOpacity=".12"
          />
          <path d="M55 45c-6 0-6 8 0 8h27c6 0 6-8 0-8h-2c-3 0-4 4-1 4h3M56 29q3-2 6 0t6 0m-10 6q3-2 6 0t6 0" />
          <path
            d="M53 25C42 23 33 16 35 3c9 3 17 11 18 22Z"
            fill="var(--color-app-accent)"
            fillOpacity=".35"
          />
          <path d="M41 11q10 11 15 20m-12-16-5-1m8 5-1-6" />
        </g>
      </svg>
    );
  }
  return (
    <svg
      className="academic-ornament footer-mark"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {motif === "torch" ? (
          <>
            <path
              fill="var(--color-app-primary-300)"
              d="M23 32 5.7 55.7c-2.6 3.7.2 6.4 3.7 3.9L34 41"
            />
            <path fill="var(--paper)" d="m22 30 3.8-3.8 13 12.8-3.9 4Z" />
            <path
              fill="var(--color-app-accent)"
              d="M26 27c-3.8-3.9-4.6-8.1-3.1-12.7l5.5 4C29.6 8 43.7 8.2 50.8 2.7c.4 4.5-1.5 9-5.7 12.9l8.4-2.3c-.7 3.4-2.7 6.6-5.1 9.2l8.1-2.7c-1.5 10.1-9.9 18.1-18.8 18.3Z"
            />
            <path
              fill="var(--paper)"
              d="M31.6 30.9c-3.3-5.6-.9-10.7 5.5-14.2-1.4 5.4-.1 8.7 2.9 9.6 1.9.5 3.9-.5 5.5-2.4-.2 5.2-3.9 9-8.7 9.3"
            />
          </>
        ) : (
          <>
            <path
              fill="var(--color-app-primary-300)"
              d="m31.2 8.3-1.4-5.2h11.1l-1.3 5.2M28.2 8.4h14.3c1.5 0 2 1.5 1 2.6l-2.1 2.2H30.7l-3-2.6c-.9-.9-.7-2.2.5-2.2Z"
            />
            <path
              fill="var(--color-app-accent)"
              d="M30.8 13.4v14.4c0 3-3.7 5.1-6.4 7.8a15.4 15.4 0 0 0-4.2 9.2q-1.2 5 1.1 9.5c2.1 4 7.7 5.9 15.2 5.9 12.9 0 20.3-4.7 20.3-13.4 0-6.9-4.3-11.1-9.5-15.8-3.4-3-5.7-5.1-5.7-8.1V13.4"
            />
            <path d="M42 17.3h3.9c8.8 0 11.2 10.3 3.4 15.4M42 21h3.4c4.3 0 5.9 4.6 1.3 7.8m-14-14.9 1.2 3.8h4.9l1-3.8" />
            <path
              fill="var(--color-app-primary-300)"
              d="M21.6 51C12.2 50.9 6.1 45.8 3.4 39.2c8 .2 14.8 3.2 18.2 11.8Zm-1.1-3c-3.3-4.2-3.2-10 .1-14.9 3 4.2 4.2 9.4 1.9 14.8m-12.7-5 11.9 8.5"
            />
            <ellipse
              fill="var(--color-app-primary-700)"
              cx="14"
              cy="54.2"
              rx="7.1"
              ry="5"
              transform="rotate(-15 14 54.2)"
            />
            <ellipse
              fill="var(--color-app-primary-700)"
              cx="24.6"
              cy="54"
              rx="4.5"
              ry="6.6"
              transform="rotate(-37 24.6 54)"
            />
            <path
              stroke="var(--paper)"
              d="M10.6 54a4.1 4.1 0 0 1 3.6-2m8.3-.1 1.2 1.7"
              strokeWidth="1.6"
            />
          </>
        )}
      </g>
    </svg>
  );
}
