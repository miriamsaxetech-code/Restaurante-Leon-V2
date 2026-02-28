import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getRestaurantContent } from "@/content";
import Link from "next/link";
import Image from "next/image";
import { getLocalizedPath } from "@/i18n/routes";
import { getDayMenu } from "@/content/loaders";
import { getMenu } from "@/content/loaders";
import { getPairings } from "@/content/loaders";
import { getDictionary } from "@/i18n/dictionaries";
import { getImageAlt, imageCollections } from "@/content/images";

const HERO_PATH = "/brand/hero-barleon.png";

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
  const pairings = await getPairings();
  const t = dict.home as Record<string, string>;
  const locale = lang as Locale;
  const heroImageSrc = HERO_PATH;
  const includesLine = normalizeIncludesLine(t.includesNote);

  const saboresTitle = locale === "en" ? "Flavours of Andalusia" : locale === "fr" ? "Saveurs d'Andalousie" : "Sabores de Andalucía";
  const saboresSection = menuSections.find((section) => section.title === saboresTitle);
  const saboresItems = (saboresSection?.items ?? []).slice(0, 6);

  const reserveLabel = locale === "en" ? "Reserve a table" : locale === "fr" ? "Réserver une table" : "Reservar mesa";
  const viewFullMenuLabel = t.ctaViewFullMenu ?? (locale === "en" ? "See full menu" : locale === "fr" ? "Voir la carte complète" : "Ver carta completa");
  const granadaWineLine = locale === "en" ? "Recommended Granada wine" : locale === "fr" ? "Vin de Grenade recommandé" : "Vino de Granada recomendado";
  const pairingTitle =
    pairings.labels?.[locale]?.pairingTitle ??
    pairings.labels?.es?.pairingTitle ??
    (locale === "en" ? "We recommend pairing with" : locale === "fr" ? "Nous recommandons" : "Recomendamos acompañar con");

  return (
    <div className="bl-home">
      <div className="bl-home-inner">
        <section className="bl-panel bl-hero-tile" aria-label="Hero">
          <div className="bl-hero-media">
            <Image
              src={heroImageSrc}
              alt={getImageAlt(imageCollections.home.hero, locale)}
              fill
              priority
              quality={75}
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover object-center"
            />
          </div>
          <div className="bl-hero-body">
            <p className="bl-kicker">{locale === "en" ? "Taberna" : locale === "fr" ? "Taverne" : "Taberna"}</p>
            <h1 className="bl-panel-title text-4xl md:text-5xl">Restaurante Bar León</h1>
            <p className="bl-panel-sub">{t.headerSubtitle}</p>
            <div className="bl-divider" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link href="#contacto" className="bl-btn w-full">
                {reserveLabel}
              </Link>
              <Link href={getLocalizedPath(lang as Locale, "menu")} className="bl-btn-outline w-full">
                {t.ctaViewMenu}
              </Link>
            </div>
          </div>
        </section>

        <section id="menu-del-dia" className="bl-panel" aria-labelledby="home-daily-title">
          <div className="bl-row">
            <h2 id="home-daily-title" className="bl-panel-title text-2xl md:text-3xl">
              {t.navDailyMenu ?? t.ctaDailyMenu}
            </h2>
            <div className="bl-price text-2xl md:text-3xl">{formatPriceEUR(dayMenu.priceEUR)}</div>
          </div>
          <p className="bl-panel-sub">
            {dayMenu.label}
            {includesLine ? ` · ${includesLine}` : ""}
          </p>
          <div className="bl-divider" />
          <div className="grid gap-4">
            {dayMenu.sections.map((section, idx) => {
              const items = section.items.slice(0, 2);
              if (items.length === 0) return null;
              return (
                <div key={`${section.title}-${idx}`}>
                  <p className="bl-kicker">{getDayMenuSectionLabel(locale, idx, section.title)}</p>
                  <ul className="m-0 mt-2 p-0 list-none grid gap-1">
                    {items.map((item) => (
                      <li key={item} className="text-base font-semibold">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="bl-note mt-4">{dayMenu.availabilityNote}</p>
        </section>

        <section className="bl-panel" aria-labelledby="home-sabores-title">
          <div className="bl-row">
            <div>
              <p className="bl-kicker">{locale === "en" ? "Editorial" : locale === "fr" ? "Éditorial" : "Editorial"}</p>
              <h2 id="home-sabores-title" className="bl-panel-title text-2xl md:text-3xl">
                {saboresTitle}
              </h2>
            </div>
            <Link href={getLocalizedPath(lang as Locale, "menu")} className="bl-btn-outline whitespace-nowrap">
              {viewFullMenuLabel}
            </Link>
          </div>
          <p className="bl-panel-sub">
            <span className="bl-highlight">{granadaWineLine}</span>
          </p>
          <div className="bl-divider" />
          <div className="grid gap-4">
            {saboresItems.map((item) => {
              const drinkIds = item.recommendedDrinks ?? [];
              const drinkNames = drinkIds
                .map((id) => pairings.drinks?.[id]?.name)
                .filter((name): name is string => Boolean(name));

              return (
                <div key={item.name} className="grid gap-1">
                  <div className="bl-row">
                    <h3 className="m-0 font-display font-bold text-lg md:text-xl leading-snug break-words">{item.name}</h3>
                    {item.price ? <div className="bl-price whitespace-nowrap">{item.price}</div> : null}
                  </div>
                  {item.description ? <p className="m-0 bl-note italic">{item.description}</p> : null}
                  {drinkNames.length ? (
                    <p className="m-0 bl-note">
                      {pairingTitle} {drinkNames.join(" · ")}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        <section id="contacto" className="bl-panel" aria-labelledby="home-contact-title">
          <div className="bl-row">
            <h2 id="home-contact-title" className="bl-panel-title text-2xl md:text-3xl">
              {locale === "en" ? "Contact" : locale === "fr" ? "Contact" : "Contacto"}
            </h2>
            <a href={`tel:${content.contact.phoneHref}`} className="bl-btn whitespace-nowrap">
              Llamar
            </a>
          </div>
          <div className="bl-divider" />
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="bl-kicker">{locale === "en" ? "Address" : locale === "fr" ? "Adresse" : "Dirección"}</p>
              <p className="bl-panel-sub">
                {content.contact.addressLines.join(", ")}, {content.contact.postalCode} {content.contact.city}
              </p>
            </div>
            <div>
              <p className="bl-kicker">{locale === "en" ? "Hours" : locale === "fr" ? "Horaires" : "Horario"}</p>
              <div className="grid gap-1">
                {content.contact.hours.map((row) => (
                  <div key={row.days} className="bl-row">
                    <span className="bl-note">{row.days}</span>
                    <span className="bl-note">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
