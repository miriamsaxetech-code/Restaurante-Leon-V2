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

  return (
    <div className="flex flex-col w-full bg-[var(--color-paper)]">

      {/* ── A) HERO ──────────────────────────────────────────── */}
      <section className="relative w-full min-h-[70vh] flex items-center justify-center pt-20 pb-12 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={homeHero.src}
            alt={getImageAlt(imageCollections.home.hero, locale)}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Simple burgundy overlay for legibility */}
          <div className="absolute inset-0 bg-[rgba(74,16,25,0.52)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-paper)] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="flex flex-col items-center mb-8">
            <span className="text-lg md:text-xl font-display italic text-white/90 mb-2">Restaurante Bar</span>
            <h1 className="ui-title text-white text-[4rem] md:text-[7rem] leading-none tracking-tight">
              {content.hero.headline}
            </h1>
            <span className="text-white/60 text-[0.6rem] md:text-[0.7rem] tracking-[0.18em] uppercase mt-4">{content.hero.kicker}</span>
          </div>
          <p className="mx-auto max-w-xl text-white/90 text-base md:text-lg leading-relaxed font-medium whitespace-pre-line">
            {content.hero.subline}
          </p>

          <div className="mt-10 flex justify-center">
            <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn py-3 px-6 text-sm">
              {t.ctaViewMenu}
            </Link>
          </div>
        </div>
      </section>

      {/* ── B) IDENTITY ──────────────────────────────────────── */}
      <section id="historia" className="ui-section bg-white border-b border-[var(--color-border)]">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="ui-kicker">{t.kickerIdentity}</span>
            <h2 className="ui-title ui-title--lg">{content.herencia.title}</h2>
            <p className="text-lg text-[var(--color-ink-muted)] leading-relaxed">
              {content.herencia.body}
            </p>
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

      {/* ── C) MENÚ DEL DÍA ─────────────────────────────────── */}
      <section id="menu-del-dia" className="ui-section bg-[var(--color-paper-warm)]">
        <Container>
          <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 border border-[var(--color-border)]">
            <div className="text-center mb-10">
              <span className="ui-kicker">{t.kickerToday}</span>
              <h2 className="ui-title ui-title--lg mb-2">{dayMenu.label}</h2>
              <div className="w-16 h-px bg-[var(--color-border-strong)] mx-auto mt-4 mb-4" />
              <p className="text-xs text-[var(--color-ink-subtle)] uppercase tracking-wider">{dayMenu.availabilityNote}</p>
            </div>

            <div className="space-y-10">
              {dayMenu.sections.map((section) => (
                <div key={section.title} className="text-center">
                  <h4 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[var(--color-burgundy)] mb-4">{section.title}</h4>
                  <ul className="list-none p-0 m-0 space-y-2">
                    {section.items.map(item => (
                      <li key={item} className="text-lg text-[var(--color-ink)]">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-10 border-t border-[var(--color-border)] text-center">
              <p className="text-[0.65rem] uppercase tracking-widest text-[var(--color-ink-subtle)] mb-3">{t.labelPrice}</p>
              <p className="font-display text-5xl font-bold text-[var(--color-ink)] mb-4">
                {dayMenu.priceEUR.toFixed(2).replace(".", ",")} €
              </p>
              <p className="text-sm text-[var(--color-ink-muted)] mb-8">{t.includesNote}</p>
              <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn-outline px-8 py-3 text-sm">
                {t.ctaViewFullMenu}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── D) VINOS CON CARÁCTER ─────────────────────────────── */}
      <section className="ui-section bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 space-y-6">
                <span className="ui-kicker">{t.kickerWines}</span>
                <h2 className="ui-title ui-title--lg">{content.vinosHome.title}</h2>
                <p className="text-lg text-[var(--color-ink-muted)] leading-relaxed">
                  {content.vinosHome.body}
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

      {/* ── E) RINCÓN COFRADE ────────────────────────────────── */}
      <section className="relative py-24 bg-[#1A1112] text-white">
        <Container>
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <span className="text-[var(--color-gold)] uppercase tracking-[0.2em] text-xs font-bold block">{t.kickerCofrade}</span>
            <h2 className="ui-title text-white text-3xl md:text-5xl">{content.cofrade.title}</h2>
            <p className="text-lg md:text-xl font-display italic text-white/80 leading-relaxed">
              &ldquo;{content.cofrade.body}&rdquo;
            </p>
            <div className="pt-6">
              <Link href={getLocalizedPath(lang as Locale, "hemeroteca")} className="ui-btn-outline border-white text-white hover:bg-white hover:text-black py-3 px-8 text-sm">
                {t.ctaArchive}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── F) INFO ─────────────────────────────────────────── */}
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
