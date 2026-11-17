export function AuthIllustration({
  variant,
}: {
  variant: "login" | "security";
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 424 318"
      className="mx-auto block w-full max-w-[26.5rem]"
    >
      <circle cx="208" cy="159" r="130" fill="var(--color-app-primary-100)" />
      <circle cx="350" cy="58" r="8" fill="var(--color-app-amber-400)" />
      <circle cx="102" cy="248" r="6" fill="var(--color-app-primary-300)" />
      <path
        d="M75 94h22m-11-11v22m248 121h22m-11-11v22"
        fill="none"
        stroke="var(--color-app-primary-300)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {variant === "login" ? (
        <>
          <path
            d="M105 105a18 18 0 0 1 18-18h159a18 18 0 0 1 18 18v91a18 18 0 0 1-18 18h-93l-44 29v-29h-22a18 18 0 0 1-18-18Z"
            fill="var(--color-app-primary-300)"
            transform="translate(7 9)"
          />
          <path
            d="M105 105a18 18 0 0 1 18-18h159a18 18 0 0 1 18 18v91a18 18 0 0 1-18 18h-93l-44 29v-29h-22a18 18 0 0 1-18-18Z"
            fill="var(--color-app-surface)"
          />
          <path
            d="M137 128h116m-116 23h89m-89 23h45"
            stroke="var(--color-app-primary-300)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <rect
            x="243"
            y="163"
            width="109"
            height="96"
            rx="16"
            fill="var(--color-app-primary)"
          />
          <path
            d="M282 207v-9a15 15 0 0 1 30 0v9"
            fill="none"
            stroke="var(--color-app-surface)"
            strokeWidth="5"
          />
          <rect
            x="275"
            y="206"
            width="44"
            height="32"
            rx="8"
            fill="var(--color-app-amber-400)"
          />
          <path
            d="M297 218v8"
            stroke="var(--color-app-primary-950)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <rect
            x="125"
            y="47"
            width="151"
            height="228"
            rx="26"
            fill="var(--color-app-primary)"
          />
          <rect
            x="137"
            y="60"
            width="127"
            height="202"
            rx="17"
            fill="var(--color-app-surface)"
          />
          <path
            d="M180 76h41"
            stroke="var(--color-app-primary-300)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect
            x="153"
            y="112"
            width="94"
            height="48"
            rx="12"
            fill="var(--color-app-primary-100)"
          />
          <path
            d="M172 136h1m13 0h1m13 0h1m13 0h1m13 0h1"
            stroke="var(--color-app-primary)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M277 141c17 11 33 16 52 20v36c0 30-18 49-52 63-34-14-52-33-52-63v-36c19-4 35-9 52-20Z"
            fill="var(--color-app-primary-700)"
          />
          <path
            d="m254 199 16 15 29-32"
            fill="none"
            stroke="var(--color-app-amber-400)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
