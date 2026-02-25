import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getRestaurantContent } from "@/content";
import Link from "next/link";
import Image from "next/image";
import { getLocalizedPath } from "@/i18n/routes";
import { getDayMenu } from "@/content/loaders";
import { getDictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { getImageAlt, getImageAsset, imageCollections } from "@/content/images";

function formatPriceEUR(value: number) {
  return `${value.toFixed(2).replace(".", ",")} €`;
}

function normalizeHeroIncludesLine(line?: string) {
  if (!line) return "";
  return line.replace(". ", " · ").replace(/\.$/, "");
}

function getHomeToneCopy(locale: Locale) {
  if (locale === "en") {
    return {
      heroSubline: "Traditional Spanish food near Plaza Nueva. Family-run since 1959.",
      heroLocationLine: "2 minutes from Plaza Nueva.",
      sharedBody: "Come hungry. Tapas, sharing plates, and straightforward cooking from the bar to the table.",
      historyParagraphs: [
        "Since 1959, Bar Leon has served Andalusian cooking on Calle Pan, steps from Plaza Nueva.",
        "A real bar, its own kitchen, and three generations behind the counter.",
      ],
      winesMicrocopy: "Short list. Good pairings. Easy bottles for lunch, dinner, and the bar.",
      cofradeSummary: "During Holy Week, Bar Leon becomes a meeting point. Brotherhoods, neighbors, and visitors share table and conversation.",
      includesHeading: "Dessert · Included",
      dailyMenuSupport: "One of the best value lunch options in central Granada.",
      geoSupport: "Located between Plaza Nueva and the Albayzin, close to the Alhambra access route.",
    };
  }

  if (locale === "fr") {
    return {
      heroSubline: "Cuisine andalouse traditionnelle près de Plaza Nueva. Bar familial depuis 1959.",
      heroLocationLine: "A 2 minutes de Plaza Nueva.",
      sharedBody: "On vient pour manger. Tapas, plats a partager et cuisine directe, du comptoir a la table.",
      historyParagraphs: [
        "Depuis 1959, Bar Leon sert une cuisine andalouse rue Pan, a deux pas de Plaza Nueva.",
        "Un vrai bar, sa propre cuisine et trois generations derriere le comptoir.",
      ],
      winesMicrocopy: "Carte courte. Accords clairs. Bouteilles faciles a vendre a table et au comptoir.",
      cofradeSummary: "Pendant la Semaine Sainte, le Leon est un point de rencontre. Confreries, voisins et visiteurs s y retrouvent.",
      includesHeading: "Dessert · Inclus",
      dailyMenuSupport: "Un des meilleurs rapports qualité-prix du centre de Grenade.",
      geoSupport: "Situé entre Plaza Nueva et l’Albayzín, sur le chemin de l’Alhambra.",
    };
  }

  return {
    heroSubline: "Raciones para compartir. Cocina casera. Tapa con la consumición.",
    heroLocationLine: "A 2 minutos de Plaza Nueva",
    sharedBody: "Aquí se viene a comer. Tapas, raciones y cocina de barra y mesa. Claro y bueno.",
    historyParagraphs: [
      "Desde 1959, Bar León sirve cocina andaluza en calle Pan, a un paso de Plaza Nueva.",
      "Barra, cocina propia y tres generaciones detrás. Granada, tal cual.",
    ],
    winesMicrocopy: "Carta corta y fácil de pedir. Buenos vinos para mesa, barra y platos de siempre.",
    cofradeSummary: "En Semana Santa, el León es punto de encuentro. Cofrades, vecinos y visitantes. Barra, mesa y conversación.",
    includesHeading: "Postre · Incluye",
    dailyMenuSupport: "",
    geoSupport: "",
  };
}

function getHomeDayMenuSectionLabel(locale: Locale, index: number, fallback: string) {
  if (locale === "es") {
    if (index === 0) return "Primeros";
    if (index === 1) return "Segundos";
  }
  if (locale === "en") {
    if (index === 0) return "Starters";
    if (index === 1) return "Mains";
  }
  if (locale === "fr") {
    if (index === 0) return "Entrees";
    if (index === 1) return "Plats";
  }
  return fallback;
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
  const heritageImage = getImageAsset(imageCollections.home.heritage);
  const winesImage = getImageAsset(imageCollections.home.wines);
  const toneCopy = getHomeToneCopy(locale);
  const heroDayMenuLine = `${dayMenu.label} ${formatPriceEUR(dayMenu.priceEUR)}`;
  const heroIncludesLine = normalizeHeroIncludesLine(t.includesNote);
  const historyParagraphs = toneCopy.historyParagraphs;
  const cofradeSummary = toneCopy.cofradeSummary;
  const paraCompartirSections = content.menu.sections.filter(
    (section) => section.id === "tapas" || section.id === "raciones",
  );

  return (
    <div className="flex flex-col w-full bg-[var(--color-paper)]">

      {/* ── A) HERO ──────────────────────────────────────────── */}
      <section className="relative w-full min-h-[62vh] md:min-h-[70vh] flex items-center justify-center pt-16 md:pt-20 pb-8 md:pb-12 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={homeHero.src}
            alt={getImageAlt(imageCollections.home.hero, locale)}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[rgba(23,18,16,0.46)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.16)] via-transparent to-[rgba(16,12,11,0.56)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-paper)] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="flex flex-col items-center mb-6 md:mb-8">
            <span className="text-lg md:text-xl font-display italic text-white/90 mb-2">Restaurante Bar</span>
            <h1 className="ui-title text-white text-[2.65rem] sm:text-[3.3rem] md:text-[7rem] leading-[0.95] tracking-tight">
              {content.hero.headline}
            </h1>
            <span className="text-white/70 text-[0.58rem] md:text-[0.7rem] tracking-[0.18em] uppercase mt-3 md:mt-4">{content.hero.kicker}</span>
          </div>
          <p className="mx-auto max-w-xl text-white/95 text-base md:text-lg leading-relaxed font-medium">
            {toneCopy.heroSubline}
          </p>

          <div className="mt-6 inline-flex flex-col gap-2 text-center px-4 py-3 md:px-5 md:py-4 border border-white/15 bg-black/30 backdrop-blur-[1px]">
            <p className="text-white font-semibold text-base md:text-lg tracking-wide leading-tight">
              {heroDayMenuLine}
            </p>
            <p className="text-white/90 text-sm md:text-base leading-tight">
              {heroIncludesLine}
            </p>
            <p className="text-white/85 text-sm md:text-base leading-tight">
              {toneCopy.heroLocationLine}
            </p>
          </div>

          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="#menu-del-dia" className="ui-btn py-3 px-6 text-sm">
              {locale === "es" ? "Ver menú del día" : t.ctaDailyMenu}
            </Link>
            <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn-outline border-white text-white hover:bg-white hover:text-black py-3 px-6 text-sm">
              {t.ctaViewMenu}
            </Link>
          </div>
        </div>
      </section>

      {/* ── B) MENÚ DEL DÍA ─────────────────────────────────── */}
      <section id="menu-del-dia" className="ui-section bg-[var(--color-paper-warm)]">
        <Container>
          <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 border border-[var(--color-border)]">
            <div className="text-center">
              <span className="ui-kicker">{t.kickerToday}</span>
              <h2 className="ui-title ui-title--lg mt-2">{dayMenu.label}</h2>
              <div className="mt-4">
                <p className="font-display text-6xl md:text-7xl leading-none font-bold text-[var(--color-ink)]">
                  {formatPriceEUR(dayMenu.priceEUR)}
                </p>
              </div>
              <p className="mt-4 text-[var(--color-ink-muted)] text-base md:text-lg leading-snug">
                {heroIncludesLine}
              </p>
              <p className="mt-3 text-sm md:text-base text-[var(--color-ink-subtle)]">
                {dayMenu.availabilityNote}
              </p>
              {toneCopy.dailyMenuSupport ? (
                <p className="mt-3 text-sm md:text-base text-[var(--color-ink-muted)] leading-snug max-w-2xl mx-auto">
                  {toneCopy.dailyMenuSupport}
                </p>
              ) : null}
            </div>

            <div className="mt-8 border-y border-[var(--color-border)] divide-y divide-[var(--color-border)]">
              {dayMenu.sections.map((section, index) => (
                <section key={section.title} className="py-5 md:py-6 grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-3 md:gap-8 items-start">
                  <h4 className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[var(--color-burgundy)] md:pt-1">
                    {getHomeDayMenuSectionLabel(locale, index, section.title)}
                  </h4>
                  <ul className="list-none p-0 m-0 space-y-1.5 md:space-y-2">
                    {section.items.map((item) => (
                      <li key={item} className="text-base md:text-lg text-[var(--color-ink)] leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-[var(--color-border)] grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-3 md:gap-8 items-start">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[var(--color-burgundy)] md:pt-1">
                {toneCopy.includesHeading}
              </h4>
              <div className="space-y-2">
                {dayMenu.includes?.length ? (
                  <p className="text-base md:text-lg text-[var(--color-ink)] leading-snug">
                    {dayMenu.includes.join(" · ")}
                  </p>
                ) : null}
                {dayMenu.aside ? (
                  <p className="text-sm md:text-base text-[var(--color-ink-muted)] leading-snug">
                    {dayMenu.aside}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn-outline px-8 py-3 text-sm">
                {t.ctaViewFullMenu}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── C) PARA COMPARTIR ───────────────────────────────── */}
      <section className="ui-section bg-white border-y border-[var(--color-border)]">
        <Container>
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="ui-kicker">{t.sharedPlatesTitle ?? "Para compartir"}</span>
              <h2 className="ui-title ui-title--lg">{content.barGranada.title}</h2>
              <p className="text-lg text-[var(--color-ink-muted)] leading-relaxed">
                {toneCopy.sharedBody}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {paraCompartirSections.map((section) => (
                <div key={section.id} className="bg-[var(--color-paper-warm)] border border-[var(--color-border)] p-6">
                  <h3 className="ui-title ui-title--md text-[var(--color-burgundy)] mb-4">
                    {section.title}
                  </h3>
                  <ul className="m-0 p-0 list-none space-y-3">
                    {section.items.slice(0, 4).map((item) => (
                      <li key={item.name} className="flex items-start justify-between gap-4">
                        <div>
                          <p className="m-0 font-semibold text-[var(--color-ink)]">{item.name}</p>
                          <p className="m-0 text-sm text-[var(--color-ink-muted)]">{item.description}</p>
                        </div>
                        <span className="shrink-0 text-sm font-bold text-[var(--color-burgundy)]">
                          {formatPriceEUR(item.priceEUR)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn py-3 px-8 text-sm">
                {t.ctaViewMenu}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── D) HISTORIA RESUMIDA ───────────────────────────── */}
      <section id="historia" className="ui-section bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="ui-kicker">{t.kickerIdentity}</span>
            <h2 className="ui-title ui-title--lg">{content.herencia.title}</h2>
            <div className="space-y-4">
              {historyParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-lg text-[var(--color-ink-muted)] leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="pt-4">
              <Link href={`/${lang}/historia`} className="ui-link-more font-bold text-[var(--color-burgundy)]">
                {t.readHistory} →
              </Link>
            </div>
          </div>
          <div className="mt-12 max-w-4xl mx-auto aspect-[16/9] rounded-sm overflow-hidden border border-[var(--color-border)] relative">
            <Image
              src={heritageImage.src}
              alt={getImageAlt(imageCollections.home.heritage, locale)}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 90vw, 56rem"
              className="object-cover object-center"
            />
          </div>
        </Container>
      </section>

      {/* ── E) VINOS CON CARÁCTER ─────────────────────────────── */}
      <section className="ui-section bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 space-y-6">
                <span className="ui-kicker">{t.kickerWines}</span>
                <h2 className="ui-title ui-title--lg">{content.vinosHome.title}</h2>
                <p className="text-lg text-[var(--color-ink-muted)] leading-relaxed">
                  {toneCopy.winesMicrocopy}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4">
                  {content.vinosHome.featured?.map((vino: string) => (
                    <li key={vino} className="flex items-center gap-3 text-[var(--color-ink)] text-sm font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-burgundy)]" />
                      {vino}
                    </li>
                  ))}
                </ul>
                <Link href={getLocalizedPath(lang as Locale, "vinos")} className="ui-link-more font-bold text-[var(--color-burgundy)] inline-block mt-4">
                  {t.ctaWineList} →
                </Link>
              </div>
              <div className="flex-1 w-full max-w-sm">
                <div className="aspect-[3/4] rounded-sm overflow-hidden border border-[var(--color-border)] relative">
                  <Image
                    src={winesImage.src}
                    alt={getImageAlt(imageCollections.home.wines, locale)}
                    fill
                    sizes="(max-width: 767px) 100vw, 22rem"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── F) RINCÓN COFRADE ────────────────────────────────── */}
      <section className="relative py-24 bg-[#1A1112] text-white">
        <Container>
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <span className="text-[var(--color-gold)] uppercase tracking-[0.2em] text-xs font-bold block">{t.kickerCofrade}</span>
            <h2 className="ui-title text-white text-3xl md:text-5xl">{content.cofrade.title}</h2>
            <p className="text-lg md:text-xl font-display italic text-white/80 leading-relaxed">
              &ldquo;{cofradeSummary}&rdquo;
            </p>
            <div className="pt-6">
              <Link href={getLocalizedPath(lang as Locale, "hemeroteca")} className="ui-btn-outline border-white text-white hover:bg-white hover:text-black py-3 px-8 text-sm">
                {t.ctaArchive}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── G) INFO ─────────────────────────────────────────── */}
      <section id="info" className="ui-section bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="ui-title ui-title--lg mb-12 text-center">{t.infoTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-ink-subtle)] border-b border-[var(--color-border)] pb-2">{t.labelHours}</h4>
                <div className="space-y-3">
                  {content.contact.hours.map((row) => (
                    <div key={row.days} className="flex justify-between items-baseline">
                      <span className="font-bold text-[var(--color-ink)] uppercase text-[0.65rem] tracking-wider">{row.days}</span>
                      <span className="text-[var(--color-ink-muted)] text-sm">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-ink-subtle)] border-b border-[var(--color-border)] pb-2 mb-6">{t.labelLocation}</h4>
                  <p className="text-xl font-display text-[var(--color-ink)] leading-tight mb-1">
                    {content.contact.addressLines.join(", ")}
                  </p>
                  <p className="text-sm text-[var(--color-ink-muted)] mb-8">{content.contact.postalCode} {content.contact.city}</p>
                  {toneCopy.geoSupport ? (
                    <p className="text-sm text-[var(--color-ink-muted)] mb-6 leading-snug">
                      {toneCopy.geoSupport}
                    </p>
                  ) : null}

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a href={`tel:${content.contact.phoneHref}`} className="ui-btn flex-1 py-3 justify-center text-sm">
                      {content.contact.phoneDisplay}
                    </a>
                    <a href={content.contact.mapUrl} target="_blank" rel="noopener noreferrer" className="ui-btn-outline flex-1 py-3 justify-center text-sm">
                      {t.ctaLlegar}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
