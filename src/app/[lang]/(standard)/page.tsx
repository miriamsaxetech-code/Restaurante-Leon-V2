import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import Link from "next/link";
import { getLocalizedPath } from "@/i18n/routes";
import { getDayMenu, getSiteLabels } from "@/content/loaders";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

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
  const home = dict.home;
  const ui = getSiteLabels(lang as Locale);

  const avgRating =
    content.reviews.reduce((sum, r) => sum + r.rating, 0) /
    content.reviews.length;
  const reviewCount = content.reviews.length;

  return (
    <div className="pb-16">
      <Section wide flushTop className="pt-4 md:pt-6">
        <div className="ui-hero-grid">
          <div
            className="ui-hero-image bg-cover bg-center"
            style={{ backgroundImage: 'url("/photos/set_20260219_205428.jpg")' }}
          >
            <div className="ui-hero-meta">
              <p className="ui-eyebrow text-white/80">{content.site.city}</p>
              <h1 className="ui-title ui-title--xl text-white uppercase">León</h1>
              <p className="m-0 text-sm text-white/85 font-sans max-w-md">{content.hero.subline}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/90">
                <span className="ui-tag border-white/20 bg-white/10 text-white">{content.contact.addressLines[0]}</span>
                <span className="ui-tag border-white/20 bg-white/10 text-white">
                  {avgRating.toFixed(1)} / 5 · {reviewCount} {home.reviewsCount}
                </span>
              </div>
            </div>
          </div>

          <div className="ui-card ui-card--panel ui-page-lead">
            <p className="ui-eyebrow">{content.hero.kicker}</p>
            <h2 className="ui-title ui-title--lg">{content.hero.headline}</h2>
            <p className="ui-copy">{content.barGranada.body}</p>

            <div className="ui-divider-soft my-2" />

            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href={getLocalizedPath(lang as Locale, "menu")}
                className="ui-btn justify-center text-center no-underline"
              >
                {ui.heroCtaCarta}
              </Link>
              <Link
                href={getLocalizedPath(lang as Locale, "reservas")}
                className="ui-btn-outline justify-center text-center no-underline"
              >
                {ui.heroCtaReservar}
              </Link>
              <a
                href={`tel:${content.contact.phoneHref}`}
                className="ui-pill ui-tap justify-center no-underline"
              >
                {ui.heroCtaLlamar}
              </a>
              <a
                href={content.contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-pill ui-tap justify-center no-underline"
              >
                {ui.heroCtaDirecciones}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="ui-card ui-card--surface p-4">
                <p className="ui-eyebrow">{home.dailyMenuTitle}</p>
                <p className="ui-title ui-title--md mt-1">{dayMenu.label}</p>
                <p className="ui-copy text-sm mt-2">{dayMenu.availabilityNote}</p>
                {dayMenu.includes?.length ? (
                  <p className="ui-copy text-xs mt-2">{dayMenu.includes.join(" · ")}</p>
                ) : null}
              </div>
              <div className="ui-card ui-card--surface p-4">
                <p className="ui-eyebrow">{home.reviewsTitle}</p>
                <p className="ui-title ui-title--md mt-1">
                  {avgRating.toFixed(1)} <span className="text-base font-sans font-semibold text-[var(--color-ink-muted)]">{home.reviewsRating}</span>
                </p>
                <p className="ui-copy text-sm mt-2">
                  {content.google.reviewCount ?? reviewCount} {home.reviewsCount}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section wide tight>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="ui-card ui-card--surface p-5 sm:p-6">
            <div className="ui-section-heading">
              <p className="ui-eyebrow">{home.especialidadesTitle}</p>
              <h2 className="ui-title ui-title--lg">{content.barGranada.title}</h2>
              <div className="rule" />
            </div>
            <p className="ui-copy mb-5">{content.herencia.body}</p>
            <div className="ui-grid-auto">
              {content.menu.especialidades.map((item) => (
                <div key={item.name} className="ui-card p-4 border border-[var(--color-border)]">
                  <p className="ui-title ui-title--md">{item.name}</p>
                  <p className="ui-copy text-sm mt-2">{item.description}</p>
                  {item.since ? <p className="ui-eyebrow mt-3">{home.especialidadesSince} {item.since}</p> : null}
                </div>
              ))}
            </div>
          </div>

          <div className="ui-card p-5 sm:p-6 border border-[var(--color-border)]">
            <p className="ui-eyebrow">Hoy en la cocina</p>
            <h3 className="ui-title ui-title--lg mt-1">{dayMenu.label}</h3>
            <p className="text-[var(--color-burgundy)] font-black text-5xl tracking-tight mt-3">
              {dayMenu.priceEUR.toFixed(2).replace(".", ",")} €
            </p>
            <div className="mt-5 space-y-3">
              <div className="border-b border-[var(--color-border)] pb-3">
                <p className="ui-copy text-xs uppercase tracking-[0.12em]">{ui.menuContextoTitle}</p>
                <p className="font-semibold text-[var(--color-ink)]">{dayMenu.availabilityNote}</p>
                {dayMenu.includes?.length ? (
                  <p className="ui-copy text-xs mt-1">{dayMenu.includes.join(" · ")}</p>
                ) : null}
              </div>
              {dayMenu.sections.map((section) => (
                <div key={section.title}>
                  <p className="ui-copy text-xs uppercase tracking-[0.12em]">{section.title}</p>
                  <p className="font-semibold text-[var(--color-ink)]">{section.items.join(" · ")}</p>
                </div>
              ))}
            </div>
            <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn mt-5 no-underline">
              {home.ctaCarta}
            </Link>
          </div>
        </div>
      </Section>

      <Section className="bg-[var(--color-paper-warm)] border-y border-[var(--color-border)]" tight>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <p className="ui-eyebrow">{ui.vinos}</p>
            <h3 className="ui-title ui-title--lg mt-1">Para el gaznate</h3>
            <p className="ui-copy mt-3">
              {content.cofrade.body}
            </p>
          </div>
          <Link href={getLocalizedPath(lang as Locale, "vinos")} className="ui-btn-outline no-underline justify-center">
            {ui.vinosTitle}
          </Link>
        </div>
      </Section>

      <Section tight>
        <div className="ui-card p-6 sm:p-8 bg-[var(--color-burgundy)] text-white border border-[color:rgba(255,255,255,0.12)]">
          <div className="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
            <div className="size-12 rounded-full border border-white/30 grid place-items-center">
              <span className="material-symbols-outlined text-[var(--color-gold)]" aria-hidden="true">church</span>
            </div>
            <div>
              <p className="ui-eyebrow text-[var(--color-gold)]">{ui.cofradiaTitle}</p>
              <h2 className="ui-title ui-title--lg text-white mt-1">{content.cofrade.title}</h2>
              <p className="m-0 mt-2 text-sm text-white/80 font-sans">{ui.cofradiaText}</p>
            </div>
            <Link
              href={getLocalizedPath(lang as Locale, "hemeroteca")}
              className="ui-pill ui-tap no-underline bg-white/10 border-white/25 text-white px-4 justify-center"
            >
              Hemeroteca
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
