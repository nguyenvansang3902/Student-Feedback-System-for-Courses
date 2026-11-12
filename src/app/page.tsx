import {
  ArrowDown,
  ArrowRight,
  ClipboardList,
  MessageSquare,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { Brand, focusRing } from "@/components/auth/auth-shell";

const features = [
  {
    title: "Khảo sát môn học",
    description:
      "Quản lý mẫu phiếu, đợt khảo sát hoặc hoàn thành khảo sát theo vai trò được cấp.",
    icon: ClipboardList,
    href: "/tai-khoan",
  },
  {
    title: "Phản hồi môn học",
    description: "Gửi, tiếp nhận và theo dõi việc xử lý phản hồi.",
    icon: MessageSquare,
    href: "/phan-hoi",
  },
  {
    title: "Tài khoản",
    description: "Xem thông tin, đổi mật khẩu và thiết lập xác thực hai bước.",
    icon: UserRound,
    href: "/tai-khoan",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-app-canvas">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200/80 py-6">
          <Brand />
          <Link
            href="/dang-nhap"
            className={`rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-900 ${focusRing}`}
          >
            Đăng nhập{" "}
            <ArrowRight className="ml-1 inline size-4" aria-hidden="true" />
          </Link>
        </header>
        <section className="grid gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14 lg:py-24">
          <div>
            <h1 className="max-w-xl text-4xl leading-[1.15] font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Khảo sát và phản hồi về môn học
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Đăng nhập để truy cập các chức năng theo vai trò được cấp.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/dang-nhap"
                className={`rounded-xl bg-teal-800 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-900 ${focusRing}`}
              >
                Đăng nhập tài khoản{" "}
                <ArrowRight className="ml-3 inline size-4" aria-hidden="true" />
              </Link>
              <a
                href="#tim-hieu"
                className={`rounded-lg px-2 py-3 text-sm font-semibold text-slate-700 hover:text-teal-800 ${focusRing}`}
              >
                Tìm hiểu hệ thống{" "}
                <ArrowDown className="inline size-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-6 text-sm leading-6 text-app-muted">
              Lần đầu sử dụng?{" "}
              <Link
                href="/kich-hoat"
                className={`rounded font-semibold text-teal-800 underline underline-offset-4 ${focusRing}`}
              >
                Kích hoạt tài khoản
              </Link>
            </p>
          </div>
          <div className="relative rounded-[2rem] bg-teal-900 p-7 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 h-40 w-40 rounded-bl-[8rem] rounded-tr-[2rem] bg-teal-800/60"
            />
            <div className="relative">
              <h2 className="text-2xl font-semibold">Sử dụng hệ thống</h2>
              <ol className="mt-6 list-decimal space-y-4 pl-5 text-sm leading-7 text-teal-50">
                <li>Đăng nhập bằng tài khoản được cấp.</li>
                <li>Hoàn tất xác thực hai bước nếu tài khoản yêu cầu.</li>
                <li>Chọn chức năng được cấp trong menu tài khoản.</li>
              </ol>
            </div>
          </div>
        </section>
        <section
          id="tim-hieu"
          aria-labelledby="features-title"
          className="border-t border-slate-200 py-12 sm:py-16"
        >
          <h2
            id="features-title"
            className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            Chức năng hệ thống
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, ...feature }) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-xl bg-teal-50 text-2xl text-teal-800"
                  >
                    <Icon className="size-5" />
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
                {feature.href ? (
                  <Link
                    href={feature.href}
                    className={`mt-5 inline-flex rounded text-sm font-semibold text-teal-800 hover:underline ${focusRing}`}
                  >
                    Truy cập{" "}
                    <ArrowRight
                      className="ml-2 size-4 self-center"
                      aria-hidden="true"
                    />
                  </Link>
                ) : (
                  <p className="mt-5 w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    Chưa mở
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
        <footer className="flex flex-wrap justify-between gap-3 border-t border-slate-200 py-7 text-xs leading-6 text-app-muted">
          <p>Hệ thống khảo sát và phản hồi về môn học</p>
        </footer>
      </div>
    </main>
  );
}
