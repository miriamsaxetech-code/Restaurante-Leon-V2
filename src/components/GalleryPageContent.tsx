import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import { GalleryGrid } from "@/components/GalleryGrid";

export async function GalleryPageContent({ lang }: { lang: Locale }) {
  const dict = await getDictionary(lang);
  const content = getRestaurantContent(lang);
  const realImageCount = content.gallery.images.length;
  const photosLabel = lang === "en" ? "Photos" : lang === "fr" ? "Photographies" : "Fotografías";

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-12" aria-labelledby="gallery-title">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 id="gallery-title" className="font-display text-3xl md:text-5xl font-black text-secondary dark:text-white mt-4 tracking-tight">
          {dict.gallery.title}
        </h1>
        <div className="h-px w-16 bg-primary/30 my-4"></div>
        <p className="text-secondary/60 dark:text-gray-400 font-sans font-medium uppercase tracking-widest text-sm">
          {realImageCount} {photosLabel}
        </p>
      </div>

      <GalleryGrid items={content.gallery.images} />
    </section>
  );
}
