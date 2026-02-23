import type { Locale } from "@/i18n/config";
import type { RestaurantContent } from "./schema";
import { esContent } from "./es/site";
import { enContent } from "./en/site";
import { frContent } from "./fr/site";

const contentByLocale: Record<Locale, RestaurantContent> = {
  es: esContent,
  en: enContent,
  fr: frContent,
};

export function getRestaurantContent(locale: Locale) {
  return contentByLocale[locale];
}
