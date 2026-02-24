import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getRestaurantContent } from "@/content";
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
      <section className="relative w-full min-h-[80vh] flex items-center justify-center pt-24 pb-12 px-6">
        <div className="absolute inset-0 z-0">
          <img src="/photos/set_20260219_215012.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center max-w-2xl mx-auto flex flex-col items-center">
          <p className="text-white/70 text-sm tracking-widest uppercase mb-4">{content.hero.kicker}</p>
          <h1 className="ui-title text-white text-4xl md:text-6xl tracking-tight mb-4 drop-shadow-xl">
            {content.hero.headline}
          </h1>
          <p className="text-white/85 text-lg md:text-xl mb-10 max-w-lg leading-relaxed whitespace-pre-line">
            {content.hero.subline}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn justify-center px-8 py-3.5 w-full sm:w-auto">
              {t.ctaCarta}
            </Link>
            <a
              href={content.contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn-outline border-white/60 text-white hover:bg-white/10 justify-center px-8 py-3.5 w-full sm:w-auto"
            >
              {t.ctaLlegar}
            </a>
          </div>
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
          <div className="max-w-2xl mx-auto">
            <h2 className="ui-title ui-title--lg text-center mb-2">{dayMenu.label}</h2>
            <p className="text-center text-sm text-[var(--color-ink-muted)] mb-8">{dayMenu.availabilityNote}</p>

            <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 md:p-8 shadow-sm">
              <p className="text-3xl font-display font-bold text-[var(--color-ink)] mb-6">
                {dayMenu.priceEUR.toFixed(2).replace(".", ",")}€
              </p>

              <ul className="space-y-5">
                {dayMenu.sections.map((section, idx) => (
                  <li key={section.title} className="flex gap-3">
                    <span className="material-symbols-outlined text-[var(--color-burgundy)] text-lg shrink-0 mt-0.5" aria-hidden="true">
                      {idx === 0 ? "restaurant" : idx === 1 ? "room_service" : "icecream"}
                    </span>
                    <div>
                      <p className="font-bold text-sm text-[var(--color-ink)]">{section.title}</p>
                      <p className="text-sm text-[var(--color-ink-muted)] leading-snug mt-0.5">{section.items.join(" · ")}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn-outline w-full justify-center mt-8">
                {t.ctaViewFullMenu}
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
              className="group block rounded-xl border border-[var(--color-border)] overflow-hidden hover:shadow-md transition-shadow no-underline"
            >
              <div className="relative h-48">
                <img src="/photos/set_20260219_204144.jpg" alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-[var(--color-ink)] mb-1">{t.sharedPlatesTitle}</h3>
                <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">{t.sharedPlatesBody}</p>
              </div>
            </Link>

            {/* Vinos card */}
            <Link
              href={getLocalizedPath(lang as Locale, "vinos")}
              className="group block rounded-xl border border-[var(--color-border)] overflow-hidden hover:shadow-md transition-shadow no-underline"
            >
              <div className="relative h-48">
                <img src="/photos/set_20260219_203604.jpg" alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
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
