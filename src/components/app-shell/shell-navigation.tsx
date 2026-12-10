"use client";

import { AcademicOrnament } from "@/components/design/academic-ornament";

import Link from "next/link";
import { EditorialFilm } from "../design/editorial-film";
import { usePathname } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { describeAppPath } from "./active-route";
import type { AppNavItem } from "./navigation";

export interface RenderedNavGroup {
  id: string;
  label: string;
  items: (AppNavItem & { icon: ReactNode })[];
}

export function WorkspaceNavigation({
  groups,
  onNavigate,
}: {
  groups: RenderedNavGroup[];
  onNavigate?: () => void;
}) {
  const { active } = describeAppPath(usePathname(), groups);
  return (
    <nav aria-label="Điều hướng chính" className="space-y-5">
      {groups.map((group) => (
        <div key={group.id}>
          <p className="px-3 text-xs leading-5 font-semibold text-app-muted">
            {group.label}
          </p>
          <ul className="mt-1.5 space-y-1">
            {group.items.map(({ id, href, label, icon }) => {
              const current = active?.href === href;
              return (
                <li key={id}>
                  <Link
                    href={href}
                    prefetch={false}
                    aria-current={current ? "page" : undefined}
                    onClick={onNavigate}
                    className={`ui-focus ui-wrap flex min-h-11 items-center gap-2.5 rounded-lg border-s-[3px] px-2.5 py-2.5 text-sm leading-5 font-semibold ${
                      current
                        ? "border-app-role-line bg-app-role-soft text-app-role"
                        : "border-transparent text-app-text hover:bg-app-subtle hover:text-app-ink"
                    }`}
                  >
                    {icon}
                    <span className="min-w-0">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <AcademicOrnament motif="quill" />
    </nav>
  );
}

export function MobileNavigation({
  groups,
  openIcon,
  closeIcon,
}: {
  groups: RenderedNavGroup[];
  openIcon: ReactNode;
  closeIcon: ReactNode;
}) {
  const drawer = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);

  function open() {
    drawer.current?.showModal();
    setExpanded(true);
    closeButton.current?.focus();
  }

  function close() {
    drawer.current?.close();
  }

  return (
    <div className="lg:hidden">
      <button
        ref={openButton}
        type="button"
        aria-label="Mở menu điều hướng"
        aria-expanded={expanded}
        aria-controls="app-navigation-drawer"
        className="ui-focus grid size-11 place-items-center rounded-lg border border-app-control bg-app-surface text-app-ink hover:bg-app-subtle"
        onClick={open}
      >
        {openIcon}
      </button>
      <dialog
        ref={drawer}
        id="app-navigation-drawer"
        aria-labelledby="app-navigation-title"
        className="fixed inset-y-0 inset-s-0 m-0 h-dvh max-h-dvh w-[min(20rem,calc(100%_-_1rem))] max-w-none overflow-y-auto border-e border-app-line bg-app-surface p-3 text-app-ink shadow-xl backdrop:bg-slate-950/50"
        onClose={() => {
          setExpanded(false);
          openButton.current?.focus();
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-app-line pb-2">
          <p id="app-navigation-title" className="px-2 text-base font-bold">
            Điều hướng
          </p>
          <button
            ref={closeButton}
            type="button"
            aria-label="Đóng menu điều hướng"
            className="ui-focus grid size-11 place-items-center rounded-lg text-app-ink hover:bg-app-subtle"
            onClick={close}
          >
            {closeIcon}
          </button>
        </div>
        <WorkspaceNavigation groups={groups} onNavigate={close} />
      </dialog>
    </div>
  );
}

// These pages place the film inside their EditorialHeader. Other workspaces use the breadcrumb row.
const filmHeaderRoutes = new Set([
  "/tai-khoan",
  "/dot-khao-sat",
  "/khao-sat",
  "/quan-tri/nguoi-dung",
]);

export function AppBreadcrumbs({ groups }: { groups: RenderedNavGroup[] }) {
  const pathname = usePathname().replace(/\/+$/, "");
  const { active, current, isSection, isAccount } = describeAppPath(
    pathname,
    groups,
  );
  const filmInHeading =
    filmHeaderRoutes.has(pathname) || pathname.startsWith("/khong-gian/");
  return (
    <div className="workspace-trail mb-5">
      <nav aria-label="Đường dẫn điều hướng">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-6 text-app-muted">
          {!isAccount && (
            <li className="flex items-center gap-2">
              <Link
                href="/tai-khoan"
                prefetch={false}
                className="ui-focus rounded font-semibold text-app-primary hover:underline"
              >
                Tổng quan
              </Link>
              <span aria-hidden="true">/</span>
            </li>
          )}
          {active && !isSection && (
            <li className="flex min-w-0 items-center gap-2">
              <Link
                href={active.href}
                prefetch={false}
                className="ui-focus ui-wrap rounded font-semibold text-app-primary hover:underline"
              >
                {active.label}
              </Link>
              <span aria-hidden="true">/</span>
            </li>
          )}
          <li
            aria-current="page"
            className="ui-wrap min-w-0 font-medium text-app-text"
          >
            {current}
          </li>
        </ol>
      </nav>
      {!filmInHeading && <EditorialFilm className="trail-film" />}
    </div>
  );
}
