import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { MfaForm } from "@/components/auth/mfa-form";
import { authDestination } from "@/components/auth/destination";
import { getPageActor } from "@/server/auth/http";
import { authorizeAuthAction } from "@/server/policies/auth";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Thiết lập xác thực hai bước",
  robots: { index: false, follow: false },
};
export default async function MfaSetupPage() {
  const actor = await getPageActor();
  if (!actor) redirect("/dang-nhap");
  if (actor.purpose !== "MFA_SETUP") redirect(authDestination(actor));
  authorizeAuthAction(actor, "mfa-setup");
  return (
    <AuthShell
      title="Thiết lập xác thực hai bước"
      description="Phiên thiết lập kéo dài 5 phút kể từ khi mật khẩu được xác nhận. Mỗi mã QR mới có hiệu lực 60 giây."
      illustration="security"
    >
      <MfaForm
        mode="setup"
        periodSeconds={60}
        destination={actor.roles.includes("ADMIN") ? "/quan-tri" : "/tai-khoan"}
      />
    </AuthShell>
  );
}
