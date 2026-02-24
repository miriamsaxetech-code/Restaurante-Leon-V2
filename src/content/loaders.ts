import type { Locale } from "@/i18n/config";
import type { V1MenuSection, WineCategory, DayMenuJSON } from "./schema";
import { labels } from "@/i18n/labels";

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
  return data.sections;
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

const dayMenuByLocale: Record<string, () => Promise<DayMenuJSON>> = {
  es: () => import("./data/daymenu.es.json").then((m) => m.default as DayMenuJSON),
  en: () => import("./data/daymenu.en.json").then((m) => m.default as DayMenuJSON),
  fr: () => import("./data/daymenu.fr.json").then((m) => m.default as DayMenuJSON),
};

export async function getDayMenu(lang: Locale): Promise<DayMenuJSON> {
  const loader = dayMenuByLocale[lang] ?? dayMenuByLocale.es;
  return loader();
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

/* ── Labels loader ────────────────────────────────────────────────── */

export function getSiteLabels(lang: Locale): Record<string, string> {
  return labels[lang] ?? labels.es;
}
