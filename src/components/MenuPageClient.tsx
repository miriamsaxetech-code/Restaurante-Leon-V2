"use client";

import { useDeferredValue, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { RestaurantContent, V1MenuSection, V1MenuItem } from "@/content/schema";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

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
  };
  [key: string]: unknown;
};

export function MenuPageClient({
  dict,
  content,
  lang,
  menuSections,
  uiLabels,
}: {
  dict: Dict;
  content: RestaurantContent;
  lang: Locale;
  menuSections: V1MenuSection[];
  uiLabels: Record<string, string>;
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

  const avgRating =
    content.reviews.reduce((sum, r) => sum + r.rating, 0) /
    content.reviews.length;

  return (
    <Container className="py-6 md:py-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,2.05fr)]">
        <div className="space-y-4 lg:space-y-5">
          <Card tone="panel" className="p-5">
            <p className="ui-eyebrow">{menuDict.title}</p>
            <h1 className="ui-title ui-title--lg mt-1">{menuDict.title}</h1>
            <p className="ui-copy mt-3">{content.barGranada.body}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="ui-tag" data-tone="accent">
                {avgRating.toFixed(1)} / 5
              </span>
              <span className="ui-tag">{content.reviews.length} {getMenuLocaleText(lang).reviews}</span>
            </div>
          </Card>

          <div className="ui-sticky-panel">
            <input
              type="search"
              className="ui-search"
              placeholder={menuDict.search}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveChip(null);
              }}
              aria-label={menuDict.search}
            />
            <div role="toolbar" aria-label="Filter sections" className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                className="ui-pill ui-tap px-4"
                data-active={activeChip === null ? "true" : "false"}
                aria-pressed={activeChip === null}
                onClick={() => setActiveChip(null)}
              >
                {uiLabels.vinosFilterAll ?? getMenuLocaleText(lang).all}
              </button>
              {sectionChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  className="ui-pill ui-tap px-4"
                  data-active={activeChip === chip.key ? "true" : "false"}
                  aria-pressed={activeChip === chip.key}
                  onClick={() => handleChip(chip.key)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          <Card tone="warm" className="p-5 border border-[var(--color-border)]">
            <p className="ui-eyebrow">{menuDict.dailyMenuTitle}</p>
            <h2 id="menu-daily" className="ui-title ui-title--md mt-1">
              {content.menu.dailyMenu.label}
            </h2>
            <p className="text-[var(--color-burgundy)] font-black text-4xl tracking-tight mt-2">
              {content.menu.dailyMenu.priceEUR.toFixed(2).replace(".", ",")} €
            </p>
            <p className="ui-copy text-sm mt-2">{content.menu.dailyMenu.availabilityNote}</p>
            <div className="mt-4 space-y-3">
              <DailyBlock title={getMenuLocaleText(lang).firstCourses} items={content.menu.dailyMenu.firstCourses} />
              <DailyBlock title={getMenuLocaleText(lang).mainCourses} items={content.menu.dailyMenu.mainCourses} />
              <DailyBlock title={getMenuLocaleText(lang).dessertCoffee} items={content.menu.dailyMenu.dessertOrCoffee} />
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          {filteredSections.length === 0 ? (
            <p className="ui-copy py-12 text-center">{menuDict.noResults}</p>
          ) : null}

          {filteredSections.map((section) => (
            <section key={section.key} id={`section-${section.key}`} aria-labelledby={`heading-${section.key}`}>
              <div className="ui-section-heading">
                <p className="ui-eyebrow">{menuDict.title}</p>
                <h2 id={`heading-${section.key}`} className="ui-title ui-title--lg">
                  {section.title}
                </h2>
                <div className="rule" />
              </div>
              <ul className="m-0 list-none space-y-3 p-0">
                {section.items.map((item) => (
                  <li key={`${section.key}-${item.name}`}>
                    <MenuItemRow item={item} uiLabels={uiLabels} />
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

function DailyBlock({ title, items }: Readonly<{ title: string; items: string[] }>) {
  return (
    <div className="border-t border-[var(--color-border)] pt-3 first:border-t-0 first:pt-0">
      <p className="ui-copy text-xs uppercase tracking-[0.12em]">{title}</p>
      <p className="m-0 mt-1 font-semibold text-[var(--color-ink)]">{items.join(" · ")}</p>
    </div>
  );
}

function MenuItemRow({
  item,
  uiLabels,
}: Readonly<{
  item: V1MenuItem;
  uiLabels: Record<string, string>;
}>) {
  const prices = getPriceLines(item, uiLabels);

  return (
    <article className="ui-menu-row">
      <div>
        <h3 className="m-0 text-[1rem] leading-tight font-semibold text-[var(--color-ink)]">{item.name}</h3>
        {item.description ? <p className="ui-copy text-sm mt-1">{item.description}</p> : null}
        {item.ingredients ? <p className="ui-copy text-xs mt-2">{item.ingredients}</p> : null}
        {item.allergens?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.allergens.map((code) => (
              <span key={`${item.name}-${code}`} className="ui-tag" data-tone="accent" title={ALLERGEN_LABELS[code] ?? code}>
                {ALLERGEN_SHORT[code] ?? code}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="ui-price-stack" aria-label="Prices">
        {prices.map((line) => (
          <span key={line.label} className="ui-price-line">
            {line.label ? <span className="text-[var(--color-ink-subtle)]">{line.label}</span> : null}
            <strong>{line.value}</strong>
          </span>
        ))}
      </div>
    </article>
  );
}

const ALLERGEN_SHORT: Record<string, string> = {
  gluten: "Gluten",
  egg: "Huevo",
  crustacean: "Crustáceo",
  fish: "Pescado",
  milk: "Lácteo",
  nut: "Frutos secos",
  sulphite: "Sulfitos",
  mollusc: "Molusco",
};

const ALLERGEN_LABELS: Record<string, string> = {
  gluten: "Gluten",
  egg: "Egg",
  crustacean: "Crustacean",
  fish: "Fish",
  milk: "Milk",
  nut: "Tree nuts",
  sulphite: "Sulphites",
  mollusc: "Mollusc",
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
