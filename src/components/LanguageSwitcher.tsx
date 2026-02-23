"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { localizePathname } from "@/i18n/routes";

const labels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  fr: "FR",
};

export function LanguageSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname() || `/${currentLang}`;

  return (
    <div aria-label="Language switcher" style={{ display: "flex", gap: "0.25rem" }}>
      {locales.map((locale) => {
        const active = locale === currentLang;
        return (
          <Link
            key={locale}
            href={localizePathname(pathname, locale)}
            hrefLang={locale}
            aria-current={active ? "page" : undefined}
            className="ui-tap"
            style={{
              minWidth: "2.5rem",
              justifyContent: "center",
              border: `1px solid ${active ? "var(--color-burgundy)" : "var(--color-border)"}`,
              color: active ? "var(--color-burgundy)" : "var(--color-ink-muted)",
              textDecoration: "none",
              fontSize: "var(--text-xs)",
              fontWeight: 600,
            }}
          >
            {labels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
