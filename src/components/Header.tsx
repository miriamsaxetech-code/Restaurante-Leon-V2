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
    { href: `${getLocalizedPath(lang, "menu")}#menu-daily`, label: t.dailyMenu },
    { href: getLocalizedPath(lang, "menu"), label: nav.menu },
    { href: getLocalizedPath(lang, "vinos"), label: t.wines },
    { href: `${getLocalizedPath(lang, "menu")}#bebidas`, label: t.beers },
  ];

  return (
    <header role="banner" className="bg-white/95 backdrop-blur-md border-b border-[var(--color-border)] sticky top-0 z-50">
      <Container wide>
        <nav aria-label="Main navigation" className="relative flex flex-col items-center pt-6 pb-2 md:pt-4 md:pb-4 gap-4 md:gap-4">

          {/* Top Right: Lang Switcher */}
          <div className="absolute right-2 top-3 md:right-0 md:top-4 scale-75 md:scale-100 origin-top-right z-10">
            <LanguageSwitcher currentLang={lang} />
          </div>

          {/* Centered Logo */}
          <Link href={getLocalizedPath(lang, "home")} className="flex flex-col items-center text-center gap-1 group no-underline w-full max-w-[200px] md:max-w-none mt-1 md:mt-0">
            <img src="/brand/lion-logo.png" alt="Logo León" className="max-h-[60px] md:max-h-16 w-auto object-contain mb-1 md:mb-2 opacity-90 drop-shadow-sm" />
            <span className="font-display font-bold text-[2rem] md:text-4xl tracking-widest text-[var(--color-ink)] leading-none group-hover:text-[var(--color-burgundy)] transition-colors uppercase">BAR LEÓN</span>
            <span className="text-[0.65rem] md:text-[0.6rem] tracking-[0.2em] text-[var(--color-ink-subtle)] uppercase mt-2 md:mt-1">Granada · 1959</span>
          </Link>

          {/* Unified Navigation Links */}
          <ul className="flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-8 w-full md:w-auto mt-4 md:mt-2 p-0 m-0 pb-4 md:pb-0 list-none">
            {links.map((link) => (
              <li key={link.href} className="w-full md:w-auto">
                <Link href={link.href} className="flex justify-center items-center w-full md:w-auto py-4 md:py-0 rounded-xl md:rounded-none border border-[var(--color-border)] md:border-transparent bg-[var(--color-paper-warm)] md:bg-transparent text-[0.85rem] md:text-[0.8rem] font-bold tracking-[0.15em] text-[var(--color-ink)] hover:text-[var(--color-burgundy)] md:hover:border-transparent transition-colors uppercase no-underline shadow-sm md:shadow-none">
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
    return { dailyMenu: "Daily menu", wines: "Wine list", beers: "Beers", location: "Location" };
  }
  if (lang === "fr") {
    return { dailyMenu: "Menu du jour", wines: "Carte des vins", beers: "Bières", location: "Adresse" };
  }
  return { dailyMenu: "Menú del día", wines: "Carta de vinos", beers: "Cervezas", location: "Ubicación" };
}
