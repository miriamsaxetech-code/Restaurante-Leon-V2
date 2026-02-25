import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getRestaurantContent } from "@/content";
import Link from "next/link";
import Image from "next/image";
import { getLocalizedPath } from "@/i18n/routes";
import { getDayMenu } from "@/content/loaders";
import { getDictionary } from "@/i18n/dictionaries";
import { getImageAlt, getImageAsset, imageCollections } from "@/content/images";

function formatPriceEUR(value: number) {
  return `${value.toFixed(2).replace(".", ",")} €`;
}

function getHomeToneCopy(locale: Locale) {
  if (locale === "en") {
    return {
      historySubHead: "We are an eating house, not a concept. Three generations serving what the land gives us, without unnecessary frills.",
      winesBody: "Don't overcomplicate the simple things. A cold Fino for the kidneys and a full-bodied Crianza when the meat arrives.",
      cofradeQuote: "\"Holy Week is not decoration.\\n It is part of our identity.\"",
      includesHeading: "Dessert Included",
      dailyMenuTag: "Today in the kitchen"
    };
  }

  if (locale === "fr") {
    return {
      historySubHead: "Nous sommes une maison de repas, pas un concept. Trois générations servant ce que la terre nous donne, sans fioritures inutiles.",
      winesBody: "Ne compliquez pas ce qui est simple. Un Fino froid pour les rognons et un Crianza corsé pour la viande.",
      cofradeQuote: "\"La Semaine Sainte n'est pas une décoration.\\n Elle fait partie de notre identité.\"",
      includesHeading: "Dessert Inclus",
      dailyMenuTag: "Aujourd'hui en cuisine"
    };
  }

  return {
    historySubHead: "Somos una casa de comidas, no un concepto. Tres generaciones sirviendo lo que la tierra nos da, sin adornos innecesarios. Cocina de recuerdo, de fuego lento y de mojar pan.",
    winesBody: "No compliques lo sencillo. Un Fino bien frío para acompañar y un Crianza con cuerpo para cuando llegue la carne.",
    cofradeQuote: "\"La Semana Santa no es decoración.\\n Es parte de nuestra identidad.\"",
    includesHeading: "Postre Incluido",
    dailyMenuTag: "Hoy en la cocina"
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
  const t = dict.home as Record<string, string>;
  const locale = lang as Locale;
  const homeHero = getImageAsset(imageCollections.home.hero);
  const toneCopy = getHomeToneCopy(locale);
  const [priceInt, priceDec] = dayMenu.priceEUR.toFixed(2).split(".");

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
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 px-6 text-center z-10">
            <div className="mb-4 text-[#bfa05a] opacity-90">
              <span className="material-symbols-outlined text-6xl" style={{ fontFamily: "'Material Symbols Outlined'" }}>pets</span>
            </div>
            <h1 className="text-white text-6xl font-black leading-none tracking-tight mb-2 uppercase drop-shadow-sm">
              LEÓN
            </h1>
            <div className="h-px w-12 bg-[#bfa05a] mb-3"></div>
            <p className="text-gray-200 text-base font-medium tracking-wide mb-1">
              {content.contact.addressLines[0]}
            </p>
            <p className="text-white/80 text-sm italic font-light mb-8">
              {content.hero.kicker}
            </p>
            <div className="flex flex-col w-full gap-3 max-w-[320px]">
              <Link href="#menu-del-dia" className="w-full flex items-center justify-center rounded-lg h-12 bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 transition-colors text-white text-base font-bold tracking-wide shadow-lg cursor-pointer">
                {locale === "es" ? "Menú del Día" : t.ctaDailyMenu}
              </Link>
              <Link href={getLocalizedPath(lang as Locale, "menu")} className="w-full flex items-center justify-center rounded-lg h-12 bg-transparent border-2 border-white/30 hover:bg-white/10 transition-colors text-white text-base font-bold tracking-wide backdrop-blur-sm no-underline cursor-pointer">
                {t.ctaViewMenu}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* --- HISTORIA STITCH PARITY --- */}
      <section className="py-12 px-6 text-center max-w-2xl mx-auto">
        <h2 className="text-[var(--color-secondary)] dark:text-[var(--color-ink)] text-4xl font-black leading-tight mb-6 tracking-tight">
          Aquí se viene <br /> <span className="text-[var(--color-primary)] italic">a comer</span>
        </h2>
        <p className="text-[var(--color-secondary)]/80 dark:text-[var(--color-ink)] text-lg leading-relaxed font-sans font-normal">
          {toneCopy.historySubHead}
        </p>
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

            <div className="w-full space-y-4 mb-8">
              {/* Extraemos los 4 primeros items combinados por simplicidad del menú actual */}
              {dayMenu.sections.flatMap(s => s.items).slice(0, 4).map((item, idx) => (
                <div key={idx} className="flex flex-col gap-1 pb-4 border-b border-[var(--color-primary)]/10 last:border-0 last:pb-0">
                  <span className="font-bold text-lg text-[var(--color-secondary)] dark:text-gray-100">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-sm font-semibold text-[var(--color-secondary)]/60 dark:text-gray-400">
              * {toneCopy.includesHeading} *
            </p>
          </div>
        </div>
      </section>

      {/* --- VINOS STITCH PARITY --- */}
      <section className="bg-gray-100 dark:bg-[#1a0c0e] py-12 px-6">
        <div className="max-w-md mx-auto flex flex-col items-center text-center gap-6">
          <span className="material-symbols-outlined text-4xl text-[var(--color-primary)]/60" style={{ fontFamily: "'Material Symbols Outlined'" }}>wine_bar</span>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[var(--color-secondary)] dark:text-white">
              {content.vinosHome.title}
            </h3>
            <p className="text-[var(--color-secondary)]/70 dark:text-gray-300 font-sans text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: toneCopy.winesBody }}>
            </p>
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
