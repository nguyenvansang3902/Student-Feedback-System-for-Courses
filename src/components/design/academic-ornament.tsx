/** Decorative marginal drawings. Their meaning is already carried by the surrounding page. */
export function AcademicOrnament({ motif }: { motif: "manuscript" | "quill" }) {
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
      className="academic-ornament manuscript-mark"
      viewBox="0 0 172 60"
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
        {/* An unrolled manuscript with a reed pen and an olive branch. */}
        <path
          d="M20 42c4-4 4-11 6-18s3-9 9-9l51 2c-6 3-6 9-8 16s-3 13-9 15l-49-3c-8 0-9-8-4-9 3-1 5 2 4 5"
          fill="var(--color-app-accent)"
          fillOpacity=".20"
        />
        <path d="M34 15c-6 1-8 8-2 9 2 1 4-1 4-3m49-4c6 0 8 8 2 9l-6-.3M18 45l50 3c6 0 8-4 5-7l-50-3m13-10 21 1m-23 4 16 .6" />
        <path
          d="m58 37 5-9L93 3l4 4-31 26-8 4Z"
          fill="var(--color-app-accent)"
        />
        <path d="m63 28 3 5m-7 3 5-5M90 6l4 4" />
        <path d="M88 49c18-2 40-10 58-28m-41 23c-8-1-12-6-12-11 8 1 13 6 12 11Zm12-5c-6-4-8-10-6-16 7 4 9 10 6 16Zm10-5c0-8 2-14 8-17 2 7-2 13-8 17Zm7-4c7-1 15 0 20-4-4 7-13 9-20 4Zm-16 9c8 0 13 2 19 1-4 6-13 6-19-1Z" />
        <path
          d="M145 22q3-8 13-10-3 9-13 10Z"
          fill="var(--color-app-accent)"
          stroke="none"
        />
      </g>
    </svg>
  );
}
