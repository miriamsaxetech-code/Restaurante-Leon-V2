"use client";

import { useDeferredValue, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { RestaurantContent, V1MenuSection, V1MenuItem } from "@/content/schema";
import { getImageAlt, getImageAsset, imageCollections } from "@/content/images";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { EditorialPage } from "@/components/editorial/EditorialPage";

type BeersDict = {
  cervezas: {
    title: string;
    heroTitle?: string;
    subtitle?: string;
    searchAriaLabel?: string;
    searchPlaceholder?: string;
    filterAll?: string;
    filterSectionsAria?: string;
  };
  [key: string]: unknown;
};

export function BeersPageClient({
  lang,
  dict,
  sections,
  uiLabels,
  content,
}: Readonly<{
  lang: Locale;
  dict: BeersDict;
  sections: V1MenuSection[];
  uiLabels: Record<string, string>;
  content: RestaurantContent;
}>) {
  const beersDict = dict.cervezas;
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query).trim().toLowerCase();

  const chips = sections.map((section) => ({ key: slugify(section.title), label: section.title }));
  const filteredSections = sections
    .map((section) => ({ ...section, key: slugify(section.title) }))
    .filter((section) => (activeChip ? section.key === activeChip : true))
    .map((section) => {
      if (!deferredQuery) return section;
      const items = section.items.filter((item) => {
        const haystack = [
          item.name,
          item.description ?? "",
          item.ingredients ?? "",
          item.price ?? "",
          item.prices?.media ?? "",
          item.prices?.racion ?? "",
          item.prices?.botella ?? "",
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(deferredQuery);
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

  const heroKey = imageCollections.menu.hero;
  const heroImage = getImageAsset(heroKey);

  return (
    <EditorialPage className="w-full" containerClassName="ed-rhythm">
      <div className="pb-16">
        <Section wide flushTop className="pt-4 md:pt-6">
        <div className="relative w-full aspect-[4/5] md:aspect-video overflow-hidden mb-6 lg:mb-8">
          <Image
            src={heroImage.src}
            alt={getImageAlt(heroKey, lang)}
            fill
            sizes="(max-width: 767px) 100vw, 80rem"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/45 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-end max-w-2xl mx-auto px-4 md:px-8 pb-4 md:pb-8 text-center z-10">
            <p className="ui-eyebrow text-white/80">{beersDict.title}</p>
            <h1 className="ui-title ui-title--xl text-white mt-1">
              {beersDict.heroTitle ?? beersDict.title}
            </h1>
            <p className="m-0 mt-3 text-sm md:text-base text-white/90 font-sans max-w-md">
              {beersDict.subtitle ?? content.hero.subline}
            </p>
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
                placeholder={beersDict.searchPlaceholder ?? localBeersText(lang).searchPlaceholder}
                aria-label={beersDict.searchAriaLabel ?? localBeersText(lang).searchLabel}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveChip(null);
                }}
              />
              <label htmlFor="beers-section-filter" className="ui-copy text-xs uppercase tracking-[0.12em]">
                {beersDict.title}
              </label>
              <select
                id="beers-section-filter"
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
                aria-label={beersDict.filterSectionsAria ?? uiLabels.filterSections ?? localBeersText(lang).filterSections}
              >
                <option value="">{beersDict.filterAll ?? localBeersText(lang).all}</option>
                {chips.map((chip) => (
                  <option key={chip.key} value={chip.key}>
                    {chip.label}
                  </option>
                ))}
              </select>
            </Card>
          </div>

          <div className="space-y-10 min-h-[50vh]">
            {filteredSections.length === 0 ? (
              <p className="ui-copy text-center py-12">{localBeersText(lang).noResults}</p>
            ) : null}

            {filteredSections.map((section) => (
              <section key={section.key} id={`section-${section.key}`} aria-labelledby={`heading-${section.key}`}>
                <div className="ui-section-heading">
                  <p className="ui-eyebrow">{beersDict.title}</p>
                  <h2 id={`heading-${section.key}`} className="ui-title ui-title--lg text-[var(--color-burgundy)]">
                    {section.title}
                  </h2>
                  <div className="rule" />
                </div>
                <ul className="m-0 list-none space-y-3 p-0">
                  {section.items.map((item) => (
                    <li key={`${section.key}-${item.name}`}>
                      <DrinkRow item={item} uiLabels={uiLabels} lang={lang} />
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

function DrinkRow({
  item,
  uiLabels,
  lang,
}: Readonly<{ item: V1MenuItem; uiLabels: Record<string, string>; lang: Locale }>) {
  const prices = getPriceLines(item, uiLabels);

  return (
    <article className="ui-menu-row group">
      <div className="flex-1 min-w-0">
        <h3 className="m-0 text-xl font-display font-bold text-[var(--color-ink)] group-hover:text-[var(--color-burgundy)] transition-colors break-words">
          {item.name}
        </h3>

        {item.description ? (
          <p className="ui-copy text-sm leading-snug italic opacity-90 mt-1">{item.description}</p>
        ) : null}

        {item.ingredients ? (
          <p className="ui-copy text-sm mt-2">
            <strong className="font-semibold text-[var(--color-ink-muted)] opacity-80">{localA11y(lang).ingredientsLabel}:</strong> {item.ingredients}
          </p>
        ) : null}
      </div>

      <div className="ui-price-stack shrink-0 pt-1 lg:pt-0" aria-label={localA11y(lang).pricesAria}>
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

function getPriceLines(item: V1MenuItem, uiLabels: Record<string, string>) {
  if (item.prices) {
    return [
      item.prices.media ? { label: uiLabels.menuMedia ?? "Media", value: item.prices.media } : null,
      item.prices.racion ? { label: uiLabels.menuRacion ?? "Ración", value: item.prices.racion } : null,
      item.prices.botella ? { label: uiLabels.vinosPrecio ?? "Botella", value: item.prices.botella } : null,
    ].filter((line): line is { label: string; value: string } => Boolean(line));
  }

  if (item.price) return [{ label: "", value: item.price }];

  if (item.price_unit) return [{ label: "", value: item.price_unit }];
  return [{ label: "", value: "—" }];
}

function localBeersText(lang: Locale) {
  if (lang === "en") {
    return {
      all: "All",
      filterSections: "Filter sections",
      searchLabel: "Search beers",
      searchPlaceholder: "Search drink",
      noResults: "No results for this search.",
    };
  }
  if (lang === "fr") {
    return {
      all: "Tous",
      filterSections: "Filtrer les sections",
      searchLabel: "Rechercher des bières",
      searchPlaceholder: "Rechercher une boisson",
      noResults: "Aucun résultat pour cette recherche.",
    };
  }
  return {
    all: "Todas",
    filterSections: "Filtrar secciones",
    searchLabel: "Buscar cervezas",
    searchPlaceholder: "Buscar bebida",
    noResults: "Sin resultados para esta búsqueda.",
  };
}

function localA11y(lang: Locale) {
  if (lang === "en") return { ingredientsLabel: "Ingredients", pricesAria: "Prices" };
  if (lang === "fr") return { ingredientsLabel: "Ingrédients", pricesAria: "Prix" };
  return { ingredientsLabel: "Ingredientes", pricesAria: "Precios" };
}

function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
