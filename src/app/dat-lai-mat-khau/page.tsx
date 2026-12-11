import type { Metadata } from "next";
import { TokenForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Đặt lại mật khẩu",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Đặt lại mật khẩu"
      description="Liên kết đặt lại mật khẩu dùng một lần và hết hạn sau 30 phút."
      illustration="security"
    >
      <TokenForm purpose="reset" />
    </AuthShell>
  );
}
