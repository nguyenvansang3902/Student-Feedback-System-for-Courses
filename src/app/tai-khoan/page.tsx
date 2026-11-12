import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountDashboard } from "@/components/account/account-dashboard";
import { AppShell } from "@/components/app-shell/app-shell";
import { authDestination } from "@/components/auth/destination";
import { getPageActor } from "@/server/auth/http";
import { authorizeAuthAction } from "@/server/policies/auth";
import { getAccountWorkSummary } from "@/server/services/account-work-summary";
import { getMfaStatus } from "@/server/services/mfa";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Tài khoản của tôi | Khảo sát & phản hồi",
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  const actor = await getPageActor();
  if (!actor) redirect("/dang-nhap");
  if (actor.mustChangePassword || (actor.purpose && actor.purpose !== "FULL"))
    redirect(authDestination(actor));
  authorizeAuthAction(actor, "workspace");

  const [mfaStatus, summary] = await Promise.all([
    getMfaStatus(actor),
    getAccountWorkSummary(actor),
  ]);

  return (
    <AppShell actor={actor}>
      <AccountDashboard actor={actor} mfaStatus={mfaStatus} summary={summary} />
    </AppShell>
  );
}
