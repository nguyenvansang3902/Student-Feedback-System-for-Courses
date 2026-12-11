export function AuthIllustration({
  variant,
}: {
  variant: "login" | "security";
}) {
  return (
    <div
      aria-hidden="true"
      className="auth-plate"
      data-art={variant === "login" ? "column" : "amphora"}
    />
  );
}
