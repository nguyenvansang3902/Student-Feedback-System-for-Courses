export function PublicHero() {
  return (
    <div
      aria-hidden="true"
      className="ui-dot-grid mx-auto w-full max-w-[32rem] rounded-app-card border border-app-primary-100 bg-app-primary-50 px-2.5 sm:px-5"
    >
      <svg
        viewBox="0 0 480 360"
        focusable="false"
        className="block h-auto w-full"
      >
        <circle cx="242" cy="185" r="134" className="fill-app-primary-100" />
        <path
          d="M65 208h350M122 58v239M352 51v248"
          fill="none"
          strokeDasharray="4 8"
          className="stroke-app-primary-300"
        />
        <circle cx="90" cy="112" r="5" className="fill-app-primary-400" />
        <circle cx="394" cy="286" r="6" className="fill-app-amber-400" />
        <circle cx="365" cy="157" r="4" className="fill-app-primary-400" />

        <rect
          x="151"
          y="42"
          width="163"
          height="283"
          rx="24"
          className="fill-app-primary-200"
        />
        <rect
          x="141"
          y="31"
          width="163"
          height="283"
          rx="24"
          className="fill-app-primary-950"
        />
        <rect
          x="149"
          y="39"
          width="147"
          height="267"
          rx="17"
          className="fill-app-surface"
        />
        <rect
          x="203"
          y="51"
          width="39"
          height="5"
          rx="2.5"
          className="fill-app-primary-200"
        />
        <rect
          x="165"
          y="73"
          width="115"
          height="45"
          rx="12"
          className="fill-app-primary"
        />
        <path
          d="M180 90h60m-60 11h42"
          fill="none"
          strokeLinecap="round"
          strokeWidth="4"
          className="stroke-app-primary-200"
        />
        <circle cx="263" cy="90" r="4" className="fill-app-amber-400" />
        {[130, 175, 220].map((top, row) => (
          <g key={top}>
            <rect
              x="165"
              y={top}
              width="115"
              height="37"
              rx="9"
              className="fill-app-primary-50"
            />
            <rect
              x="175"
              y={top + 7}
              width={row === 1 ? 48 : 38}
              height="3"
              rx="1.5"
              className="fill-app-primary-400"
            />
            {[181, 201, 221, 241, 261].map((left, column) => (
              <circle
                key={left}
                cx={left}
                cy={top + 24}
                r="5"
                className={
                  column === (row === 1 ? 4 : 3)
                    ? "fill-app-primary"
                    : "fill-app-primary-200"
                }
              />
            ))}
          </g>
        ))}
        <rect
          x="165"
          y="272"
          width="115"
          height="18"
          rx="9"
          className="fill-app-primary"
        />
        <path
          d="m217 281 4 3 7-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          className="stroke-app-surface"
        />

        <path
          d="M329 70h62a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14h-32l-18 13v-13h-12a14 14 0 0 1-14-14V84a14 14 0 0 1 14-14Z"
          className="fill-app-primary"
        />
        <circle cx="345" cy="98" r="4" className="fill-app-primary-100" />
        <circle cx="360" cy="98" r="4" className="fill-app-primary-100" />
        <circle cx="375" cy="98" r="4" className="fill-app-amber-400" />

        <rect
          x="291"
          y="175"
          width="125"
          height="83"
          rx="12"
          className="fill-app-surface stroke-app-primary-200"
          strokeWidth="2"
        />
        <path
          d="M307 239h93"
          className="stroke-app-primary-200"
          strokeWidth="2"
        />
        <rect
          x="314"
          y="216"
          width="13"
          height="22"
          rx="4"
          className="fill-app-primary-300"
        />
        <rect
          x="336"
          y="206"
          width="13"
          height="32"
          rx="4"
          className="fill-app-primary-500"
        />
        <rect
          x="358"
          y="193"
          width="13"
          height="45"
          rx="4"
          className="fill-app-primary"
        />
        <rect
          x="380"
          y="201"
          width="13"
          height="37"
          rx="4"
          className="fill-app-amber-400"
        />

        <circle cx="106" cy="245" r="43" className="fill-app-primary-200" />
        <path
          d="M106 214c-8 7-18 9-25 10v19c0 16 11 27 25 33 14-6 25-17 25-33v-19c-7-1-17-3-25-10Z"
          className="fill-app-primary"
        />
        <path
          d="m96 243 7 7 13-15"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-app-surface"
        />
      </svg>
    </div>
  );
}
