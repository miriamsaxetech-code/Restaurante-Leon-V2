import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { MenuPageClient } from "@/components/MenuPageClient";
import { getRestaurantContent } from "@/content";
import { getCarta, getDayMenu, getPairings, getSiteLabels } from "@/content/loaders";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const content = getRestaurantContent(lang as Locale);
  return {
    title: content.seo.titleMenu,
    description: content.seo.descriptionMenu,
    alternates: {
      canonical: `/${lang}/menu`,
      languages: { es: "/es/menu", en: "/en/menu", fr: "/fr/menu" },
    },
  };
}

export default async function MenuPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const content = getRestaurantContent(lang as Locale);
  const menuSections = await getCarta(lang as Locale);
  const dayMenu = await getDayMenu(lang as Locale);
  const uiLabels = getSiteLabels(lang as Locale);
  const pairings = await getPairings();

  return (
    <MenuPageClient
      dict={dict}
      content={content}
      lang={lang as Locale}
      menuSections={menuSections}
      dayMenu={dayMenu}
      uiLabels={uiLabels}
      pairings={pairings}
      showDailyMenu={false}
    />
  );
}
