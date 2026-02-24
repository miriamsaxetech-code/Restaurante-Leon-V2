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
  const links = [
    { href: getLocalizedPath(lang, "home"), label: nav.home },
    { href: getLocalizedPath(lang, "menu"), label: nav.menu },
    { href: getLocalizedPath(lang, "gallery"), label: nav.gallery },
    { href: getLocalizedPath(lang, "contact"), label: nav.contact },
    { href: getLocalizedPath(lang, "legal"), label: nav.legal },
  ];

  return (
    <header role="banner" className="ui-topbar">
      <Container wide>
        <nav aria-label="Main navigation">
          <div className="ui-topbar__row">
            <Link href={getLocalizedPath(lang, "home")} className="ui-brand">
              <span className="material-symbols-outlined text-primary text-[1.55rem]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                pets
              </span>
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
