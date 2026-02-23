import Link from "next/link";
import type { Locale } from "@/i18n/config";

type Nav = {
  home: string;
  menu: string;
  historia: string;
  contacto: string;
  vinos: string;
  legal: string;
};

export function Header({ lang, nav }: { lang: Locale; nav: Nav }) {
  const links = [
    { href: `/${lang}`, label: nav.home },
    { href: `/${lang}/menu`, label: nav.menu },
    { href: `/${lang}/historia`, label: nav.historia },
    { href: `/${lang}/vinos`, label: nav.vinos },
    { href: `/${lang}/contacto`, label: nav.contacto },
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
            href={`/${lang}`}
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
        </div>
      </nav>
    </header>
  );
}
