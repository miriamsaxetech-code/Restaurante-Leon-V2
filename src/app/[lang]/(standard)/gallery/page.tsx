import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GalleryPageContent } from "@/components/GalleryPageContent";
import { getRestaurantContent } from "@/content";

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }, { lang: "fr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const content = getRestaurantContent(lang as "es" | "en" | "fr");
  return {
    title: content.seo.titleGallery,
    description: content.seo.descriptionGallery,
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return <GalleryPageContent lang={lang as "es" | "en" | "fr"} />;
}
