import type { Locale } from "@/i18n/config";
import type { ContactPlaceholder, ReviewPlaceholder, V1MenuSection, WineCategory, DayMenuJSON } from "./schema";
import { labels } from "@/i18n/labels";
import esSiteData from "./data/site.es.json";

/* ── Menu loader ──────────────────────────────────────────────────── */

type MenuJSON = { sections: V1MenuSection[] };

const menuByLocale: Record<string, () => Promise<MenuJSON>> = {
  es: () => import("./data/menu.es.json").then((m) => m.default as MenuJSON),
  en: () => import("./data/menu.en.json").then((m) => m.default as MenuJSON),
  fr: () => import("./data/menu.fr.json").then((m) => m.default as MenuJSON),
};

export async function getMenu(lang: Locale): Promise<V1MenuSection[]> {
  const loader = menuByLocale[lang] ?? menuByLocale.es;
  const data = await loader();
  return (data.sections ?? []).filter((section) => (section.items?.length ?? 0) > 0);
}

function isWineSectionTitle(title: string, lang: Locale) {
  const t = title.trim();
  if (lang === "en") return t.startsWith("Wines ·") || t.startsWith("Wine ·") || t === "Wines";
  if (lang === "fr") return t.startsWith("Vins ·") || t.startsWith("Vin ·") || t === "Vins";
  return t.startsWith("Vinos ·") || t.startsWith("Vino ·") || t === "Vinos";
}

function isBeerSectionTitle(title: string, lang: Locale) {
  const t = title.trim();
  if (lang === "en") return t.startsWith("Beers and drinks ·") || t.startsWith("Beers ·") || t === "Beers";
  if (lang === "fr") return t.startsWith("Bières et boissons ·") || t.startsWith("Bières ·") || t === "Bières";
  return t.startsWith("Cervezas y bebidas ·") || t.startsWith("Cervezas ·") || t === "Cervezas";
}

export async function getCarta(lang: Locale): Promise<V1MenuSection[]> {
  const all = await getMenu(lang);
  return all.filter((section) => !isWineSectionTitle(section.title, lang) && !isBeerSectionTitle(section.title, lang));
}

export async function getCervezas(lang: Locale): Promise<V1MenuSection[]> {
  const all = await getMenu(lang);
  return all.filter((section) => isBeerSectionTitle(section.title, lang));
}

/* ── Wines loader ─────────────────────────────────────────────────── */

type WinesJSON = { categories: WineCategory[] };

const winesByLocale: Record<string, () => Promise<WinesJSON>> = {
  es: () => import("./data/wines.es.json").then((m) => m.default as WinesJSON),
  en: () => import("./data/wines.en.json").then((m) => m.default as WinesJSON),
  fr: () => import("./data/wines.fr.json").then((m) => m.default as WinesJSON),
};

export async function getWines(lang: Locale): Promise<WineCategory[]> {
  const loader = winesByLocale[lang] ?? winesByLocale.es;
  const data = await loader();
  return data.categories;
}

/* ── Day-menu loader ──────────────────────────────────────────────── */

type MigrableDayMenuES = {
  meta: {
    label: string;
    priceEUR: number;
    availabilityNote: string;
    includes?: string[];
    aside?: string;
  };
  ids: {
    menu: string;
    sections: string[];
  };
  active: {
    enabled: boolean;
    sections: string[];
    items?: Record<string, string[]>;
  };
  sections: Array<{
    id: string;
    title: string;
    items: Array<{ id: string; label: string }>;
  }>;
  updatedAt: string;
};

function normalizeMigrableDayMenu(data: MigrableDayMenuES): DayMenuJSON {
  const activeSectionIds = new Set(data.active.sections);
  const orderedSections = data.ids.sections
    .map((sectionId) => data.sections.find((section) => section.id === sectionId))
    .filter(Boolean) as MigrableDayMenuES["sections"];

  const sections = orderedSections
    .filter((section) => activeSectionIds.has(section.id))
    .map((section) => {
      const activeItems = new Set(data.active.items?.[section.id] ?? section.items.map((item) => item.id));
      return {
        title: section.title,
        items: section.items.filter((item) => activeItems.has(item.id)).map((item) => item.label),
      };
    })
    .filter((section) => section.items.length > 0);

  if (!data.active.enabled) {
    return {
      label: data.meta.label,
      priceEUR: data.meta.priceEUR,
      availabilityNote: data.meta.availabilityNote,
      includes: data.meta.includes ?? [],
      aside: data.meta.aside ?? "",
      sections: [],
    };
  }

  return {
    label: data.meta.label,
    priceEUR: data.meta.priceEUR,
    availabilityNote: data.meta.availabilityNote,
    includes: data.meta.includes ?? [],
    aside: data.meta.aside ?? "",
    sections,
  };
}

