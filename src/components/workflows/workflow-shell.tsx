import { AppShell } from "@/components/app-shell/app-shell";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { authDestination } from "../auth/destination";
import { getPageActor } from "@/server/auth/http";
import { can, type PolicyAction } from "@/server/policies/can";

export async function requireWorkflowPageActor(action: PolicyAction) {
  const actor = await getPageActor();
  if (!actor) redirect("/dang-nhap");
  if (actor.mustChangePassword || (actor.purpose && actor.purpose !== "FULL"))
    redirect(authDestination(actor));
  if (!can(actor, action)) redirect("/tai-khoan");
  return actor;
}
export async function WorkflowShell({
  children,
  action,
}: {
  children: ReactNode;
  action: PolicyAction;
}) {
  const actor = await requireWorkflowPageActor(action);
  return <AppShell actor={actor}>{children}</AppShell>;
}
