import React from "react";

export function EditorialPage({
  children,
  className = "",
  containerClassName = "",
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <div className={`ed-page ${className}`.trim()}>
      <div className={`ed-container ${containerClassName}`.trim()}>{children}</div>
    </div>
  );
}
