import { AppShell } from "@/components/app-shell/app-shell";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { authDestination } from "@/components/auth/destination";
import { getPageActor } from "@/server/auth/http";
import { can } from "@/server/policies/can";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Đợt khảo sát môn học",
  robots: { index: false, follow: false },
};
export default async function CampaignsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const actor = await getPageActor();
  if (!actor) redirect("/dang-nhap");
  if (actor.mustChangePassword || (actor.purpose && actor.purpose !== "FULL"))
    redirect(authDestination(actor));
  if (!can(actor, "campaigns:read")) redirect("/tai-khoan");
  return <AppShell actor={actor}>{children}</AppShell>;
}
