import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import { GalleryGrid } from "@/components/GalleryGrid";
import Image from "next/image";
import Link from "next/link";
import { getLocalizedPath } from "@/i18n/routes";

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
  const home = dict.home;

  const avgRating =
    content.reviews.reduce((sum, r) => sum + r.rating, 0) /
    content.reviews.length;
  const reviewCount = content.reviews.length;

  return (
    <>
      {/* Hero */}
      <section className="ui-hero">
        <div className="ui-container" style={{ display: "grid", gap: "1.25rem" }}>
          <p className="ui-kicker">{content.hero.kicker}</p>
          <h1 className="ui-heading-1">{content.hero.headline}</h1>
          <p style={{ margin: 0, color: "var(--color-ink-muted)", maxWidth: "40rem" }}>
            {content.hero.subline}
          </p>
          <Image
            src="/images/hero.jpg"
            alt="Interior de Restaurante Bar León"
            width={884}
            height={1586}
            priority
            unoptimized
            sizes="(max-width: 767px) calc(100vw - 2rem), 28rem"
            style={{
              width: "100%",
              maxWidth: "28rem",
              height: "auto",
              borderRadius: "0.5rem",
              border: "1px solid var(--color-border)",
              objectFit: "cover",
            }}
          />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginTop: "0.5rem",
            }}
          >
            <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn">
              {home.ctaCarta}
            </Link>
            <a
              href={`tel:${content.contact.phone.replace(/\s/g, "")}`}
              className="ui-btn-outline"
            >
              {home.ctaLlamar}
            </a>
            <a
              href={content.contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn-outline"
            >
              {home.ctaLlegar}
            </a>
          </div>
        </div>
      </section>

      <div className="ui-container" style={{ display: "grid", gap: "var(--section-gap)" }}>
        {/* Especialidades históricas (max 6) */}
        <section className="ui-section" style={{ paddingBottom: 0 }} aria-labelledby="home-especialidades">
          <h2 id="home-especialidades" className="ui-heading-2" style={{ marginBottom: "1.25rem" }}>
            {home.especialidadesTitle}
          </h2>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "1rem" }}>
            {content.menu.especialidades.slice(0, 6).map((esp) => (
              <li
                key={esp.name}
                className="ui-card"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: "0.5rem",
                  alignItems: "start",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{esp.name}</div>
                  <div className="ui-muted">{esp.description}</div>
                </div>
                {esp.since && (
                  <div className="ui-subtle" style={{ whiteSpace: "nowrap" }}>
                    {home.especialidadesSince} {esp.since}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Menú del día compact */}
        <section aria-labelledby="home-daily">
          <h2 id="home-daily" className="ui-heading-2" style={{ marginBottom: "1rem" }}>
            {home.dailyMenuTitle}
          </h2>
          <div className="ui-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "0.75rem",
              }}
            >
              <span style={{ fontWeight: 600 }}>{content.menu.dailyMenu.label}</span>
              <span style={{ fontWeight: 700, fontSize: "var(--text-lg)" }}>
                {content.menu.dailyMenu.priceEUR.toFixed(2)} €
              </span>
            </div>
            <p className="ui-muted" style={{ margin: "0 0 0.75rem" }}>
              {content.menu.dailyMenu.availabilityNote}
            </p>
            <div className="ui-muted" style={{ display: "grid", gap: "0.25rem" }}>
              <div>{content.menu.dailyMenu.firstCourses.join(" · ")}</div>
              <div>{content.menu.dailyMenu.mainCourses.join(" · ")}</div>
              <div>{content.menu.dailyMenu.dessertOrCoffee.join(" · ")}</div>
            </div>
          </div>
        </section>

        {/* Un bar en Granada — educational positioning */}
        <section aria-labelledby="home-bar-granada">
          <h2 id="home-bar-granada" className="ui-heading-2" style={{ marginBottom: "1rem" }}>
            {content.barGranada.title}
          </h2>
          <p style={{ margin: 0, maxWidth: "48rem", lineHeight: "var(--lh-body)" }}>
            {content.barGranada.body}
          </p>
        </section>

        {/* Herencia familiar */}
        <section aria-labelledby="home-herencia">
          <h2 id="home-herencia" className="ui-heading-2" style={{ marginBottom: "1rem" }}>
            {content.herencia.title}
          </h2>
          <p style={{ margin: 0, maxWidth: "48rem", lineHeight: "var(--lh-body)" }}>
            {content.herencia.body}
          </p>
        </section>

        {/* Tradición cofrade */}
        <section aria-labelledby="home-cofrade" className="ui-card">
          <h2 id="home-cofrade" className="ui-heading-3" style={{ marginBottom: "0.75rem" }}>
            {content.cofrade.title}
          </h2>
          <p className="ui-muted" style={{ margin: 0, lineHeight: "var(--lh-body)" }}>
            {content.cofrade.body}
          </p>
        </section>

        {/* Google Reviews — compact: rating + count + link */}
        <section aria-labelledby="home-reviews">
          <h2 id="home-reviews" className="ui-heading-2" style={{ marginBottom: "1rem" }}>
            {home.reviewsSubtitle}
          </h2>
          <div className="ui-card" style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Stars rating={Math.round(avgRating)} />
              <span style={{ fontWeight: 700, fontSize: "var(--text-lg)" }}>
                {avgRating.toFixed(1)}
              </span>
              <span className="ui-muted">{home.reviewsRating}</span>
            </div>
            <span className="ui-muted">
              {reviewCount} {home.reviewsCount}
            </span>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.contact.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--color-burgundy)",
                fontSize: "var(--text-sm)",
                fontWeight: 500,
              }}
            >
              {home.reviewsLink} →
            </a>
          </div>
        </section>

        {/* Gallery preview (4 items) */}
        <section aria-labelledby="home-gallery">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: "1rem",
            }}
          >
            <h2 id="home-gallery" className="ui-heading-2">
              {home.galleryTitle}
            </h2>
            <Link
              href={getLocalizedPath(lang as Locale, "gallery")}
              style={{ color: "var(--color-burgundy)", fontSize: "var(--text-sm)" }}
            >
              {home.galleryViewAll}
            </Link>
          </div>
          <GalleryGrid items={content.gallery.images} limit={4} />
        </section>

        {/* Bottom spacer for last section */}
        <div style={{ paddingBottom: "1rem" }} />
      </div>
    </>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? "ui-star" : "ui-star--empty"}>
          ★
        </span>
      ))}
    </span>
  );
}
