import {
  ArrowRight,
  ClipboardList,
  KeyRound,
  LockKeyhole,
  MessageSquare,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Brand } from "@/components/design/brand";
import { buttonClass } from "@/components/design/primitives";
import { PublicHero } from "@/components/design/public-hero";
import { ThemeToggle } from "@/components/design/theme-toggle";

const title = "Khảo sát và phản hồi về môn học";
const description =
  "Sinh viên làm phiếu khảo sát, gửi phản hồi về môn học và theo dõi quá trình xử lý.";

export const metadata: Metadata = {
  title: { absolute: "Trang chủ | Khảo sát & phản hồi" },
  description,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    title,
    description,
    images: [
      {
        url: "/anh-chia-se/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
};

const features = [
  {
    title: "Khảo sát môn học",
    description:
      "Sinh viên làm phiếu theo lớp học phần. Cán bộ phụ trách quản lý mẫu phiếu và đợt khảo sát.",
    icon: ClipboardList,
    tone: "bg-app-primary-100 text-app-primary",
    href: "/tai-khoan",
    action: "Xem chức năng theo vai trò",
  },
  {
    title: "Phản hồi môn học",
    description:
      "Sinh viên gửi ý kiến về môn học và theo dõi trạng thái xử lý trong hệ thống.",
    icon: MessageSquare,
    tone: "bg-app-amber-soft text-app-amber",
    href: "/phan-hoi",
    action: "Mở khu vực phản hồi",
  },
  {
    title: "Tài khoản và bảo mật",
    description:
      "Xem thông tin tài khoản, đổi mật khẩu và thiết lập xác thực hai bước.",
    icon: KeyRound,
    tone: "bg-app-primary-100 text-app-primary",
    href: "/tai-khoan",
    action: "Xem tài khoản",
  },
];

const steps = [
  {
    title: "Đăng nhập",
    description:
      "Dùng tài khoản được cấp. Kích hoạt tài khoản khi dùng lần đầu.",
  },
  {
    title: "Chọn công việc",
    description:
      "Mở phiếu khảo sát, gửi phản hồi hoặc chọn công việc theo vai trò.",
  },
  {
    title: "Xem kết quả",
    description:
      "Theo dõi phản hồi đã gửi hoặc xem kết quả khảo sát theo phạm vi được cấp.",
  },
];

const privacy = [
  {
    title: "Phiếu khảo sát ẩn danh",
    description:
      "Nội dung phiếu khảo sát được lưu tách khỏi tài khoản sinh viên.",
    icon: LockKeyhole,
  },
  {
    title: "Kết quả cần đủ số phiếu",
    description:
      "Kết quả của lớp chỉ được công bố khi đạt số phiếu và tỷ lệ tham gia tối thiểu.",
    icon: UsersRound,
  },
  {
    title: "Xác thực hai bước",
    description: "Tài khoản quản trị phải xác thực hai bước khi đăng nhập.",
    icon: ShieldCheck,
  },
];

const menuItems = [
  { href: "#tim-hieu", label: "Chức năng" },
  { href: "#cach-hoat-dong", label: "Cách hoạt động" },
  { href: "#quyen-rieng-tu", label: "Quyền riêng tư" },
];

const pageWidth = "mx-auto w-full max-w-6xl px-4 sm:px-8";
const sectionTitle =
  "text-2xl font-bold leading-tight tracking-tight text-app-ink sm:text-3xl";
const inlineLink =
  "ui-focus ui-interactive inline-flex min-h-11 items-center rounded-app-control text-sm font-semibold text-app-primary hover:underline hover:underline-offset-4";

export default function HomePage() {
  return (
    <>
      <a
        href="#noi-dung"
        className="ui-focus sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-app-control focus:bg-app-surface focus:px-4 focus:py-3"
      >
        Bỏ qua tới nội dung
      </a>
      <header className="border-b border-app-line bg-app-surface">
        <div
          className={`${pageWidth} flex min-h-[4.5rem] items-center justify-between gap-3 py-3`}
        >
          <Brand />
          <nav
            aria-label="Giới thiệu hệ thống"
            className="hidden items-center gap-5 lg:flex"
          >
            {menuItems.map(({ href, label }) => (
              <a key={href} href={href} className={inlineLink}>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link
              href="/dang-nhap"
              className={buttonClass({ variant: "secondary" })}
            >
              Đăng nhập
            </Link>
          </div>
        </div>
      </header>
      <main id="noi-dung" tabIndex={-1} className="ui-focus">
        <section
          aria-labelledby="tieu-de"
          className={`${pageWidth} grid gap-8 py-9 md:grid-cols-[1.03fr_0.97fr] md:items-center md:gap-10 md:py-16 lg:gap-14`}
        >
          <div className="min-w-0">
            <h1
              id="tieu-de"
              className="max-w-[14ch] text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.12] font-bold tracking-tight text-app-ink"
            >
              {title}
            </h1>
            <p className="mt-5 max-w-[34rem] text-base leading-7 text-app-text sm:text-lg sm:leading-8">
              {description}
            </p>
            <div className="mt-6 grid gap-3 min-[420px]:flex min-[420px]:flex-wrap min-[420px]:items-center sm:mt-8">
              <Link href="/dang-nhap" className={buttonClass({ size: "lg" })}>
                Đăng nhập
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
              <Link
                href="/kich-hoat"
                className={buttonClass({ variant: "secondary", size: "lg" })}
              >
                Kích hoạt tài khoản
              </Link>
            </div>
          </div>
          <PublicHero />
        </section>

        <section
          id="tim-hieu"
          aria-labelledby="tieu-de-chuc-nang"
          className="scroll-mt-4 border-y border-app-line bg-app-surface"
        >
          <div className={`${pageWidth} py-10 sm:py-14`}>
            <h2 id="tieu-de-chuc-nang" className={sectionTitle}>
              Chức năng
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3 lg:gap-5">
              {features.map(({ icon: Icon, ...feature }) => (
                <article
                  key={feature.title}
                  className="flex min-w-0 flex-col rounded-app-card border border-app-line bg-app-surface p-5 shadow-app-card sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className={`grid size-11 place-items-center rounded-app-control ${feature.tone}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-app-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-app-muted">
                    {feature.description}
                  </p>
                  <Link
                    href={feature.href}
                    className={`${inlineLink} mt-2 w-fit gap-2`}
                  >
                    {feature.action}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="cach-hoat-dong"
          aria-labelledby="tieu-de-cac-buoc"
          className={`${pageWidth} scroll-mt-4 py-10 sm:py-14`}
        >
          <h2 id="tieu-de-cac-buoc" className={sectionTitle}>
            Cách hoạt động
          </h2>
          <ol role="list" className="mt-7 grid list-none gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative grid grid-cols-[auto_1fr] items-start gap-4 before:absolute before:top-5 before:left-5 before:h-[calc(100%_+_1.5rem)] before:w-px before:bg-app-primary-300 last:before:hidden md:block md:before:h-px md:before:w-[calc(100%_+_1.5rem)]"
              >
                <span
                  aria-hidden="true"
                  className="relative grid size-10 place-items-center rounded-full border border-app-primary-300 bg-app-primary-100 text-sm font-bold text-app-primary"
                >
                  {index + 1}
                </span>
                <div className="md:mt-4 md:max-w-[19rem]">
                  <h3 className="font-bold text-app-ink">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-app-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="quyen-rieng-tu"
          aria-labelledby="tieu-de-rieng-tu"
          className="scroll-mt-4 border-y border-app-primary-100 bg-app-primary-50"
        >
          <div
            className={`${pageWidth} grid gap-6 py-10 sm:py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-10`}
          >
            <h2 id="tieu-de-rieng-tu" className={sectionTitle}>
              Quyền riêng tư và bảo mật
            </h2>
            <div className="grid gap-4">
              {privacy.map(({ icon: Icon, ...item }) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-app-card border border-app-primary-100 bg-app-surface p-4"
                >
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-app-primary"
                  />
                  <div className="min-w-0">
                    <h3 className="font-semibold text-app-ink">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-app-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="tieu-de-truy-cap"
          className={`${pageWidth} py-10 sm:py-14`}
        >
          <div className="grid gap-5 rounded-app-card bg-app-primary-950 p-5 text-app-surface [--color-app-focus:var(--color-app-amber-400)] sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2
                id="tieu-de-truy-cap"
                className="text-xl font-bold sm:text-2xl"
              >
                Truy cập bằng tài khoản được cấp
              </h2>
              <p className="mt-2 text-sm leading-6 text-app-primary-100">
                Cần lấy lại mật khẩu?{" "}
                <Link
                  href="/quen-mat-khau"
                  className="ui-focus inline-flex min-h-8 items-center rounded-sm font-semibold text-app-surface underline underline-offset-4"
                >
                  Đặt lại mật khẩu
                </Link>
              </p>
            </div>
            <Link
              href="/dang-nhap"
              className={buttonClass({ variant: "secondary", size: "lg" })}
            >
              Đăng nhập
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-app-line bg-app-surface">
        <div
          className={`${pageWidth} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4`}
        >
          <p className="text-sm font-semibold text-app-text">
            Khảo sát &amp; phản hồi
          </p>
          <nav
            aria-label="Điều hướng chân trang"
            className="flex flex-wrap gap-x-5"
          >
            {menuItems.map(({ href, label }) => (
              <a key={href} href={href} className={inlineLink}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
