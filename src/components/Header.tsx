import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getLocalizedPath } from "@/i18n/routes";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Container } from "@/components/ui/Container";

type Nav = {
  home: string;
  menu: string;
  gallery: string;
  contact: string;
  legal: string;
};

export function Header({ lang, nav }: { lang: Locale; nav: Nav }) {
  const t = headerNavText(lang);
  const links = [
    { href: getLocalizedPath(lang, "menu"), label: nav.menu },
    { href: `${getLocalizedPath(lang, "menu")}#menu-daily`, label: t.dailyMenu },
    { href: getLocalizedPath(lang, "vinos"), label: t.wines },
    { href: getLocalizedPath(lang, "contact"), label: t.location },
  ];

  return (
    <header role="banner" className="ui-topbar">
      <Container wide>
        <nav aria-label="Main navigation">
          <div className="ui-topbar__row">
            <Link href={getLocalizedPath(lang, "home")} className="ui-brand">
              <img src="/brand/Logo-Gemini.svg" alt="" aria-hidden="true" className="ui-brand__logo" />
              <span>
                <span className="ui-brand__name">Bar León</span>
                <span className="ui-brand__sub">Granada · 1959</span>
              </span>
            </Link>

            <div className="flex items-center gap-2 md:gap-3">
              <ul className="ui-mainnav" role="list">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
              <LanguageSwitcher currentLang={lang} />
            </div>
          </div>

          <ul className="ui-mobile-nav m-0 list-none px-0" role="list">
            {links.map((link) => (
              <li key={`${link.href}-mobile`}>
                <Link href={link.href} className="ui-pill ui-tap px-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

function headerNavText(lang: Locale) {
  if (lang === "en") {
    return { dailyMenu: "Daily menu", wines: "Wines", location: "Location" };
  }
  if (lang === "fr") {
    return { dailyMenu: "Menu du jour", wines: "Vins", location: "Adresse" };
  }
  return { dailyMenu: "Menú del día", wines: "Vinos", location: "Ubicación" };
}
