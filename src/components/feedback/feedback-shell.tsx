import { AppShell } from "@/components/app-shell/app-shell";
import { redirect } from "next/navigation";
import { type ReactNode } from "react";
import { authDestination } from "../auth/destination";
import { getPageActor } from "@/server/auth/http";
import { can } from "@/server/policies/can";

export async function FeedbackShell({
  children,
  inspection = false,
}: {
  children: ReactNode;
  inspection?: boolean;
}) {
  const actor = await getPageActor();
  if (!actor) redirect("/dang-nhap");
  if (actor.mustChangePassword || (actor.purpose && actor.purpose !== "FULL"))
    redirect(authDestination(actor));
  if (!can(actor, inspection ? "inspection:list" : "feedback:list"))
    redirect("/tai-khoan");
  return (
    <AppShell actor={actor} quiet={inspection}>
      {children}
    </AppShell>
  );
}
