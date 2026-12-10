import { AcademicOrnament } from "@/components/design/academic-ornament";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Brand } from "../design/brand";
import { ThemeToggle } from "../design/theme-toggle";
import { AuthIllustration } from "./auth-illustration";

export { Brand } from "../design/brand";

export const focusRing = "ui-focus";

export function AuthShell({
  title,
  description,
  illustration = "login",
  children,
}: Readonly<{
  title: string;
  description: string;
  illustration?: "login" | "security";
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-svh flex-col bg-app-canvas">
      <a
        href="#noi-dung-xac-thuc"
        className="ui-focus sr-only rounded-app-control bg-app-surface px-4 py-2 font-semibold text-app-primary focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10"
      >
        Bỏ qua tới nội dung
      </a>
      <header className="border-b border-app-line bg-app-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <Brand />
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link
              href="/"
              className="ui-focus inline-flex min-h-11 items-center gap-2 rounded-app-control px-1.5 text-sm font-semibold text-app-primary hover:underline"
            >
              <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
              Trang chủ
            </Link>
          </div>
        </div>
      </header>
      <main
        id="noi-dung-xac-thuc"
        tabIndex={-1}
        className="auth-composition mx-auto w-full flex-1 px-4 sm:px-8"
      >
        <aside className="auth-art-panel">
          <AuthIllustration variant={illustration} />
          <p className="ui-wrap">
            {illustration === "security"
              ? "Giữ riêng mật khẩu, mã xác thực và mã khôi phục."
              : "Các chức năng hiển thị theo quyền của tài khoản được cấp."}
          </p>
        </aside>
        <div className="w-full min-w-0 max-w-[36rem] justify-self-center">
          <div className="auth-form-panel rounded-app-card border border-app-line bg-app-surface px-5 pt-6 pb-6 shadow-app-raised sm:px-8 sm:pt-8 sm:pb-8">
            <div className="auth-form-heading">
              <h1 className="ui-wrap text-balance text-(length:--app-heading) leading-tight font-bold tracking-tight text-app-ink">
                {title}
              </h1>
              <AuthIllustration variant={illustration} />
            </div>
            <p className="ui-wrap mt-3 max-w-prose text-sm leading-6 text-app-muted sm:text-base sm:leading-7">
              {description}
            </p>
            <div className="mt-6">{children}</div>
          </div>
        </div>
      </main>
      <footer className="academic-footer">
        <div className="footer-imprint mx-auto max-w-6xl px-4 sm:px-8">
          <span>Hệ thống khảo sát và phản hồi về môn học</span>
          <AcademicOrnament motif="torch-and-flask" />
        </div>
      </footer>
    </div>
  );
}
