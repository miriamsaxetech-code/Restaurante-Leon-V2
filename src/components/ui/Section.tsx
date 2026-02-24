import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function Section({
  children,
  wide = false,
  className = "",
  containerClassName = "",
  tight = false,
  flushTop = false,
}: Readonly<{
  children: ReactNode;
  wide?: boolean;
  className?: string;
  containerClassName?: string;
  tight?: boolean;
  flushTop?: boolean;
}>) {
  const sectionClasses = [
    "ui-section",
    tight ? "ui-section--tight" : "",
    flushTop ? "ui-section--flush-top" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={sectionClasses}>
      <Container wide={wide} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}

