import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Quên mật khẩu",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Quên mật khẩu"
      description="Nhập email của tài khoản để nhận liên kết đặt lại mật khẩu."
      illustration="security"
    >
      <AuthForm mode="forgot" />
    </AuthShell>
  );
}
