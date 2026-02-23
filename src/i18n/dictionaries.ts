import type { Locale } from "./config";

const dictionaries = {
  es: () => import("./dict/es.json").then((m) => m.default),
  en: () => import("./dict/en.json").then((m) => m.default),
  fr: () => import("./dict/fr.json").then((m) => m.default),
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}
