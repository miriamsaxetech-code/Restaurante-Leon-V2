export const locales = ["es", "en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export function isValidLocale(lang: string): lang is Locale {
  return locales.includes(lang as Locale);
}
