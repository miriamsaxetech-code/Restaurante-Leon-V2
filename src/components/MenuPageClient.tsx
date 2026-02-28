"use client";

import { useDeferredValue, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { DayMenuJSON, RestaurantContent, V1MenuSection, V1MenuItem } from "@/content/schema";
import { getImageAlt, getImageAsset, imageCollections } from "@/content/images";
import type { PairingsJSON } from "@/content/loaders";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { EditorialPage } from "@/components/editorial/EditorialPage";

type Dict = {
  menu: {
    title: string;
    search: string;
    chips: Record<string, string>;
    especialidadesTitle: string;
    dailyMenuTitle: string;
    reviewsTitle: string;
    contextoTitle: string;
    contextoToggle: string;
    noResults: string;
    filterAll?: string;
    filterSectionsAria?: string;
    ingredientsLabel?: string;
    pricesAria?: string;
  };
  [key: string]: unknown;
};

export function MenuPageClient({
  dict,
  content,
  lang,
  menuSections,
  dayMenu,
  uiLabels,
  pairings,
  showDailyMenu = true,
}: {
  dict: Dict;
  content: RestaurantContent;
  lang: Locale;
  menuSections: V1MenuSection[];
  dayMenu: DayMenuJSON;
  uiLabels: Record<string, string>;
  pairings?: PairingsJSON;
  showDailyMenu?: boolean;
}) {
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const menuDict = dict.menu;
  const deferredQuery = useDeferredValue(query);

  const normalizedQuery = deferredQuery.toLowerCase().trim();
  const sectionChips = menuSections.map((section) => ({
    key: slugify(section.title),
    label: section.title,
  }));

  const filteredSections = menuSections
    .map((section) => ({ ...section, key: slugify(section.title) }))
    .filter((section) => (activeChip ? section.key === activeChip : true))
    .map((section) => {
      if (!normalizedQuery) return section;

      const items = section.items.filter((item) => {
        const haystack = [
          item.name,
          item.description ?? "",
          item.ingredients ?? "",
          item.price ?? "",
          item.prices?.media ?? "",
          item.prices?.racion ?? "",
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(normalizedQuery);
      });

      return { ...section, items };
    })
    .filter((section) => section.items.length > 0);

  function handleChip(key: string) {
    const next = activeChip === key ? null : key;
    setActiveChip(next);
    setQuery("");
    if (next) {
      const el = document.getElementById(`section-${next}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const avgRating = content.reviews.length
    ? content.reviews.reduce((sum, r) => sum + r.rating, 0) / content.reviews.length
    : content.seo.rating;
  const menuHero = getImageAsset(imageCollections.menu.hero);

  const pairingLabels = pairings?.labels[lang] ?? pairings?.labels.es;

  return (
    <EditorialPage className="w-full" containerClassName="ed-rhythm">
      <div className="pb-16">
        <Section wide flushTop className="pt-4 md:pt-6">
        <div className="relative w-full aspect-[4/5] md:aspect-video overflow-hidden mb-6 lg:mb-8">
          <Image
            src={menuHero.src}
            alt={getImageAlt(imageCollections.menu.hero, lang)}
            fill
            sizes="(max-width: 767px) 100vw, 80rem"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/45 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-end max-w-2xl mx-auto px-4 md:px-8 pb-4 md:pb-8 text-center z-10">
            <p className="ui-eyebrow text-white/80">{menuDict.title}</p>
            <h1 className="ui-title ui-title--xl text-white mt-1">
              {menuDict.title}
            </h1>
            <p className="m-0 mt-3 text-sm md:text-base text-white/90 font-sans max-w-md">
              {content.barGranada.body}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/90">
              <span className="ui-tag border-white/20 bg-white/10 text-white">
                {avgRating.toFixed(1)} / 5 · {(content.reviews.length || content.seo.reviewCount)} {getMenuLocaleText(lang).reviews}
              </span>
            </div>
          </div>
        </div>
      </Section>

      <Section flushTop tight className="pt-0" containerClassName="pt-2 md:pt-4">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)]">
          <div className="space-y-4 lg:space-y-5">
            <Card tone="surface" className="sm:p-5">
              <input
                type="search"
                className="ui-search mb-4"
                placeholder={menuDict.search}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveChip(null);
                }}
                aria-label={menuDict.search}
              />
              <label htmlFor="menu-section-filter" className="ui-copy text-xs uppercase tracking-[0.12em]">
                {menuDict.title}
              </label>
              <select
                id="menu-section-filter"
                className="ui-search mt-2"
                value={activeChip ?? ""}
                onChange={(e) => {
                  const next = e.target.value;
                  if (!next) {
                    setActiveChip(null);
                    return;
                  }
                  handleChip(next);
                }}
                aria-label={menuDict.filterSectionsAria ?? uiLabels.filterSections ?? "Filter sections"}
              >
                <option value="">{menuDict.filterAll ?? uiLabels.vinosFilterAll ?? getMenuLocaleText(lang).all}</option>
                {sectionChips.map((chip) => (
                  <option key={chip.key} value={chip.key}>
                    {chip.label}
                  </option>
                ))}
              </select>
            </Card>

            {showDailyMenu ? (
              <Card tone="surface" className="p-5 border border-[var(--color-border)]">
                <p className="ui-eyebrow">{menuDict.dailyMenuTitle}</p>
                <h2 id="menu-daily" className="ui-title ui-title--md mt-1">
                  {dayMenu.label}
                </h2>
                <p className="text-[var(--color-burgundy)] font-black text-3xl md:text-4xl tracking-tight mt-2">
                  {dayMenu.priceEUR.toFixed(2).replace(".", ",")} €
                </p>
                <p className="ui-copy text-sm mt-2">{dayMenu.availabilityNote}</p>
                {dayMenu.includes?.length ? (
                  <p className="ui-copy text-xs mt-2">{dayMenu.includes.join(" · ")}</p>
                ) : null}
                <div className="mt-4 space-y-3">
                  {dayMenu.sections.map((section) => (
                    <DailyBlock key={section.title} title={section.title} items={section.items} />
                  ))}
                </div>
              </Card>
            ) : null}
          </div>

          <div className="space-y-8">
            {filteredSections.length === 0 ? (
              <p className="ui-copy py-12 text-center">{menuDict.noResults}</p>
            ) : null}

            {filteredSections.map((section) => (
              <section key={section.key} id={`section-${section.key}`} aria-labelledby={`heading-${section.key}`}>
                <div className="ui-section-heading">
                  <p className="ui-eyebrow">{menuDict.title}</p>
                  <h2 id={`heading-${section.key}`} className="ui-title ui-title--lg text-[var(--color-burgundy)]">
                    {section.title}
                  </h2>
                  <div className="rule" />
                </div>
                <ul className="m-0 list-none space-y-3 p-0">
                  {section.items.map((item) => (
                    <li key={`${section.key}-${item.name}`}>
                      <MenuItemRow
                        item={item}
                        lang={lang}
                        menuDict={menuDict}
                        uiLabels={uiLabels}
                        pairings={pairings}
                        pairingLabels={pairingLabels}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
        </Section>
      </div>
    </EditorialPage>
  );
}

function DailyBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="ui-copy text-xs uppercase tracking-[0.12em]">{title}</p>
      <p className="m-0 mt-1 font-semibold text-[var(--color-ink)] break-words">{items.join(" · ")}</p>
    </div>
  );
}

const TYPE_ICONS: Record<string, string> = {
  vino: "\uD83C\uDF77",
  generoso: "\uD83E\uDD43",
  cerveza: "\uD83C\uDF7A",
  vermut: "\uD83C\uDF78",
};

function MenuItemRow({
  item,
  lang,
  menuDict,
  uiLabels,
  pairings,
  pairingLabels,
}: Readonly<{
  item: V1MenuItem;
  lang: Locale;
  menuDict: Dict["menu"];
  uiLabels: Record<string, string>;
  pairings?: PairingsJSON;
  pairingLabels?: Record<string, string>;
}>) {
  const prices = getPriceLines(item, uiLabels);
  const pairingEntry = pairings?.pairings[item.name];
  const drinkIds = item.recommendedDrinks?.length
    ? item.recommendedDrinks
    : pairingEntry?.recommendations;
  const hasPairing = Boolean(drinkIds && drinkIds.length > 0);

  return (
    <article className="ui-menu-row group">
      <div className="flex-1 min-w-0">
        <h3 className="m-0 text-xl font-display font-bold text-[var(--color-ink)] group-hover:text-[var(--color-burgundy)] transition-colors break-words">
          {item.name}
        </h3>

        {item.description ? (
          <p className="ui-copy text-sm leading-snug italic opacity-90 mt-1">
            {formatMenuText(item.description, "description", uiLabels)}
          </p>
        ) : null}

        {item.explain ? (
          <p className="ui-copy text-sm leading-snug mt-1 opacity-90">
            {formatMenuText(item.explain, "description", uiLabels)}
          </p>
        ) : null}

        {item.ingredients ? (
          <p className="ui-copy text-sm mt-2">
            <strong className="font-semibold text-[var(--color-ink-muted)] opacity-80">{menuDict.ingredientsLabel ?? uiLabels.menuIngredients ?? menuA11yText(lang).ingredientsLabel}:</strong> {formatMenuText(item.ingredients, "ingredients", uiLabels)}
          </p>
        ) : null}

        {item.allergens?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5 items-center">
            {item.allergens.map((code) => (
              <span key={`${item.name}-${code}`} className="ui-tag" data-tone="accent" title={getAllergenLabels(lang).long[code] ?? code}>
                {getAllergenLabels(lang).short[code] ?? code}
              </span>
            ))}
          </div>
        ) : null}

        {hasPairing && pairings && pairingLabels && drinkIds ? (
          <details className="mt-3 border border-[var(--color-border)] rounded-sm overflow-hidden">
            <summary className="cursor-pointer list-none px-3 py-2 text-xs font-semibold tracking-wide text-[var(--color-burgundy)] bg-[var(--color-paper-warm)] hover:bg-[var(--color-border)]/30 transition-colors select-none flex items-center gap-2">
              <span className="text-sm" aria-hidden="true">{TYPE_ICONS.vino}</span>
              {pairingLabels.pairingTitle}
            </summary>
            <div className="px-3 py-3 space-y-2 bg-white">
              {drinkIds.map((drinkId) => {
                const drink = pairings.drinks[drinkId];
                if (!drink) return null;
                const typeLabel = pairingLabels[drink.type === "generoso" ? "sherry" : drink.type === "vino" ? "wine" : drink.type === "cerveza" ? "beer" : "vermouth"] ?? drink.type;
                const why = pairingEntry?.why?.[drinkId];
                return (
                  <div key={drinkId} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 py-1.5 border-b border-[var(--color-border)] last:border-0">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-subtle)]">{typeLabel}</span>
                        <span className="font-display font-bold text-sm text-[var(--color-ink)]">{drink.name}</span>
                      </div>
                      <p className="text-xs text-[var(--color-ink-muted)] mt-0.5 leading-relaxed">
                        {drink.notes}
                        {drink.region ? ` · ${drink.region}` : ""}
                      </p>
                      {why ? (
                        <p className="text-xs text-[var(--color-burgundy)] mt-0.5 italic">{why}</p>
                      ) : null}
                    </div>
                     {drink.price ? (
                       <span className="text-sm font-bold text-[var(--color-burgundy)] whitespace-nowrap shrink-0">
                         {drink.price}
                         {drink.serving ? (
                           <span className="text-[0.65rem] font-normal text-[var(--color-ink-subtle)] ml-1">
                             /{pairingLabels[drink.serving] ?? drink.serving}
                           </span>
                         ) : null}
                       </span>
                     ) : null}
                  </div>
                );
              })}
            </div>
          </details>
        ) : null}
      </div>

      <div className="ui-price-stack shrink-0 pt-1 lg:pt-0" aria-label={menuDict.pricesAria ?? menuA11yText(lang).pricesAria}>
        {prices.map((line) => (
          <span key={line.label} className="ui-price-line text-[var(--color-burgundy)]">
            {line.label ? <span className="text-[var(--color-ink-subtle)] mr-1">{line.label}</span> : null}
            <strong className="text-xl">{line.value}</strong>
          </span>
        ))}
      </div>
    </article>
  );
}

const ALLERGEN_TEXT: Record<
  Locale,
  { short: Record<string, string>; long: Record<string, string> }
> = {
  es: {
    short: {
      gluten: "Gluten",
      egg: "Huevo",
      crustacean: "Crustáceo",
      fish: "Pescado",
      milk: "Lácteo",
      nut: "Frutos secos",
      sulphite: "Sulfitos",
      mollusc: "Molusco",
    },
    long: {
      gluten: "Gluten",
      egg: "Huevo",
      crustacean: "Crustáceo",
      fish: "Pescado",
      milk: "Lácteo",
      nut: "Frutos secos",
      sulphite: "Sulfitos",
      mollusc: "Molusco",
    },
  },
  en: {
    short: {
      gluten: "Gluten",
      egg: "Egg",
      crustacean: "Crustacean",
      fish: "Fish",
      milk: "Dairy",
      nut: "Nuts",
      sulphite: "Sulphites",
      mollusc: "Mollusc",
    },
    long: {
      gluten: "Gluten",
      egg: "Egg",
      crustacean: "Crustacean",
      fish: "Fish",
      milk: "Milk",
      nut: "Tree nuts",
      sulphite: "Sulphites",
      mollusc: "Mollusc",
    },
  },
  fr: {
    short: {
      gluten: "Gluten",
      egg: "Oeuf",
      crustacean: "Crustacé",
      fish: "Poisson",
      milk: "Lait",
      nut: "Fruits secs",
      sulphite: "Sulfites",
      mollusc: "Mollusque",
    },
    long: {
      gluten: "Gluten",
      egg: "Oeuf",
      crustacean: "Crustacé",
      fish: "Poisson",
      milk: "Lait",
      nut: "Fruits à coque",
      sulphite: "Sulfites",
      mollusc: "Mollusque",
    },
  },
};

function getMenuLocaleText(lang: Locale) {
  if (lang === "en") {
    return {
      all: "All",
      reviews: "reviews",
      firstCourses: "First courses",
      mainCourses: "Main courses",
      dessertCoffee: "Dessert / Coffee",
    };
  }

  if (lang === "fr") {
    return {
      all: "Tous",
      reviews: "avis",
      firstCourses: "Entrées",
      mainCourses: "Plats",
      dessertCoffee: "Dessert / Café",
    };
  }

  return {
    all: "Todas",
    reviews: "reseñas",
    firstCourses: "Primeros",
    mainCourses: "Segundos",
    dessertCoffee: "Postre / Café",
  };
}

function menuA11yText(lang: Locale) {
  if (lang === "en") return { filterSections: "Filter sections", ingredientsLabel: "Ingredients", pricesAria: "Prices" };
  if (lang === "fr") return { filterSections: "Filtrer les sections", ingredientsLabel: "Ingrédients", pricesAria: "Prix" };
  return { filterSections: "Filtrar secciones", ingredientsLabel: "Ingredientes", pricesAria: "Precios" };
}

function getAllergenLabels(lang: Locale) {
  return ALLERGEN_TEXT[lang];
}

function getPriceLines(item: V1MenuItem, uiLabels: Record<string, string>) {
  if (item.prices) {
    return [
      item.prices.media
        ? { label: uiLabels.menuMedia ?? "Media", value: item.prices.media }
        : null,
      item.prices.racion
        ? { label: uiLabels.menuRacion ?? "Ración", value: item.prices.racion }
        : null,
      item.prices.botella ? { label: uiLabels.vinosPrecio ?? "Botella", value: item.prices.botella } : null,
    ].filter((line): line is { label: string; value: string } => Boolean(line));
  }

  if (item.price) return [{ label: "", value: item.price }];

  if (item.price_unit) return [{ label: "", value: item.price_unit }];

  return [{ label: "", value: "—" }];
}

function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatMenuText(text: string, kind: "description" | "ingredients", uiLabels: Record<string, string>) {
  if (!isSpanishLabels(uiLabels)) return text;
  return text.replace(/\baceite de oliva\b/gi, "AOVE");
}

function isSpanishLabels(uiLabels: Record<string, string>) {
  return (uiLabels.menuMedia ?? "").toLowerCase() === "media";
}
