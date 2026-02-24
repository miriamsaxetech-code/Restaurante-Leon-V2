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
            style={{ backgroundImage: 'url("/photos/set_20260219_204142.jpg")' }}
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

          <Card tone="panel" className="ui-page-lead">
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
              <a
                href={content.contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-btn-outline justify-center text-center no-underline"
              >
                {ui.heroCtaDirecciones}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <Card tone="surface" className="p-4">
                <p className="ui-eyebrow">{home.dailyMenuTitle}</p>
                <p className="ui-title ui-title--md mt-1">{dayMenu.label}</p>
                <p className="ui-copy text-sm mt-2">{dayMenu.availabilityNote}</p>
                {dayMenu.includes?.length ? (
                  <p className="ui-copy text-xs mt-2">{dayMenu.includes.join(" · ")}</p>
                ) : null}
              </Card>
              <Card tone="surface" className="p-4">
                <p className="ui-eyebrow">{home.reviewsTitle}</p>
                <p className="ui-title ui-title--md mt-1">
                  {avgRating.toFixed(1)} <span className="text-base font-sans font-semibold text-[var(--color-ink-muted)]">{home.reviewsRating}</span>
                </p>
                <p className="ui-copy text-sm mt-2">
                  {content.google.reviewCount ?? reviewCount} {home.reviewsCount}
                </p>
              </Card>
            </div>
          </Card>
        </div>
      </Section>

      <Section wide tight>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Card tone="surface" className="p-5 sm:p-6">
            <p className="ui-eyebrow">{home.especialidadesTitle}</p>
            <h2 className="ui-title ui-title--lg mt-1">{homeSkeletonText(lang as Locale).sharedPlatesTitle}</h2>
            <p className="ui-copy mt-3">{content.herencia.body}</p>
            <ul className="m-0 mt-4 list-none space-y-2 p-0">
              {content.menu.especialidades.slice(0, 4).map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-3 border-b border-[var(--color-border)] pb-2 last:border-b-0">
                  <span className="font-semibold text-[var(--color-ink)]">{item.name}</span>
                  {item.since ? <span className="ui-eyebrow whitespace-nowrap">{home.especialidadesSince} {item.since}</span> : null}
                </li>
              ))}
            </ul>
            <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn mt-4 no-underline">
              {home.ctaCarta}
            </Link>
          </Card>

          <Card tone="surface" className="p-5 sm:p-6">
            <p className="ui-eyebrow">{ui.vinos}</p>
            <h2 className="ui-title ui-title--lg mt-1">{homeSkeletonText(lang as Locale).winesTitle}</h2>
            <p className="ui-copy mt-3">{homeSkeletonText(lang as Locale).winesBody}</p>
            <Link href={getLocalizedPath(lang as Locale, "vinos")} className="ui-btn-outline mt-4 no-underline justify-center">
              {ui.vinosTitle}
            </Link>
          </Card>
        </div>
      </Section>

      <Section tight>
        <Card tone="warm" className="p-5 sm:p-6 border border-[var(--color-border)]">
          <div className="grid gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] md:items-start">
            <div>
              <p className="ui-eyebrow">{homeSkeletonText(lang as Locale).usefulInfoKicker}</p>
              <h2 className="ui-title ui-title--lg mt-1">{homeSkeletonText(lang as Locale).usefulInfoTitle}</h2>
              <p className="ui-copy mt-3">{content.contact.address}</p>
            </div>
            <div className="space-y-2">
              <p className="ui-copy text-xs uppercase tracking-[0.12em]">{homeSkeletonText(lang as Locale).hoursLabel}</p>
              <ul className="m-0 list-none space-y-1 p-0">
                {content.contact.hours.map((slot) => (
                  <li key={slot.days} className="flex items-start justify-between gap-3 text-sm">
                    <span className="font-semibold text-[var(--color-ink)]">{slot.days}</span>
                    <span className="text-right text-[var(--color-ink-muted)]">{slot.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-2 md:min-w-[10.5rem]">
              <a href={`tel:${content.contact.phoneHref}`} className="ui-btn no-underline justify-center">
                {ui.heroCtaLlamar}
              </a>
              <a
                href={content.contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-btn-outline no-underline justify-center"
              >
                {ui.heroCtaDirecciones}
              </a>
            </div>
          </div>
        </Card>
      </Section>
    </div>
  );
}

function homeSkeletonText(lang: Locale) {
  if (lang === "en") {
    return {
      sharedPlatesTitle: "Plates to share",
      winesTitle: "Recommended wines",
      winesBody: "A short, clear wine list with local bottles, classic Rioja and sherry styles designed to pair with raciones and offal dishes.",
      usefulInfoKicker: "Useful info",
      usefulInfoTitle: "Hours, address and call",
      hoursLabel: "Hours",
    };
  }
  if (lang === "fr") {
    return {
      sharedPlatesTitle: "Plats à partager",
      winesTitle: "Vins recommandés",
      winesBody: "Une carte courte et claire avec vins de Grenade, classiques de Rioja et généreux pour accompagner rations et plats de tradition.",
      usefulInfoKicker: "Infos utiles",
      usefulInfoTitle: "Horaires, adresse et appel",
      hoursLabel: "Horaires",
    };
  }
  return {
    sharedPlatesTitle: "Raciones para compartir",
    winesTitle: "Vinos recomendados",
    winesBody: "Una carta corta y clara, con vinos de Granada, clásicos de Rioja y generosos para acompañar raciones y cocina tradicional.",
    usefulInfoKicker: "Info útil",
    usefulInfoTitle: "Horarios, dirección y llamada",
    hoursLabel: "Horario",
  };
}
