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
      viewBox={motif === "torch" ? "-4 0 60 60" : "46 0 60 60"}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {motif === "torch" ? (
          <g transform="rotate(32 25 31)">
            <path
              d="M18 27c-6-6-4-12 0-16 0 4 2 6 4 7-1-6 4-10 7-15 3 7-1 12 1 15 2-1 4-4 5-6 4 7 2 12-3 16Z"
              fill="var(--color-app-accent)"
              fillOpacity=".38"
            />
            <path d="M16 28h19v5H16zm3 5 4 21q2 3 4 0l5-21m-10 5h7" />
          </g>
        ) : (
          <>
            <path
              d="M73 9h15v4H73zm3 4v13c0 6-11 9-11 18 0 7 6 11 15 11s16-4 16-11c0-9-11-12-11-18V13"
              fill="var(--color-app-accent)"
              fillOpacity=".15"
            />
            <path d="M86 17h4c10 0 8 15-2 16m-2-12h4c4 0 3 6-3 8M76 25h9m-16 24q10 7 22 0" />
            <path
              d="M59 53q8-9 15-14m-9 8c-6 0-10-3-11-8 6 1 10 3 11 8Zm3-3c-2-6-1-12 3-15 3 6 2 11-3 15Z"
              fill="var(--color-app-surface)"
            />
          </>
        )}
      </g>
    </svg>
  );
}
