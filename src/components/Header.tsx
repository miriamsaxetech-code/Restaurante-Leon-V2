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
  const dessertsAnchor = getDessertsAnchor(lang);

  const links = [
    { href: `/${lang}#historia`, label: t.history },
    { href: `/${lang}#menu-del-dia`, label: t.dailyMenu },
    { href: getLocalizedPath(lang, "menu"), label: t.carta },
    { href: getLocalizedPath(lang, "vinos"), label: t.vinos },
    { href: getLocalizedPath(lang, "cervezas"), label: t.beers },
    { href: `${getLocalizedPath(lang, "menu")}#section-${dessertsAnchor}`, label: t.desserts },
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
          <Link href={getLocalizedPath(lang, "home")} className="flex flex-col items-center text-center gap-0 group no-underline w-full max-w-[260px] md:max-w-none">
            <div className="relative h-[10rem] md:h-[15rem] w-auto flex items-center justify-center">
              <span aria-hidden="true" className="ui-logo-mark h-full w-auto aspect-[196/316]" />
            </div>
            <span className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[var(--color-ink)] leading-snug group-hover:text-[var(--color-burgundy)] transition-colors">Bar León</span>
            <span className="text-[0.7rem] md:text-[0.7rem] tracking-[0.06em] text-[var(--color-ink-subtle)] mt-0.5 md:mt-1">
              {homeDict?.headerSubtitle ?? headerSubtitleFallback(lang)}
            </span>
          </Link>

          {/* 6-item textual navigation */}
          <ul className="flex flex-nowrap overflow-x-auto justify-start md:justify-center items-center w-full md:w-auto mt-2 md:mt-3 p-0 m-0 pb-3 md:pb-4 list-none no-scrollbar">
            {links.map((link, index) => (
              <li key={link.label} className="shrink-0">
                <Link
                  href={link.href}
                  className={`px-4 md:px-6 py-2 text-[0.85rem] md:text-[0.95rem] font-medium tracking-[0.01em] text-[var(--color-ink)] hover:text-[var(--color-burgundy)] transition-colors no-underline ${index > 0 ? "border-l border-[var(--color-border)]/60" : ""}`}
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

function headerSubtitleFallback(lang: Locale) {
  if (lang === "en") return "Established in 1959";
  if (lang === "fr") return "Maison fondée en 1959";
  return "Casa fundada en 1959";
}

function getDessertsAnchor(lang: Locale) {
  if (lang === "es") return "postres";
  return "desserts";
}
