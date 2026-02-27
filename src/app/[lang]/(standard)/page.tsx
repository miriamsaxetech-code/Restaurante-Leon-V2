import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getRestaurantContent } from "@/content";
import Link from "next/link";
import Image from "next/image";
import { getLocalizedPath } from "@/i18n/routes";
import { getDayMenu } from "@/content/loaders";
import { getMenu } from "@/content/loaders";
import { getDictionary } from "@/i18n/dictionaries";
import { getImageAlt, getImageAsset, imageCollections } from "@/content/images";

function formatPriceEUR(value: number) {
  return `${value.toFixed(2).replace(".", ",")} €`;
}

function normalizeIncludesLine(line?: string) {
  if (!line) return "";
  return line.replace(". ", " · ").replace(/\.$/, "");
}

function getDayMenuSectionLabel(locale: Locale, index: number, fallback: string) {
  if (locale === "es") {
    if (index === 0) return "Primeros";
    if (index === 1) return "Segundos";
    if (index >= 2) return "Postre";
  }
  if (locale === "en") {
    if (index === 0) return "Starters";
    if (index === 1) return "Mains";
    if (index >= 2) return "Dessert";
  }
  if (locale === "fr") {
    if (index === 0) return "Entrées";
    if (index === 1) return "Plats";
    if (index >= 2) return "Dessert";
  }
  return fallback;
}

