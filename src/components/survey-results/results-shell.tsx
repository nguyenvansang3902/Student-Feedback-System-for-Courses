import { AppShell } from "@/components/app-shell/app-shell";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { authDestination } from "../auth/destination";
import { getPageActor } from "@/server/auth/http";
import { can } from "@/server/policies/can";

export async function ResultsShell({ children }: { children: ReactNode }) {
  const actor = await getPageActor();
  if (!actor) redirect("/dang-nhap");
  if (actor.mustChangePassword || (actor.purpose && actor.purpose !== "FULL"))
    redirect(authDestination(actor));
  if (
    !["results:read", "results:assessment", "results:incomplete"].some(
      (action) => can(actor, action),
    )
  )
    redirect("/tai-khoan");
  return <AppShell actor={actor}>{children}</AppShell>;
}
