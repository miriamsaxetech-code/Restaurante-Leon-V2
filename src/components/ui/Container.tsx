import type { ReactNode } from "react";

export function Container({
  children,
  wide = false,
  className = "",
}: Readonly<{
  children: ReactNode;
  wide?: boolean;
  className?: string;
}>) {
  return (
    <div className={`ui-container${wide ? " ui-container--wide" : ""}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}