function getHomeToneCopy(locale: Locale) {
  if (locale === "en") {
    return {
      historySubHead: "A proper eating house, not a concept. Three generations serving Andalusian food without fuss.",
      winesBody: "Straightforward wines for the bar and the table. Local labels, classic choices, easy pairings.",
      cofradeQuote: "\"Holy Week is not decoration.\\n It is part of our identity.\"",
      includesHeading: "Dessert included",
      dailyMenuTag: "Today in the kitchen",
      menuValueLine: "One of the best value lunch options in central Granada.",
      heroLocationLine: "2 minutes from Plaza Nueva",
    };
  }

  if (locale === "fr") {
    return {
      historySubHead: "Une vraie maison de repas, pas un concept. Trois générations de cuisine andalouse sans détour.",
      winesBody: "Des vins simples à bien boire, pour le comptoir et la table. Bons accords, sans complication.",
      cofradeQuote: "\"La Semaine Sainte n'est pas une décoration.\\n Elle fait partie de notre identité.\"",
      includesHeading: "Dessert inclus",
      dailyMenuTag: "Aujourd'hui en cuisine",
      menuValueLine: "Un des meilleurs rapports qualité-prix du centre de Grenade.",
      heroLocationLine: "À 2 minutes de Plaza Nueva",
    };
  }

  return {
    historySubHead: "Casa de comidas, no concepto. Tres generaciones de cocina andaluza, clara y bien hecha.",
    winesBody: "Vinos fáciles de pedir y de comer con ellos. Barra, mesa y platos de siempre.",
    cofradeQuote: "\"La Semana Santa no es decoración.\\n Es parte de nuestra identidad.\"",
    includesHeading: "Postre incluido",
    dailyMenuTag: "Hoy en la cocina",
    menuValueLine: "Uno de los mejores menús de diario en relación calidad-precio del centro de Granada.",
    heroLocationLine: "A 2 minutos de Plaza Nueva",
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const content = getRestaurantContent(lang as Locale);
  return {
    title: content.seo.titleHome,
    description: content.seo.descriptionHome,
    alternates: {
      canonical: `/${lang}`,
      languages: { es: "/es", en: "/en", fr: "/fr" },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const content = getRestaurantContent(lang as Locale);
  const dayMenu = await getDayMenu(lang as Locale);
  const menuSections = await getMenu(lang as Locale);
  const t = dict.home as Record<string, string>;
  const locale = lang as Locale;
  const homeHero = getImageAsset(imageCollections.home.hero);
  const toneCopy = getHomeToneCopy(locale);
  const [priceInt, priceDec] = dayMenu.priceEUR.toFixed(2).split(".");
  const includesLine = normalizeIncludesLine(t.includesNote);
  const heroMenuLine = `${dayMenu.label} ${formatPriceEUR(dayMenu.priceEUR)}`;

  const saboresTitle = locale === "en" ? "Flavours of Andalusia" : locale === "fr" ? "Saveurs d'Andalousie" : "Sabores de Andalucía";
  const saboresSection = menuSections.find((section) => section.title === saboresTitle);
  const saboresItems = (saboresSection?.items ?? []).slice(0, 6);

  return (
    <div className="flex flex-col w-full bg-[var(--color-paper)]">

      {/* --- HERO STITCH EXACT PARITY --- */}
      <div className="@container w-full">
        <div className="relative w-full aspect-[4/5] md:aspect-video overflow-hidden">
          <Image
            src={homeHero.src}
            alt={getImageAlt(imageCollections.home.hero, locale)}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center absolute inset-0"
          />
          <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/95 via-black/50 to-transparent"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 md:pb-10 px-4 md:px-6 text-center z-10">
            <p className="text-white/80 text-[0.7rem] md:text-xs uppercase tracking-[0.16em] mb-3">
              {content.hero.kicker}
            </p>
            <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-black leading-[0.98] tracking-tight mb-3 max-w-3xl text-balance">
              {content.hero.headline}
            </h1>
            <p className="text-gray-100 text-sm md:text-base font-medium leading-snug max-w-[38ch] mb-4">
              {content.hero.subline}
            </p>

            <div className="mb-5 px-4 py-3 bg-black/35 border border-white/10 rounded-lg backdrop-blur-[1px] w-full max-w-[360px]">
              <p className="text-white font-bold text-base md:text-lg leading-tight">
                {heroMenuLine}
              </p>
              {includesLine ? (
                <p className="text-white/90 text-sm md:text-[0.95rem] leading-tight mt-1">
                  {includesLine}
                </p>
              ) : null}
              <p className="text-white/85 text-sm md:text-[0.95rem] leading-tight mt-1">
                {toneCopy.heroLocationLine}
              </p>
            </div>
            <div className="flex flex-col w-full gap-3 max-w-[320px]">
              <Link href="#menu-del-dia" className="w-full flex items-center justify-center rounded-lg h-12 bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 transition-colors text-white text-base font-bold tracking-wide shadow-lg cursor-pointer">
                {t.ctaDailyMenu}
              </Link>
              <Link href={getLocalizedPath(lang as Locale, "menu")} className="w-full flex items-center justify-center rounded-lg h-12 bg-transparent border-2 border-white/30 hover:bg-white/10 transition-colors text-white text-base font-bold tracking-wide backdrop-blur-sm no-underline cursor-pointer">
                {t.ctaViewMenu}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* --- HISTORIA STITCH PARITY --- */}
      <section id="historia" className="py-14 md:py-20 px-6 text-center max-w-2xl mx-auto">
        <p className="text-[var(--color-primary)] font-bold text-xs uppercase tracking-[0.2em] mb-4">
          {content.barGranada.title}
        </p>
        <h2 className="text-[var(--color-secondary)] dark:text-[var(--color-ink)] text-4xl md:text-5xl font-black leading-tight mb-8 md:mb-10 tracking-tight font-display">
          {content.herencia?.title || "Herencia familiar"}
        </h2>
        <div className="space-y-6 text-[var(--color-secondary)]/85 dark:text-[var(--color-ink)] text-lg md:text-xl leading-relaxed font-sans font-normal">
          {(content.herencia?.body || toneCopy.historySubHead).split(". ").map((paragraph, index, array) => {
            const trimmed = paragraph.trim();
            if (!trimmed) return null;
            return (
              <p key={index} className="text-balance mx-auto">
                {trimmed}{index < array.length - 1 && !trimmed.endsWith(".") ? "." : ""}
              </p>
            );
          })}
        </div>
      </section>

      {/* --- MENU DEL DIA STITCH PARITY --- */}
      <section id="menu-del-dia" className="px-4 pb-12 w-full max-w-lg mx-auto">
        <div className="bg-[var(--color-cream)] dark:bg-[#2a181b] rounded-xl p-6 shadow-xl border border-[var(--color-primary)]/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-8xl text-[var(--color-primary)]" style={{ fontFamily: "'Material Symbols Outlined'" }}>restaurant_menu</span>
          </div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-[var(--color-primary)] mb-2">
              {toneCopy.dailyMenuTag}
            </span>
            <h3 className="text-3xl font-bold text-[var(--color-secondary)] dark:text-white mb-6 font-display">
              {dayMenu.label}
            </h3>
            <div className="text-[var(--color-primary)] text-6xl font-black tracking-tighter mb-8 flex items-start justify-center gap-1">
              <span>{priceInt}</span>
              <span className="text-3xl mt-2">,{priceDec}€</span>
            </div>
            {includesLine ? (
              <p className="text-sm md:text-base font-semibold text-[var(--color-secondary)]/80 dark:text-gray-200 mb-2">
                {includesLine}
              </p>
            ) : null}
            <p className="text-xs md:text-sm text-[var(--color-secondary)]/60 dark:text-gray-400 mb-3">
              {dayMenu.availabilityNote}
            </p>
            <p className="text-sm md:text-base text-[var(--color-secondary)]/75 dark:text-gray-300 mb-6">
              {toneCopy.menuValueLine}
            </p>

            <div className="w-full space-y-4 mb-8 text-left">
              {dayMenu.sections.map((section, idx) => (
                <div key={`${section.title}-${idx}`} className="pb-4 border-b border-[var(--color-primary)]/10 last:border-0 last:pb-0">
                  <p className="uppercase tracking-[0.16em] text-[0.68rem] font-bold text-[var(--color-primary)] mb-2">
                    {getDayMenuSectionLabel(locale, idx, section.title)}
                  </p>
                  <ul className="m-0 p-0 list-none space-y-1">
                    {section.items.map((item) => (
                      <li key={item} className="font-semibold text-base text-[var(--color-secondary)] dark:text-gray-100 leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="text-sm font-semibold text-[var(--color-secondary)]/60 dark:text-gray-400">
              * {toneCopy.includesHeading} *
            </p>
          </div>
        </div>
      </section>

      {/* --- SABORES DE ANDALUCIA (V1 REAL MENU) --- */}
      {saboresItems.length ? (
        <section className="px-6 pb-14 w-full max-w-3xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[var(--color-primary)] text-[0.7rem] uppercase tracking-[0.16em] font-bold mb-2">
                {locale === "en" ? "Menu" : locale === "fr" ? "Carte" : "Carta"}
              </p>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-secondary)]">
                {saboresTitle}
              </h2>
            </div>
            <Link
              href={getLocalizedPath(lang as Locale, "menu")}
              className="shrink-0 text-sm font-bold text-[var(--color-primary)] hover:text-[var(--color-primary)]/80 transition-colors no-underline"
            >
              {t.ctaViewMenu}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {saboresItems.map((item) => (
              <div key={item.name} className="bg-white border border-[var(--color-primary)]/10 rounded-lg p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="m-0 font-display font-bold text-lg leading-snug text-[var(--color-secondary)] break-words">
                    {item.name}
                  </h3>
                  {item.price ? (
                    <span className="text-[var(--color-primary)] font-black whitespace-nowrap">{item.price}</span>
                  ) : null}
                </div>
                {item.description ? (
                  <p className="m-0 mt-2 text-sm text-[var(--color-secondary)]/75 leading-snug italic">
                    {item.description}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* --- VINOS STITCH PARITY --- */}
      <section className="bg-gray-100 dark:bg-[#1a0c0e] py-16 px-6">
        <div className="max-w-xl mx-auto flex flex-col items-center text-center gap-6">
          <span className="material-symbols-outlined text-4xl text-[var(--color-primary)]/60" style={{ fontFamily: "'Material Symbols Outlined'" }}>wine_bar</span>
          <div className="space-y-6 w-full">
            <h3 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-secondary)] dark:text-white mb-2 font-display">
              {content.vinosHome.title}
            </h3>
            <div className="space-y-5 text-[var(--color-secondary)]/80 dark:text-gray-300 font-sans text-base md:text-lg leading-relaxed">
              {(content.vinosHome.body || toneCopy.winesBody).split(". ").map((paragraph, index, array) => {
                const trimmed = paragraph.trim();
                if (!trimmed) return null;
                return (
                  <p key={index} className="text-balance mx-auto">
                    {trimmed}{index < array.length - 1 && !trimmed.endsWith(".") ? "." : ""}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* --- RINCON COFRADE STITCH PARITY --- */}
      <section className="bg-[var(--color-primary)] text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10 max-w-lg mx-auto text-center flex flex-col items-center gap-6">
          <div className="border border-[#bfa05a]/50 rounded-full p-3 inline-flex">
            <span className="material-symbols-outlined text-[#bfa05a] text-3xl" style={{ fontFamily: "'Material Symbols Outlined'" }}>church</span>
          </div>
          <h2 className="text-3xl font-display font-bold text-[#bfa05a]">
            {content.cofrade.title}
          </h2>
          <blockquote className="text-xl md:text-2xl font-medium leading-tight italic font-display whitespace-pre-line">
            {toneCopy.cofradeQuote}
          </blockquote>
          <div className="h-px w-24 bg-[#bfa05a]/50 my-2"></div>
          <Link href={getLocalizedPath(lang as Locale, "hemeroteca")} className="flex items-center justify-center w-full max-w-[280px] group gap-2 px-6 py-3 border border-[#bfa05a]/40 hover:bg-[#bfa05a]/10 rounded-lg transition-all no-underline">
            <span className="text-[#bfa05a] font-bold uppercase tracking-widest text-sm">
              {t.ctaArchive ?? "Hemeroteca"}
            </span>
            <span className="material-symbols-outlined text-[#bfa05a] group-hover:translate-x-1 transition-transform text-sm" style={{ fontFamily: "'Material Symbols Outlined'" }}>arrow_forward</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
