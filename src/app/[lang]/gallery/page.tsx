import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GalleryPageContent } from "@/components/GalleryPageContent";
import { getRestaurantContent } from "@/content";

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata(): Promise<Metadata> {
  const content = getRestaurantContent("en");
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
  if (lang !== "en") notFound();

  return <GalleryPageContent lang="en" />;
}
