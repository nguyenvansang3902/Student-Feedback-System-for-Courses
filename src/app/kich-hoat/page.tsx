import type { Metadata } from "next";
import { TokenForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Kích hoạt tài khoản",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

function activationMailpitUrl(): string | undefined {
  if (
    process.env.NODE_ENV !== "development" ||
    Number(process.env.SMTP_PORT ?? 1025) !== 1025
  )
    return;

  const app = URL.parse(process.env.APP_URL ?? "http://localhost:3000");
  const loopbackHosts = ["localhost", "127.0.0.1"];
  if (app?.protocol !== "http:" || !loopbackHosts.includes(app.hostname))
    return;

  const smtpHost = process.env.SMTP_HOST ?? "127.0.0.1";
  if (loopbackHosts.includes(smtpHost)) return `http://${app.hostname}:8025`;
  if (smtpHost === "mailpit" && app.port === "3014")
    return `http://${app.hostname}:8034`;
}

export default function ActivationPage() {
  return (
    <AuthShell
      title="Kích hoạt tài khoản"
      description="Dùng email của tài khoản đang chờ kích hoạt để nhận liên kết tạo mật khẩu lần đầu."
      illustration="security"
    >
      <TokenForm purpose="activate" mailpitUrl={activationMailpitUrl()} />
    </AuthShell>
  );
}
