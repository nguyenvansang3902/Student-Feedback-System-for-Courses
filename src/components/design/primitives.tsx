import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  Inbox,
  Info,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";
import type { Role } from "@/generated/prisma/enums";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { roleLabels } from "../auth/destination";

const focus = "ui-focus ui-interactive";
const cardSurface =
  "rounded-app-card border border-app-line bg-app-surface shadow-app-card";
const roleTones: Readonly<Record<string, string>> = {
  SINH_VIEN: "learner",
  GIANG_VIEN: "academic",
  TRUONG_BO_MON: "academic",
  TRUONG_KHOA: "academic",
  CAN_BO_DBCL: "quality",
  LANH_DAO: "quality",
  PHONG_DAO_TAO: "office",
  PHONG_KHAO_THI: "office",
  THANH_TRA: "oversight",
  ADMIN: "oversight",
};

export function roleTone(role?: string) {
  return role ? (roleTones[role] ?? "learner") : "learner";
}

const buttonVariants = {
  primary:
    "border-app-primary bg-app-primary text-white hover:border-app-primary-dark hover:bg-app-primary-dark",
  secondary:
    "border-app-control bg-app-surface text-app-ink hover:bg-app-subtle",
  ghost: "border-transparent text-app-primary hover:bg-app-primary-50",
  danger: "border-app-danger bg-app-danger text-white hover:brightness-90",
};
const buttonSizes = {
  sm: "min-h-9 px-3 py-1.5 text-sm",
  md: "min-h-11 px-4 py-2 text-sm",
  lg: "min-h-12 px-5 py-2.5 text-base",
};
type ButtonOptions = {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
};

export function buttonClass({
  variant = "primary",
  size = "md",
}: ButtonOptions = {}) {
  return `inline-flex items-center justify-center gap-2 rounded-app-control border text-center font-semibold disabled:cursor-not-allowed disabled:opacity-55 ${focus} ${buttonVariants[variant]} ${buttonSizes[size]}`;
}

export function Button({
  variant,
  size,
  pending = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonOptions & {
    pending?: boolean;
  }) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={`${buttonClass({ variant, size })} ${className}`}
    >
      {pending && (
        <LoaderCircle
          aria-hidden="true"
          className="size-4 shrink-0 motion-safe:animate-spin"
        />
      )}
      {children}
    </button>
  );
}

export function Card({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`${cardSurface} ${className}`} />;
}

export function RoleBadge({
  role,
  children,
}: {
  role: string;
  children?: ReactNode;
}) {
  return (
    <span
      data-role-tone={roleTone(role)}
      className="ui-wrap inline-flex max-w-full items-center rounded-full bg-app-role-soft px-2.5 py-1 text-xs font-semibold leading-5 text-app-role"
    >
      {children ?? roleLabels[role] ?? role}
    </span>
  );
}

const statusClasses = {
  neutral: "bg-app-subtle text-app-muted",
  success: "bg-app-success-soft text-app-success",
  warning: "bg-app-amber-soft text-app-amber",
  danger: "bg-app-danger-soft text-app-danger",
  info: "bg-app-info-soft text-app-info",
};

type StatusTone = keyof typeof statusClasses;

export function StatusBadge({
  tone = "neutral",
  children,
}: {
  tone?: StatusTone;
  children: ReactNode;
}) {
  return (
    <span
      className={`ui-wrap inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-xs font-semibold leading-5 ${statusClasses[tone]}`}
    >
      {children}
    </span>
  );
}

const roleInitials: Record<Role, string> = {
  ADMIN: "QTV",
  CAN_BO_DBCL: "CDC",
  SINH_VIEN: "SV",
  GIANG_VIEN: "GV",
  TRUONG_BO_MON: "TBM",
  TRUONG_KHOA: "TK",
  LANH_DAO: "LĐ",
  PHONG_DAO_TAO: "PĐT",
  PHONG_KHAO_THI: "PKT",
  THANH_TRA: "PTT",
};

export function RoleAvatar({ role }: { role?: Role }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-full bg-app-primary-100 text-sm font-semibold text-app-primary-dark"
    >
      {role ? roleInitials[role] : "TK"}
    </span>
  );
}

