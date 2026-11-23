import Link from "next/link";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  ClipboardList,
  FileText,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  LibraryBig,
  Menu,
  MessageSquare,
  MessageSquarePlus,
  NotebookPen,
  ScrollText,
  Shield,
  SlidersHorizontal,
  TriangleAlert,
  Upload,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Role } from "@/generated/prisma/enums";
import type { AuthActor } from "@/server/auth/types";
import { Brand } from "@/components/auth/auth-shell";
import { LogoutButton } from "@/components/auth/logout-button";
import { Avatar, RoleBadge, roleTone } from "@/components/design/primitives";
import { ThemeToggle } from "@/components/design/theme-toggle";
import { getAppNavigation, getAppRole } from "./navigation";
import {
  AppBreadcrumbs,
  MobileNavigation,
  WorkspaceNavigation,
} from "./shell-navigation";

const navIcons: Record<string, LucideIcon> = {
  account: LayoutDashboard,
  notifications: Bell,
  workspace: GraduationCap,
  surveys: ClipboardList,
  campaigns: CalendarDays,
  templates: FileText,
  results: ChartNoAxesCombined,
  reports: ScrollText,
  feedback: MessageSquare,
  "feedback-create": MessageSquarePlus,
  improvements: NotebookPen,
  recommendations: BookOpen,
  inspection: Shield,
  anomalies: TriangleAlert,
  imports: Upload,
  users: Users,
  audit: ScrollText,
  "mfa-policy": KeyRound,
  "survey-threshold": SlidersHorizontal,
  "results-settings": SlidersHorizontal,
  "feedback-settings": SlidersHorizontal,
  "anomaly-settings": SlidersHorizontal,
  "report-settings": SlidersHorizontal,
};

function AccountMenu({ name, role }: { name: string; role?: Role }) {
  return (
    <details className="relative">
      <summary className="ui-focus flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg px-1.5 hover:bg-app-subtle sm:px-2 [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Menu tài khoản</span>
        <Avatar name={name} />
        <span className="hidden min-w-0 max-w-[18rem] items-center gap-2 md:flex xl:max-w-[22rem]">
          <span
            title={name}
            className="min-w-0 flex-1 truncate text-sm font-semibold text-app-ink"
          >
            {name}
          </span>
          {role && (
            <span className="shrink-0 whitespace-nowrap">
              <RoleBadge role={role} />
            </span>
          )}
        </span>
        <ChevronDown
          className="hidden size-4 shrink-0 text-app-muted md:block"
          aria-hidden="true"
        />
      </summary>
      <div className="absolute end-0 top-full z-10 mt-2 w-56 rounded-xl border border-app-line bg-app-surface p-2 shadow-lg">
        <p className="ui-wrap px-2.5 py-1 text-sm font-semibold text-app-ink md:hidden">
          {name}
        </p>
        {role && (
          <div className="px-2.5 pb-2 md:hidden">
            <RoleBadge role={role} />
          </div>
        )}
        <Link
          href="/tai-khoan"
          prefetch={false}
          className="ui-focus flex min-h-11 items-center rounded-lg px-2.5 text-sm font-semibold text-app-text hover:bg-app-subtle"
        >
          Tài khoản của tôi
        </Link>
        <Link
          href="/doi-mat-khau"
          prefetch={false}
          className="ui-focus flex min-h-11 items-center rounded-lg px-2.5 text-sm font-semibold text-app-text hover:bg-app-subtle"
        >
          Đổi mật khẩu
        </Link>
      </div>
    </details>
  );
}

export function AppShell({
  actor,
  children,
  role = getAppRole(actor),
  privacy = false,
  quiet = false,
}: {
  actor: AuthActor;
  children: ReactNode;
  role?: Role;
  privacy?: boolean;
  quiet?: boolean;
}) {
  const groups = getAppNavigation(actor, role).map((group) => ({
    ...group,
    items: group.items.map((item) => {
      const Icon = navIcons[item.id] ?? LibraryBig;
      return {
        ...item,
        icon: <Icon className="size-4 shrink-0" aria-hidden="true" />,
      };
    }),
  }));
  return (
    <div
      className="relative min-h-screen bg-app-canvas text-app-ink"
      data-role-tone={quiet ? "oversight" : roleTone(role)}
    >
      <a
        href="#noi-dung-chinh"
        className="ui-focus sr-only rounded-lg bg-app-surface p-3 font-semibold text-app-primary focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-50"
      >
        Bỏ qua tới nội dung
      </a>
      <header className="sticky top-0 z-40 border-b border-app-line bg-app-surface shadow-xs">
        <div className="mx-auto flex min-h-16 max-w-[96rem] items-center gap-2 px-3 sm:gap-3 sm:px-5 lg:px-8">
          <MobileNavigation
            groups={groups}
            openIcon={<Menu className="size-5" aria-hidden="true" />}
            closeIcon={<X className="size-5" aria-hidden="true" />}
          />
          <div className="min-w-0 flex-1 [&>a>span:nth-child(2)]:sr-only min-[380px]:[&>a>span:nth-child(2)]:not-sr-only">
            <Brand />
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <ThemeToggle />
            {!privacy && <AccountMenu name={actor.displayName} role={role} />}
            <div className="[&_button]:min-h-11 [&_button]:px-2 sm:[&_button]:px-4">
              <LogoutButton />
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto grid min-h-[calc(100dvh_-_4rem)] max-w-[96rem] lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden border-e border-app-line bg-app-surface lg:block">
          <div className="sticky top-16 max-h-[calc(100dvh_-_4rem)] overflow-y-auto p-3">
            <WorkspaceNavigation groups={groups} />
          </div>
        </aside>
        <div className="flex min-w-0 flex-col">
          <main
            id="noi-dung-chinh"
            tabIndex={-1}
            className="min-w-0 flex-1 scroll-mt-20 [&_:where(a,button,input,select,textarea,[tabindex])]:scroll-mt-20 px-4 py-6 focus:outline-none sm:px-6 lg:px-8 lg:py-8"
          >
            <AppBreadcrumbs groups={groups} />
            {children}
          </main>
          <footer className="border-t border-app-line px-4 py-4 text-sm leading-6 text-app-muted sm:px-6 lg:px-8">
            Khảo sát và phản hồi về môn học
          </footer>
        </div>
      </div>
    </div>
  );
}
