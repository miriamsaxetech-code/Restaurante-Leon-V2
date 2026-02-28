"use client";

import { useDeferredValue, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { RestaurantContent, WineCategory } from "@/content/schema";
import { getImageAlt, getImageAsset, imageCollections } from "@/content/images";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { EditorialPage } from "@/components/editorial/EditorialPage";

type WinesDict = {
  vinos: {
    title: string;
    heroTitle?: string;
    filtersLabel?: string;
    searchAriaLabel?: string;
    searchPlaceholder?: string;
  };
  [key: string]: unknown;
};

type WineTypeFilter = "all" | "tinto" | "blanco" | "generoso";

export function WinesPageClient({
  lang,
  dict,
  wines,
  uiLabels,
  content,
}: Readonly<{
  lang: Locale;
  dict: WinesDict;
  wines: WineCategory[];
  uiLabels: Record<string, string>;
  content: RestaurantContent;
}>) {
  const [filter, setFilter] = useState<WineTypeFilter>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query).trim().toLowerCase();

  const visibleCategories = wines
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        if (filter !== "all" && item.type !== filter) return false;
        if (!deferredQuery) return true;

        return [item.name, item.region ?? "", item.grape ?? "", item.note ?? "", item.pairing ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(deferredQuery);
      }),
    }))
    .filter((category) => category.items.length > 0);

  const filterButtons: Array<{ key: WineTypeFilter; label: string }> = [
    { key: "all", label: uiLabels.vinosFilterAll ?? localWineText(lang).all },
    { key: "tinto", label: uiLabels.vinosFilterTinto ?? localWineText(lang).tinto },
    { key: "blanco", label: uiLabels.vinosFilterBlanco ?? localWineText(lang).blanco },
    { key: "generoso", label: uiLabels.vinosFilterGeneroso ?? localWineText(lang).generoso },
  ];
  const vinosDict = dict.vinos;
  const winesHero = getImageAsset(imageCollections.wines.hero);

  return (
    <EditorialPage className="w-full" containerClassName="ed-rhythm">
      <div className="pb-16">
        {/* Hero Section */}
        <Section wide flushTop className="pt-4 md:pt-6">
        <div className="relative w-full aspect-[4/5] md:aspect-video overflow-hidden mb-6 lg:mb-8">
          <Image
            src={winesHero.src}
            alt={getImageAlt(imageCollections.wines.hero, lang)}
            fill
            sizes="(max-width: 767px) 100vw, 80rem"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/45 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-end max-w-2xl mx-auto px-4 md:px-8 pb-4 md:pb-8 text-center z-10">
            <p className="ui-eyebrow text-[var(--color-gold)]">{uiLabels.vinos ?? vinosDict.title}</p>
            <h1 className="ui-title ui-title--xl text-white mt-2 leading-none drop-shadow-md">
              {vinosDict.heroTitle ?? localWineText(lang).heroTitle}
            </h1>
            <p className="m-0 mt-3 text-sm md:text-base text-white/90 font-sans max-w-md">
              {uiLabels.vinosSubtitle ?? localWineText(lang).subtitle}
            </p>
          </div>
        </div>
        </Section>

        <Section flushTop tight className="pt-0" containerClassName="pt-2 md:pt-4">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)]">

          {/* Filters Column */}
          <div className="space-y-4 lg:space-y-5">
            <Card tone="surface" className="sm:p-5">
              <p className="ui-eyebrow mb-3 hidden lg:block">{vinosDict.filtersLabel ?? localWineText(lang).filters}</p>
              <input
                type="search"
                className="ui-search mb-4"
                placeholder={vinosDict.searchPlaceholder ?? localWineText(lang).searchPlaceholder}
                aria-label={vinosDict.searchAriaLabel ?? localWineText(lang).searchLabel}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <label htmlFor="wines-type-filter" className="ui-copy text-xs uppercase tracking-[0.12em]">
                {vinosDict.filtersLabel ?? localWineText(lang).filters}
              </label>
              <select
                id="wines-type-filter"
                className="ui-search mt-2"
                value={filter}
                onChange={(e) => setFilter(e.target.value as WineTypeFilter)}
                aria-label={vinosDict.filtersLabel ?? localWineText(lang).filters}
              >
                {filterButtons.map((button) => (
                  <option key={button.key} value={button.key}>
                    {button.label}
                  </option>
                ))}
              </select>
            </Card>
          </div>

          {/* Wines List Column */}
          <div className="space-y-12 min-h-[50vh]">
            {visibleCategories.length === 0 ? (
              <p className="ui-copy text-center py-12">{uiLabels.vinosNoResults ?? localWineText(lang).noResults}</p>
            ) : null}

            {visibleCategories.map((category) => (
              <section key={category.title} aria-labelledby={`wine-category-${slugify(category.title)}`}>
                <div className="ui-section-heading mb-6">
                  <h2 id={`wine-category-${slugify(category.title)}`} className="ui-title ui-title--lg text-[var(--color-burgundy)]">
                    {category.title}
                  </h2>
                  <div className="rule" />
                </div>

                <ul className="m-0 list-none space-y-4 p-0">
                  {category.items.map((wine) => (
                    <li key={`${category.title}-${wine.name}`}>
                      <Card tone="surface" className="ui-menu-row group">
                        <div className="flex-1">
                          <h3 className="m-0 text-xl font-display font-bold text-[var(--color-ink)] group-hover:text-[var(--color-burgundy)] transition-colors break-words">
                            {wine.name}
                          </h3>

                          <div className="mt-1 flex flex-wrap gap-x-2 gap-y-1 items-center">
                            <span className="text-xs uppercase tracking-[0.15em] font-bold text-[var(--color-burgundy)]">
                              {typeLabel(wine.type, uiLabels, lang)}
                            </span>
                            {wine.region && (
                              <>
                                <span className="text-[var(--color-border-strong)]">·</span>
                                <span className="text-xs uppercase tracking-widest font-semibold text-[var(--color-ink-subtle)]">
                                  {wine.region}
                                </span>
                              </>
                            )}
                          </div>

                          {(wine.grape || wine.pairing || wine.note) && (
                            <div className="mt-3 space-y-2">
                              {wine.grape && (
                                <p className="ui-copy text-sm leading-snug">
                                  <strong className="font-semibold text-[var(--color-ink-muted)] opacity-80">{uiLabels.vinosUva ?? localWineText(lang).grape}:</strong> {wine.grape}
                                </p>
                              )}
                              {wine.note && (
                                <p className="ui-copy text-sm leading-snug italic opacity-90">
                                  {wine.note}
                                </p>
                              )}
                              {wine.pairing && (
                                <p className="ui-copy text-xs mt-2 px-2 py-1 bg-[var(--color-paper-warm)] inline-block rounded-md">
                                  <strong className="font-semibold text-[var(--color-ink-muted)] opacity-80">{uiLabels.vinosPairing ?? localWineText(lang).pairing}:</strong> {wine.pairing}
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="ui-price-stack pt-1 lg:pt-0 shrink-0">
                          <span className="ui-price-line text-[var(--color-burgundy)]">
                            <span className="text-[var(--color-ink-subtle)] mr-1">{uiLabels.vinosPrecio ?? localWineText(lang).price}</span>
                            <strong className="text-xl">{wine.price ?? "—"}</strong>
                          </span>
                        </div>
                      </Card>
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

function typeLabel(type: string, uiLabels: Record<string, string>, lang: Locale) {
  if (type === "tinto") return uiLabels.vinosFilterTinto ?? localWineText(lang).tinto;
  if (type === "blanco") return uiLabels.vinosFilterBlanco ?? localWineText(lang).blanco;
  if (type === "generoso") return uiLabels.vinosFilterGeneroso ?? localWineText(lang).generoso;
  return type;
}

function localWineText(lang: Locale) {
  if (lang === "en") {
    return {
      heroTitle: "The Cellar",
      subtitle: "Keep it simple. A chilled sherry for offal dishes and a fuller crianza when the meat arrives.",
      all: "All",
      tinto: "Red",
      blanco: "White",
      generoso: "Sherry",
      filters: "Wine filters",
      searchLabel: "Search wines",
      searchPlaceholder: "Region / grape / note",
      noResults: "No wines match these filters.",
      grape: "Grape",
      pairing: "Pairing",
      note: "Tasting note",
      price: "Bottle",
    };
  }

  if (lang === "fr") {
    return {
      heroTitle: "La Cave",
      subtitle: "Pas besoin de compliquer. Un xérès bien frais pour les abats et un crianza plus charpenté pour les viandes.",
      all: "Tous",
      tinto: "Rouge",
      blanco: "Blanc",
      generoso: "Xérès",
      filters: "Filtres de vins",
      searchLabel: "Rechercher des vins",
      searchPlaceholder: "Région / cépage / note",
      noResults: "Aucun vin ne correspond à ces filtres.",
      grape: "Cépage",
      pairing: "Accord",
      note: "Note",
      price: "Bouteille",
    };
  }

  return {
    heroTitle: "La Bodega",
    subtitle: "No compliques lo sencillo. Un fino bien frío para los riñones y un crianza con cuerpo para cuando llegue la carne.",
    all: "Todos",
    tinto: "Tinto",
    blanco: "Blanco",
    generoso: "Generoso",
    filters: "Filtros de vinos",
    searchLabel: "Buscar vinos",
    searchPlaceholder: "Región / uva / nota",
    noResults: "No hay vinos con estos filtros.",
    grape: "Uva",
    pairing: "Maridaje",
    note: "Nota",
    price: "Botella",
  };
}

function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
