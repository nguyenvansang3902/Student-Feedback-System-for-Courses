import { AppShell } from "@/components/app-shell/app-shell";
import { redirect } from "next/navigation";
import { authDestination } from "@/components/auth/destination";
import { NotificationListPanel } from "@/components/notifications/notification-list";
import { getPageActor } from "@/server/auth/http";
import { requireCan } from "@/server/policies/can";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Thông báo | Khảo sát & phản hồi",
  robots: { index: false, follow: false },
};
export default async function NotificationsPage() {
  const actor = await getPageActor();
  if (!actor) redirect("/dang-nhap");
  if (actor.mustChangePassword || actor.purpose !== "FULL")
    redirect(authDestination(actor));
  requireCan(actor, "notifications:list");
  return (
    <AppShell actor={actor}>
      <NotificationListPanel />
    </AppShell>
  );
}
