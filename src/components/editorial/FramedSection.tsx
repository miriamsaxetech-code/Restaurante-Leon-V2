import React from "react";

export function FramedSection({
  children,
  className = "",
  tone = "light",
  ...rest
}: React.HTMLAttributes<HTMLElement> & {
  tone?: "light" | "hero";
}) {
  const toneClass = tone === "hero" ? "ed-frame--hero" : "";
  return (
    <section className={`ed-frame ${toneClass} ${className}`.trim()} {...rest}>
      {children}
    </section>
  );
}
