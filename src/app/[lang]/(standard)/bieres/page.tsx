import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import { getCervezas, getSiteLabels } from "@/content/loaders";
import { BeersPageClient } from "@/components/BeersPageClient";

export function generateStaticParams() {
  return [{ lang: "fr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "fr") return {};
  const content = getRestaurantContent(lang as Locale);
  return {
    title: `Bières — ${content.site.brandName}`,
    description: content.seo.descriptionMenu,
    alternates: {
      canonical: `/${lang}/bieres`,
      languages: { es: "/es/cervezas", en: "/en/beers", fr: "/fr/bieres" },
    },
  };
}

export default async function BieresPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "fr") notFound();

  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const content = getRestaurantContent(locale);
  const sections = await getCervezas(locale);
  const uiLabels = getSiteLabels(locale);

  return <BeersPageClient lang={locale} dict={dict as any} sections={sections} uiLabels={uiLabels} content={content} />;
}
