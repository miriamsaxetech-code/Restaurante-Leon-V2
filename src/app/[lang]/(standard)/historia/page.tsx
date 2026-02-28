import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import { getImageAlt, getImageAsset, imageCollections } from "@/content/images";

export default async function HistoriaPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const content = getRestaurantContent(locale);

  const heroKey = imageCollections.historia.hero;
  const heroImage = getImageAsset(heroKey);
  const historyItems = imageCollections.historia.grid.map((key) => ({
    key,
    image: getImageAsset(key),
    alt: getImageAlt(key, locale),
  }));

  return (
    <section className="ui-container ui-section space-y-10" aria-labelledby="historia-title">
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <h1 id="historia-title" className="ui-heading-1">
          {dict.historia.title}
        </h1>
        <p className="text-[var(--color-ink-muted)] text-lg leading-relaxed">
          {content.herencia.body}
        </p>
      </div>

      <figure className="overflow-hidden rounded-sm border border-[var(--color-border)]">
        <div className="relative w-full aspect-[4/5] md:aspect-video overflow-hidden">
          <Image
            src={heroImage.src}
            alt={getImageAlt(heroKey, locale)}
            fill
            sizes="(max-width: 767px) 100vw, 80rem"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/45 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        </div>
      </figure>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {historyItems.map(({ key, image, alt }) => (
          <figure key={key} className="overflow-hidden rounded-sm border border-[var(--color-border)]">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={image.src}
                alt={alt}
                fill
                sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 24rem"
                className="object-cover object-center"
              />
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
