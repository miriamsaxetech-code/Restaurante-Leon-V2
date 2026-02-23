import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getLocalizedPath } from "@/i18n/routes";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

type Nav = {
  home: string;
  menu: string;
  gallery: string;
  contact: string;
  legal: string;
};

export function Header({ lang, nav }: { lang: Locale; nav: Nav }) {
  const links = [
    { href: getLocalizedPath(lang, "home"), label: nav.home },
    { href: getLocalizedPath(lang, "menu"), label: nav.menu },
    { href: getLocalizedPath(lang, "gallery"), label: nav.gallery },
    { href: getLocalizedPath(lang, "contact"), label: nav.contact },
    { href: getLocalizedPath(lang, "legal"), label: nav.legal },
  ];

  return (
    <header
      role="banner"
      style={{
        borderBottom: "1px solid var(--color-border)",
        background: "var(--color-paper)",
      }}
    >
      <nav className="ui-container" aria-label="Main navigation">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: "var(--tap-target)",
            gap: "1rem",
            overflowX: "auto",
          }}
        >
          <Link
            href={getLocalizedPath(lang, "home")}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-lg)",
              fontWeight: 700,
              color: "var(--color-ink)",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Bar León
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <ul
              style={{
                display: "flex",
                gap: "0.25rem",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="ui-tap"
                    style={{
                      padding: "0 0.75rem",
                      fontSize: "var(--text-sm)",
                      color: "var(--color-ink-muted)",
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <LanguageSwitcher currentLang={lang} />
          </div>
        </div>
      </nav>
    </header>
  );
}
