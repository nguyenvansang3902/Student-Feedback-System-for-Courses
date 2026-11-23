import { useId, type ReactNode } from "react";

export function SettingsCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section
      aria-labelledby={id}
      className="min-w-0 rounded-app-card border border-app-line bg-app-surface p-4 sm:p-5"
    >
      <h2 id={id} className="text-lg font-bold text-app-ink">
        {title}
      </h2>
      <p className="mt-1 text-sm leading-6 text-app-muted">{description}</p>
      <div className="mt-4 min-w-0">{children}</div>
    </section>
  );
}
