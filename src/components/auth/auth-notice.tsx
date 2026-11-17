import { CircleAlert, CircleCheck, Info } from "lucide-react";
import type { HTMLAttributes, Ref } from "react";

const tones = {
  danger: {
    Icon: CircleAlert,
    style: "border-app-danger/35 bg-app-danger-soft text-app-danger",
    role: "alert",
  },
  success: {
    Icon: CircleCheck,
    style: "border-app-success/35 bg-app-success-soft text-app-success",
    role: "status",
  },
  info: {
    Icon: Info,
    style: "border-app-info/35 bg-app-info-soft text-app-info",
    role: "status",
  },
} as const;

export function AuthNotice({
  tone = "danger",
  children,
  ref,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  tone?: keyof typeof tones;
  ref?: Ref<HTMLDivElement>;
}) {
  const { Icon, style, role } = tones[tone];
  return (
    <div
      {...props}
      ref={ref}
      role={role}
      className={`ui-focus flex items-start gap-2.5 rounded-app-control border px-3.5 py-3 text-sm leading-6 ${style} ${className}`}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <div className="ui-wrap min-w-0 flex-1">{children}</div>
    </div>
  );
}