const dayMenuByLocale: Record<string, () => Promise<DayMenuJSON>> = {
  es: () =>
    import("./data/menu-del-dia.es.json")
      .then((m) => m.default as MigrableDayMenuES)
      .then(normalizeMigrableDayMenu),
  en: () => import("./data/daymenu.en.json").then((m) => m.default as DayMenuJSON),
  fr: () => import("./data/daymenu.fr.json").then((m) => m.default as DayMenuJSON),
};

export async function getDayMenu(lang: Locale): Promise<DayMenuJSON> {
  const loader = dayMenuByLocale[lang] ?? dayMenuByLocale.es;
  return loader();
}

/* ── Migrable site data loader (ES operational content) ─────────── */

export type SiteOperationalESJSON = {
  address: {
    full: string;
    lines: string[];
    city: string;
    postalCode: string;
  };
  phoneTel: string;
  phoneDisplay: string;
  label: string;
  hours: Array<{ days: string; hours: string }>;
  reviewsFeatured: ReviewPlaceholder[];
  updatedAt: string;
};

export function getSiteOperationalES(): SiteOperationalESJSON {
  return esSiteData as SiteOperationalESJSON;
}

export function buildEsContactOverrides(
  base: ContactPlaceholder,
  siteData: SiteOperationalESJSON = getSiteOperationalES(),
): ContactPlaceholder {
  return {
    ...base,
    address: siteData.address.full,
    addressLines: siteData.address.lines,
    city: siteData.address.city,
    postalCode: siteData.address.postalCode,
    phone: siteData.phoneDisplay,
    phoneDisplay: siteData.phoneDisplay,
    phoneHref: siteData.phoneTel,
    callLabel: siteData.label,
    hours: siteData.hours,
  };
}

/* ── Enrichments loader ──────────────────────────────────────────── */

export type EnrichmentsJSON = {
  dishes: Record<string, { description: string; info: string; pairing: string }>;
  wines: Record<string, { denominacion: string; uva: string; nota: string; pairing_suggestion: string }>;
  generosos: Array<{ name: string; denominacion: string; nota: string; pairing_suggestion: string; price: string }>;
};

const enrichmentsByLocale: Record<string, () => Promise<EnrichmentsJSON>> = {
  es: () => import("./data/enrichments.es.json").then((m) => m.default as EnrichmentsJSON),
  en: () => import("./data/enrichments.en.json").then((m) => m.default as EnrichmentsJSON),
  fr: () => import("./data/enrichments.fr.json").then((m) => m.default as EnrichmentsJSON),
};

export async function getEnrichments(lang: Locale): Promise<EnrichmentsJSON> {
  const loader = enrichmentsByLocale[lang] ?? enrichmentsByLocale.es;
  return loader();
}

/* ── Pairings loader ──────────────────────────────────────────────── */

export type PairingDrink = {
  name: string;
  type: "vino" | "generoso" | "cerveza" | "vermut";
  notes: string;
  region?: string;
  grape?: string;
  price?: string;
  serving?: string;
};

export type PairingEntry = {
  recommendations: string[];
  why: Record<string, string>;
};

export type PairingsJSON = {
  drinks: Record<string, PairingDrink>;
  pairings: Record<string, PairingEntry>;
  labels: Record<string, Record<string, string>>;
};

export async function getPairings(): Promise<PairingsJSON> {
  const data = await import("./data/pairings.json");
  return data.default as PairingsJSON;
}

/* ── Labels loader ────────────────────────────────────────────────── */

export function getSiteLabels(lang: Locale): Record<string, string> {
  return labels[lang] ?? labels.es;
}
