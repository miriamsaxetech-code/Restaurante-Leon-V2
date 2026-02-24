"use client";

import { useDeferredValue, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { RestaurantContent, WineCategory } from "@/content/schema";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

type WinesDict = {
  vinos: {
    title: string;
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

  return (
    <Container className="py-6 md:py-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,2.05fr)]">
        <div className="space-y-4 lg:space-y-5">
          <Card tone="panel" className="p-5">
            <p className="ui-eyebrow">{uiLabels.vinos ?? dict.vinos.title}</p>
            <h1 className="ui-title ui-title--lg mt-1">{uiLabels.vinosTitle ?? dict.vinos.title}</h1>
            <p className="ui-copy mt-3">{uiLabels.vinosSubtitle ?? ""}</p>
            <p className="ui-copy text-sm mt-3">{content.barGranada.body}</p>
          </Card>

          <div className="ui-sticky-panel">
            <input
              type="search"
              className="ui-search"
              placeholder={uiLabels.vinosFilterRegion ?? localWineText(lang).searchPlaceholder}
              aria-label={localWineText(lang).searchLabel}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div role="toolbar" aria-label={localWineText(lang).filters} className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {filterButtons.map((button) => (
                <button
                  key={button.key}
                  type="button"
                  className="ui-pill ui-tap px-4"
                  data-active={filter === button.key ? "true" : "false"}
                  aria-pressed={filter === button.key}
                  onClick={() => setFilter(button.key)}
                >
                  {button.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {visibleCategories.length === 0 ? (
            <Card className="p-5">
              <p className="ui-copy text-center">{uiLabels.vinosNoResults ?? localWineText(lang).noResults}</p>
            </Card>
          ) : null}

          {visibleCategories.map((category) => (
            <section key={category.title} aria-labelledby={`wine-category-${slugify(category.title)}`}>
              <div className="ui-section-heading">
                <p className="ui-eyebrow">{uiLabels.vinos ?? dict.vinos.title}</p>
                <h2 id={`wine-category-${slugify(category.title)}`} className="ui-title ui-title--lg">
                  {category.title}
                </h2>
                <div className="rule" />
              </div>

              <ul className="m-0 list-none space-y-3 p-0">
                {category.items.map((wine) => (
                  <li key={`${category.title}-${wine.name}`}>
                    <Card className="p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="m-0 text-lg font-semibold text-[var(--color-ink)]">{wine.name}</h3>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            <span className="ui-tag" data-tone="accent">{typeLabel(wine.type, uiLabels, lang)}</span>
                            {wine.region ? <span className="ui-tag">{wine.region}</span> : null}
                          </div>
                        </div>
                        <div className="ui-price-stack">
                          <span className="ui-price-line">
                            <span className="text-[var(--color-ink-subtle)]">{uiLabels.vinosPrecio ?? localWineText(lang).price}</span>
                            <strong>{wine.price ?? "—"}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {wine.grape ? (
                          <div>
                            <p className="ui-eyebrow">{uiLabels.vinosUva ?? localWineText(lang).grape}</p>
                            <p className="ui-copy text-sm mt-1">{wine.grape}</p>
                          </div>
                        ) : null}
                        {wine.pairing ? (
                          <div>
                            <p className="ui-eyebrow">{uiLabels.vinosPairing ?? localWineText(lang).pairing}</p>
                            <p className="ui-copy text-sm mt-1">{wine.pairing}</p>
                          </div>
                        ) : null}
                      </div>

                      {wine.note ? (
                        <div className="mt-4 border-t border-[var(--color-border)] pt-3">
                          <p className="ui-eyebrow">{uiLabels.vinosNota ?? localWineText(lang).note}</p>
                          <p className="ui-copy text-sm mt-1">{wine.note}</p>
                        </div>
                      ) : null}
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Container>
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

