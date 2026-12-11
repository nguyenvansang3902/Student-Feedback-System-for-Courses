import type { ReactNode } from "react";
import { EditorialFilm } from "./editorial-film";

export function EditorialHeader({
  title,
  description,
  label,
  actions,
}: {
  title: string;
  description?: ReactNode;
  label?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="editorial-hero">
      <div className="editorial-copy">
        {label && <p className="editorial-label">{label}</p>}
        <h1>{title}</h1>
        {description && <p className="editorial-description">{description}</p>}
        {actions && <div className="editorial-actions">{actions}</div>}
      </div>
      <EditorialFilm className="heading-film" />
    </header>
  );
}
