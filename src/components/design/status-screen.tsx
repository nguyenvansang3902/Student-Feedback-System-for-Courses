import { ArrowRight, House, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Brand } from "./brand";
import { buttonClass } from "./primitives";
import { StatusIllustration } from "./status-illustration";

const messages = {
  403: {
    kind: "forbidden",
    title: "Không đủ quyền truy cập",
    description:
      "Tài khoản hiện tại chưa được cấp quyền mở trang này. Liên hệ đơn vị quản lý nếu cần quyền truy cập.",
    href: "/tai-khoan",
    action: "Về tổng quan tài khoản",
  },
  404: {
    kind: "missing",
    title: "Không tìm thấy trang",
    description:
      "Liên kết có thể đã thay đổi. Mở trang chủ để tìm lại chức năng cần dùng.",
    href: "/",
    action: "Về trang chủ",
  },
  500: {
    kind: "error",
    title: "Chưa tải được trang",
    description:
      "Trang gặp sự cố khi tải. Thử lại hoặc về trang chủ để tiếp tục.",
    href: "/",
    action: "Về trang chủ",
  },
} as const;

export function StatusScreen({
  code,
  retry,
}: {
  code: keyof typeof messages;
  retry?: () => void;
}) {
  const message = messages[code];

  return (
    <div className="mx-auto flex min-h-[min(100svh,46rem)] max-w-6xl flex-col px-4 py-5 sm:px-8">
      <div className="w-fit">
        <Brand />
      </div>
      <section className="my-auto grid gap-6 py-9 sm:grid-cols-[1fr_0.7fr] sm:items-center sm:gap-8 sm:py-14 lg:px-10">
        <div>
          <p className="text-sm font-semibold text-app-amber">{code}</p>
          <h1 className="mt-2 text-3xl leading-tight font-bold text-app-ink sm:text-5xl">
            {message.title}
          </h1>
          <p className="mt-4 max-w-lg leading-7 text-app-muted">
            {message.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {retry && (
              <button type="button" className={buttonClass({})} onClick={retry}>
                <RotateCcw aria-hidden="true" className="size-4" />
                Thử lại
              </button>
            )}
            <Link
              href={message.href}
              className={buttonClass({
                variant: retry ? "secondary" : "primary",
              })}
            >
              {message.action}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            {code === 403 && (
              <Link href="/" className={buttonClass({ variant: "secondary" })}>
                <House aria-hidden="true" className="size-4" />
                Về trang chủ
              </Link>
            )}
          </div>
        </div>
        <StatusIllustration
          kind={message.kind}
          className="order-first mx-auto w-28 sm:order-last sm:w-full sm:max-w-[18rem]"
        />
      </section>
    </div>
  );
}
