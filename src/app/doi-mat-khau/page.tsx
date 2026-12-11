import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { getPageActor } from "@/server/auth/http";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Đổi mật khẩu",
  robots: { index: false, follow: false },
};

export default async function ChangePasswordPage() {
  const actor = await getPageActor({ allowPasswordChange: true });
  if (!actor) redirect("/dang-nhap");
  return (
    <AuthShell
      title="Đổi mật khẩu"
      description={
        actor.mustChangePassword
          ? "Tài khoản đang dùng mật khẩu tạm. Hãy đổi mật khẩu để tiếp tục."
          : "Sau khi đổi mật khẩu, các phiên đăng nhập hiện tại sẽ kết thúc."
      }
      illustration="security"
    >
      <AuthForm mode="change" />
    </AuthShell>
  );
}
