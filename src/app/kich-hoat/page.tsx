import type { Metadata } from "next";
import { TokenForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Kích hoạt tài khoản",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default function ActivationPage() {
  return (
    <AuthShell
      title="Kích hoạt tài khoản"
      description="Mở liên kết trong email để tạo mật khẩu lần đầu. Nếu chưa có liên kết, hãy yêu cầu gửi lại."
      illustration="security"
    >
      <TokenForm purpose="activate" />
    </AuthShell>
  );
}