export function Avatar({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const words = name.normalize("NFC").trim().split(/\s+/).filter(Boolean);
  const secondInitialIndex = /^quản trị /iu.test(words.join(" "))
    ? 2
    : words.length - 1;
  const initials = (
    words.length > 1 ? [words[0], words[secondInitialIndex]] : words
  )
    .map((word) => Array.from(word)[0])
    .join("")
    .toLocaleUpperCase("vi-VN");
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-full bg-app-primary-100 text-sm font-semibold text-app-primary-dark ${className}`}
    >
      {initials || "KS"}
    </span>
  );
}

export function PageHeader({
  title,
  description,
  eyebrow,
  role,
  actions,
  illustration,
  className = "",
}: {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  role?: string;
  actions?: ReactNode;
  illustration?: ReactNode;
  className?: string;
}) {
  return (
    <header
      data-role-tone={role ? roleTone(role) : undefined}
      className={`${cardSurface} ui-dot-grid border-t-4 border-t-app-role-line px-4 py-5 sm:px-6 sm:py-6 ${className}`}
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-4 sm:flex-nowrap sm:gap-6">
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <div className="mb-2 text-xs font-semibold text-app-role">
              {eyebrow}
            </div>
          )}
          <h1 className="ui-wrap text-balance text-(length:--app-heading) leading-tight font-bold tracking-tight text-app-ink">
            {title}
          </h1>
          {description && (
            <div className="ui-wrap mt-2 text-pretty text-sm leading-6 text-app-muted">
              {description}
            </div>
          )}
        </div>
        {illustration && (
          <div className="hidden shrink-0 sm:block">{illustration}</div>
        )}
      </div>
      {actions && <div className="mt-4 flex flex-wrap gap-3">{actions}</div>}
    </header>
  );
}

export function RoleIllustration({ role }: { role?: string }) {
  return (
    <svg
      aria-hidden="true"
      data-role-tone={roleTone(role)}
      viewBox="0 0 152 90"
      className="h-20 w-32 text-app-role"
      focusable="false"
    >
      <rect
        x="18"
        y="14"
        width="81"
        height="62"
        rx="14"
        className="fill-app-role-soft stroke-app-role-line"
        strokeWidth="2"
      />
      <path
        d="M34 32h44M34 43h36M34 54h25"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
        opacity="0.55"
      />
      <path
        d="M84 39h44a9 9 0 0 1 9 9v18a9 9 0 0 1-9 9H97l-13 9V39Z"
        className="fill-app-primary-dark"
      />
      <path
        d="M97 56h27M97 63h17"
        fill="none"
        className="stroke-app-primary-100"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="113" cy="22" r="5" className="fill-app-amber-400" />
      <circle cx="134" cy="31" r="3" className="fill-app-amber-400" />
    </svg>
  );
}

export function ActionCard({
  href,
  title,
  description,
  icon,
  count,
  detail,
  className = "",
}: {
  href: string;
  title: string;
  description: ReactNode;
  icon: ReactNode;
  count?: number;
  detail?: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${cardSurface} ${focus} group flex h-full min-w-0 flex-col gap-3 p-4 hover:border-app-control hover:shadow-app-raised sm:p-5 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-app-control bg-app-primary-50 text-app-primary [&>svg]:size-5"
        >
          {icon}
        </span>
        <ArrowRight
          aria-hidden="true"
          className="mt-2 size-4 shrink-0 text-app-primary"
        />
      </div>
      <div className="min-w-0">
        <span className="ui-wrap block font-semibold text-app-ink">
          {title}
        </span>
        <span className="ui-wrap mt-1 block text-sm leading-6 text-app-muted">
          {description}
        </span>
      </div>
      {(count !== undefined || detail) && (
        <span className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-app-line pt-3">
          {count !== undefined && (
            <span className="text-2xl leading-none font-bold text-app-primary tabular-nums">
              {new Intl.NumberFormat("vi-VN").format(count)}
            </span>
          )}
          {detail && (
            <span className="ui-wrap text-sm font-medium text-app-muted">
              {detail}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}

export function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <Card className="min-w-0 p-4">
      <dl>
        <dt className="ui-wrap text-sm font-medium text-app-muted">{label}</dt>
        <dd className="ui-wrap mt-1 text-3xl leading-tight font-bold text-app-ink tabular-nums">
          {value}
        </dd>
      </dl>
      {detail && (
        <p className="ui-wrap mt-1 text-sm text-app-muted">{detail}</p>
      )}
    </Card>
  );
}

const alertIcons = {
  neutral: Info,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
};

export function Alert({
  tone = "info",
  title,
  children,
}: {
  tone?: StatusTone;
  title?: string;
  children: ReactNode;
}) {
  const Icon = alertIcons[tone];
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={`ui-wrap flex items-start gap-3 rounded-app-control p-4 text-sm leading-6 ${statusClasses[tone]}`}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        {children}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <Card className="px-4 py-8 text-center sm:px-6">
      <span
        aria-hidden="true"
        className="mx-auto grid size-12 place-items-center rounded-app-card bg-app-primary-50 text-app-primary"
      >
        <Inbox className="size-6" />
      </span>
      <p className="ui-wrap mt-4 font-semibold text-app-ink">{title}</p>
      <div className="ui-wrap mt-1 text-sm text-app-muted">{children}</div>
      {action && <div className="mt-4">{action}</div>}
    </Card>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-app-control bg-app-subtle ${className}`}
    />
  );
}
