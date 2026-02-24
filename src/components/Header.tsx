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
        <nav aria-label="Main navigation" className="relative flex flex-col items-center pt-4 pb-2 md:pb-4 gap-3 md:gap-4">

          {/* Top Right: Lang Switcher */}
          <div className="absolute right-0 top-3 md:top-4">
            <LanguageSwitcher currentLang={lang} />
          </div>

          {/* Centered Logo */}
          <Link href={getLocalizedPath(lang, "home")} className="flex flex-col items-center gap-0.5 group no-underline">
            <span className="font-display italic text-sm md:text-base text-[var(--color-ink-muted)]">Restaurante Bar</span>
            <span className="font-display font-bold text-3xl md:text-4xl tracking-widest text-[var(--color-ink)] leading-none group-hover:text-[var(--color-burgundy)] transition-colors">LEÓN</span>
            <span className="text-[0.6rem] tracking-[0.2em] text-[var(--color-ink-subtle)] uppercase mt-1">Granada · 1959</span>
          </Link>

          {/* Links Below Logo (Desktop) */}
          <ul className="hidden md:flex items-center gap-8 m-0 p-0 list-none mt-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[0.8rem] font-bold tracking-widest text-[var(--color-ink)] hover:text-[var(--color-burgundy)] transition-colors uppercase no-underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Links Below Logo (Mobile Scrollable) */}
          <ul className="flex md:hidden items-center gap-2 w-full overflow-x-auto m-0 p-0 pb-1 list-none snap-x [&::-webkit-scrollbar]:hidden">
            {links.map((link) => (
              <li key={`${link.href}-mobile`} className="snap-start shrink-0">
                <Link href={link.href} className="flex items-center justify-center px-4 py-2 rounded-full border border-[var(--color-border)] text-[0.65rem] uppercase tracking-widest font-bold whitespace-nowrap text-[var(--color-ink)] bg-white no-underline shadow-sm hover:border-[var(--color-burgundy)]">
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
