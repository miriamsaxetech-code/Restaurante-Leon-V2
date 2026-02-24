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

type HomeDict = Record<string, string>;

export function Header({ lang, nav, homeDict }: { lang: Locale; nav: Nav; homeDict?: HomeDict }) {
  const t = getNavLabels(lang, homeDict);
  const anchors = getMenuSectionAnchors(lang);

  const links = [
    { href: `/${lang}#historia`, label: t.history },
    { href: `/${lang}#menu-del-dia`, label: t.dailyMenu },
    { href: getLocalizedPath(lang, "menu"), label: t.carta },
    { href: getLocalizedPath(lang, "vinos"), label: t.vinos },
    { href: `${getLocalizedPath(lang, "menu")}#section-${anchors.beers}`, label: t.beers },
    { href: `${getLocalizedPath(lang, "menu")}#section-${anchors.desserts}`, label: t.desserts },
  ];

  return (
    <header role="banner" className="bg-white/95 border-b border-[var(--color-border)] sticky top-0 z-50">
      <Container wide>
        <nav aria-label="Main navigation" className="relative flex flex-col items-center pt-3 pb-1 md:pt-3 md:pb-3 gap-2 md:gap-3">

          {/* Top Right: Lang Switcher */}
          <div className="absolute right-2 top-1.5 md:right-0 md:top-3 scale-75 md:scale-100 origin-top-right z-10">
            <LanguageSwitcher currentLang={lang} />
          </div>

          {/* Centered Logo */}
          <Link href={getLocalizedPath(lang, "home")} className="flex flex-col items-center text-center gap-0 group no-underline w-full max-w-[200px] md:max-w-none">
            <div className="relative h-9 md:h-14 w-auto flex items-center justify-center">
              <span aria-hidden="true" className="ui-logo-mark h-full w-7 md:w-10" />
            </div>
            <span className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[var(--color-ink)] leading-snug group-hover:text-[var(--color-burgundy)] transition-colors">Bar León</span>
            <span className="text-[0.6rem] md:text-[0.65rem] tracking-[0.12em] text-[var(--color-ink-subtle)] uppercase mt-0.5 md:mt-1">Granada · 1959</span>
          </Link>

          {/* 6-item textual navigation */}
          <ul className="flex flex-nowrap overflow-x-auto justify-start md:justify-center items-center gap-0 w-full md:w-auto mt-1 p-0 m-0 pb-2 md:pb-0 list-none no-scrollbar">
            {links.map((link, index) => (
              <li key={link.label} className="shrink-0">
                <Link
                  href={link.href}
                  className={`px-3 md:px-3.5 text-[0.8rem] md:text-[0.86rem] font-medium tracking-[0.005em] text-[var(--color-ink)] hover:text-[var(--color-burgundy)] transition-colors no-underline ${index > 0 ? "border-l border-[var(--color-border)]" : ""}`}
                >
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

function getNavLabels(lang: Locale, homeDict?: HomeDict) {
  if (homeDict) {
    return {
      dailyMenu: homeDict.navDailyMenu ?? fallback(lang).dailyMenu,
      carta: homeDict.navCarta ?? fallback(lang).carta,
      vinos: homeDict.navVinos ?? fallback(lang).vinos,
      history: homeDict.navHistory ?? fallback(lang).history,
      beers: homeDict.navBeers ?? fallback(lang).beers,
      desserts: homeDict.navDesserts ?? fallback(lang).desserts,
    };
  }
  return fallback(lang);
}

function fallback(lang: Locale) {
  if (lang === "en") return { dailyMenu: "Daily Menu", carta: "Menu", vinos: "Wines", history: "Our History", beers: "Beers", desserts: "Desserts" };
  if (lang === "fr") return { dailyMenu: "Menu du jour", carta: "Carte", vinos: "Vins", history: "Notre histoire", beers: "Bières", desserts: "Desserts" };
  return { dailyMenu: "Menú del día", carta: "Carta", vinos: "Vinos", history: "Nuestra historia", beers: "Cervezas", desserts: "Postres" };
}

function getMenuSectionAnchors(lang: Locale) {
  if (lang === "en") return { beers: "beers-and-drinks-beers", desserts: "desserts" };
  if (lang === "fr") return { beers: "bieres-et-boissons-bieres", desserts: "desserts" };
  return { beers: "cervezas-y-bebidas-cervezas", desserts: "postres" };
}
