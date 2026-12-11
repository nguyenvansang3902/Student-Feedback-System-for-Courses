import { AppShell } from "@/components/app-shell/app-shell";
import type { ReactNode } from "react";
import { requireAdminPageActor } from "@/components/admin/page-guard";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Quản trị hệ thống",
  robots: { index: false, follow: false },
};
export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const actor = await requireAdminPageActor();
  return <AppShell actor={actor}>{children}</AppShell>;
}
