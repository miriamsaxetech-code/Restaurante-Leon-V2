import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GalleryPageContent } from "@/components/GalleryPageContent";
import { getRestaurantContent } from "@/content";

export function generateStaticParams() {
  return [{ lang: "es" }];
}

export async function generateMetadata(): Promise<Metadata> {
  const content = getRestaurantContent("es");
  return {
    title: content.seo.titleGallery,
    description: content.seo.descriptionGallery,
  };
}

export default async function GaleriaPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "es") notFound();

  return <GalleryPageContent lang="es" />;
}
