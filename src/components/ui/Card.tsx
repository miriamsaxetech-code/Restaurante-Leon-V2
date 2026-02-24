import type { ReactNode } from "react";

type CardTone = "panel" | "surface" | "warm";

export function Card({
  children,
  className = "",
  tone = "surface",
}: Readonly<{
  children: ReactNode;
  className?: string;
  tone?: CardTone;
}>) {
  const toneClass =
    tone === "panel" ? "ui-card--panel" : tone === "warm" ? "ui-card" : "ui-card--surface";

  return <div className={`${toneClass}${className ? ` ${className}` : ""}`}>{children}</div>;
}

