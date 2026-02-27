import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import { getSiteLabels, getWines } from "@/content/loaders";
import { WinesPageClient } from "@/components/WinesPageClient";
import type { Metadata } from "next";
import { getLocalizedPath } from "@/i18n/routes";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const content = getRestaurantContent(lang as Locale);
  const wineTitle = lang === "fr" ? "Vins" : lang === "en" ? "Wines" : "Vinos";
  return {
    title: `${wineTitle} — ${content.site.brandName} · ${content.site.city}`,
    description: content.seo.descriptionMenu,
    alternates: {
      canonical: getLocalizedPath(lang as Locale, "vinos"),
      languages: { es: "/es/vinos", en: "/en/wines", fr: "/fr/vins" },
    },
  };
}

export default async function VinosPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const content = getRestaurantContent(lang as Locale);
  const wines = await getWines(lang as Locale);
  const uiLabels = getSiteLabels(lang as Locale);

  return <WinesPageClient lang={lang as Locale} dict={dict} wines={wines} uiLabels={uiLabels} content={content} />;
}
