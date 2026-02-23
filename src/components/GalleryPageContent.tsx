import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import { GalleryGrid } from "@/components/GalleryGrid";

export async function GalleryPageContent({ lang }: { lang: Locale }) {
  const dict = await getDictionary(lang);
  const content = getRestaurantContent(lang);
  const realImageCount = Math.min(content.gallery.images.length, 4);

  return (
    <section className="ui-container ui-section" aria-labelledby="gallery-title">
      <h1 id="gallery-title" className="ui-heading-1" style={{ marginBottom: "0.75rem" }}>
        {dict.gallery.title}
      </h1>
      <p className="ui-muted" style={{ marginTop: 0, marginBottom: "1.5rem" }}>
        {realImageCount} items
      </p>
      <GalleryGrid items={content.gallery.images} />
    </section>
  );
}
