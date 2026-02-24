import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getRestaurantContent } from "@/content";
import Image from "next/image";
import Link from "next/link";
import { getLocalizedPath } from "@/i18n/routes";
import { getDayMenu } from "@/content/loaders";
import { getDictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/ui/Container";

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

/** Truncate text at word boundary, append ellipsis */
function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.lastIndexOf(" ", max);
  return text.slice(0, cut > 0 ? cut : max) + "…";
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

  return (
    <div className="flex flex-col w-full bg-[var(--color-paper)]">

      {/* ── A) HERO ──────────────────────────────────────────── */}
      <section className="relative w-full min-h-[72vh] flex items-center justify-center pt-24 pb-12 px-6">
        <div className="absolute inset-0 z-0">
          <Image
            src="/photos/optimized/bar-leon-granada-hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_15%]"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="flex flex-col items-center mb-8">
            <span className="text-2xl md:text-3xl font-display italic text-white/90 drop-shadow-lg mb-2">Restaurante Bar</span>
            <h1 className="ui-title text-white text-7xl md:text-[9rem] leading-[0.8] tracking-tight drop-shadow-2xl uppercase">
              LEÓN
            </h1>
          </div>
          <p className="mx-auto max-w-2xl text-white/90 text-base md:text-xl leading-relaxed font-medium">
            {content.hero.subline}
          </p>
        </div>
      </section>

      {/* ── IDENTITY BLOCK ──────────────────────────────────── */}
      <section className="ui-section">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="ui-title ui-title--lg mb-6">{content.barGranada.title}</h2>
            <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed whitespace-pre-line">
              {content.barGranada.body}
            </p>
          </div>
        </Container>
      </section>

      {/* ── B) MENÚ DEL DÍA ─────────────────────────────────── */}
      <section className="ui-section bg-[var(--color-paper-warm)]">
        <Container>
          <div className="max-w-2xl mx-auto border-y border-[var(--color-border)] py-8 md:py-10">
            <h2 className="ui-title ui-title--lg text-center">{dayMenu.label}</h2>
            <p className="text-center text-sm text-[var(--color-ink-muted)] mt-2">{dayMenu.availabilityNote}</p>
            {dayMenu.includes?.length ? (
              <p className="text-center text-xs uppercase tracking-[0.12em] text-[var(--color-ink-subtle)] mt-3">
                {dayMenu.includes.join(" · ")}
              </p>
            ) : null}

            <p className="text-center font-display text-[3rem] md:text-[3.75rem] leading-none text-[var(--color-ink)] mt-6">
              {dayMenu.priceEUR.toFixed(2).replace(".", ",")} €
            </p>

            <div className="mt-8 space-y-6">
              {dayMenu.sections.map((section) => (
                <div key={section.title} className="text-center">
                  <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-burgundy)]">{section.title}</p>
                  <p className="mt-2 text-[var(--color-ink-muted)] leading-relaxed">{section.items.join(" · ")}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link href={getLocalizedPath(lang as Locale, "menu")} className="text-sm font-medium text-[var(--color-burgundy)] hover:underline">
                {t.ctaViewFullMenu} →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── C) CONVERSION ROW ────────────────────────────────── */}
      <section className="ui-section">
        <Container>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Raciones card */}
            <Link
              href={getLocalizedPath(lang as Locale, "menu")}
              className="group block rounded-md border border-[var(--color-border)] overflow-hidden no-underline"
            >
              <div className="relative h-48">
                <Image
                  src="/photos/optimized/raciones-tipicas-granada.webp"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-[var(--color-ink)] mb-1">{t.sharedPlatesTitle}</h3>
                <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">{t.sharedPlatesBody}</p>
              </div>
            </Link>

            {/* Vinos card */}
            <Link
              href={getLocalizedPath(lang as Locale, "vinos")}
              className="group block rounded-md border border-[var(--color-border)] overflow-hidden no-underline"
            >
              <div className="relative h-48">
                <Image
                  src="/photos/optimized/vinos-bodega-granada.webp"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-[var(--color-ink)] mb-1">{t.recommendedWinesTitle}</h3>
                <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">{t.recommendedWinesBody}</p>
              </div>
            </Link>
          </div>
        </Container>
      </section>

      {/* ── Herencia + Cofrade teasers ───────────────────────── */}
      <section className="ui-section bg-[var(--color-paper-warm)]">
        <Container>
          <div className="max-w-2xl mx-auto space-y-8">
            <div>
              <h3 className="font-bold text-base text-[var(--color-ink)] mb-2">{content.herencia.title}</h3>
              <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                {truncate(content.herencia.body, 260)}
              </p>
              <Link href={`/${lang}/historia`} className="inline-block text-sm font-medium text-[var(--color-burgundy)] mt-2 hover:underline">
                {t.readHistory} →
              </Link>
            </div>
            <div>
              <h3 className="font-bold text-base text-[var(--color-ink)] mb-2">{content.cofrade.title}</h3>
              <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                {truncate(content.cofrade.body, 200)}
              </p>
              <Link href={getLocalizedPath(lang as Locale, "hemeroteca")} className="inline-block text-sm font-medium text-[var(--color-burgundy)] mt-2 hover:underline">
                {t.readCofrade} →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── D) INFO ÚTIL ─────────────────────────────────────── */}
      <section className="ui-section">
        <Container>
          <div className="max-w-2xl mx-auto">
            <h2 className="ui-title ui-title--lg text-center mb-8">{t.infoTitle}</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Hours */}
              <div>
                <table className="w-full text-sm">
                  <tbody>
                    {content.contact.hours.map((row) => (
                      <tr key={row.days} className="border-b border-[var(--color-border)] last:border-0">
                        <td className="py-2 font-medium text-[var(--color-ink)]">{row.days}</td>
                        <td className="py-2 text-right text-[var(--color-ink-muted)]">{row.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Address + actions */}
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-[var(--color-ink)]">{content.contact.addressLines.join(", ")}</p>
                  <p className="text-sm text-[var(--color-ink-muted)]">{content.contact.postalCode} {content.contact.city}</p>
                </div>
                <div className="flex gap-3">
                  <a
                    href={`tel:${content.contact.phoneHref}`}
                    className="ui-btn-outline justify-center flex-1 py-2.5 text-sm"
                  >
                    {content.contact.phoneDisplay}
                  </a>
                  <a
                    href={content.contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-btn justify-center flex-1 py-2.5 text-sm"
                  >
                    {t.ctaLlegar}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
