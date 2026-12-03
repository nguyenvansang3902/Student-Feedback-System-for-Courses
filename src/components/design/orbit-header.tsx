import type { ReactNode } from "react";

import { SkyMotionControl } from "./theme-toggle";

export function OrbitHeader({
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
    <header className="orbit-hero">
      <div className="orbit-art" aria-hidden="true">
        <i className="orbit-stones" />
        <i className="sky-meteor" />
      </div>
      <div className="orbit-copy">
        {label && <p className="orbit-label">{label}</p>}
        <h1>{title}</h1>
        <p className="orbit-description">{description}</p>
        {actions && <div className="orbit-actions">{actions}</div>}
      </div>
      <SkyMotionControl />
    </header>
  );
}
