import type { ReactNode } from "react";

export function EditorialHeader({
  title,
  description,
  label,
  actions,
}: {
  title: string;
  description: ReactNode;
  label?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="editorial-hero">
      <div className="editorial-copy">
        {label && <p className="editorial-label">{label}</p>}
        <h1>{title}</h1>
        <p className="editorial-description">{description}</p>
        {actions && <div className="editorial-actions">{actions}</div>}
      </div>
      <div className="editorial-art" aria-hidden="true" />
    </header>
  );
}
