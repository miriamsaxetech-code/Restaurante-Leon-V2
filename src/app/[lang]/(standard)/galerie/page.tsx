import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GalleryPageContent } from "@/components/GalleryPageContent";
import { getRestaurantContent } from "@/content";

export function generateStaticParams() {
  return [{ lang: "fr" }];
}

export async function generateMetadata(): Promise<Metadata> {
  const content = getRestaurantContent("fr");
  return {
    title: content.seo.titleGallery,
    description: content.seo.descriptionGallery,
  };
}

export default async function GaleriePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "fr") notFound();

  return <GalleryPageContent lang="fr" />;
}
