import Image from "next/image";
import type { GalleryImagePlaceholder } from "@/content/schema";

function GalleryTile({
  item,
  aspectClass,
  sizes,
}: {
  item: GalleryImagePlaceholder;
  aspectClass: string;
  sizes: string;
}) {
  return (
    <figure className="overflow-hidden rounded-sm border border-[var(--color-border)]">
      <div className={`relative w-full ${aspectClass}`}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          className="object-cover object-center"
        />
      </div>
      {item.note ? (
        <figcaption className="p-4 bg-white/80 backdrop-blur-sm text-xs italic text-[var(--color-ink-muted)]">
          {item.note}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function GalleryGrid({
  items,
  limit,
}: {
  items: GalleryImagePlaceholder[];
  limit?: number;
}) {
  const visibleItems = typeof limit === "number" ? items.slice(0, limit) : items;
  const chunks = [];

  for (let i = 0; i < visibleItems.length; i += 4) {
    chunks.push(visibleItems.slice(i, i + 4));
  }

  return (
    <div className="space-y-12">
      {chunks.map((chunk, chunkIdx) => (
        <div key={chunkIdx} className="space-y-12">
          {chunk[0] ? (
            <GalleryTile
              item={chunk[0]}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 767px) 100vw, 80rem"
            />
          ) : null}

          {chunk[1] || chunk[2] ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {chunk[1] ? (
                <GalleryTile
                  item={chunk[1]}
                  aspectClass="aspect-[4/5]"
                  sizes="(max-width: 767px) 100vw, 50vw"
                />
              ) : null}
              {chunk[2] ? (
                <GalleryTile
                  item={chunk[2]}
                  aspectClass="aspect-[4/5]"
                  sizes="(max-width: 767px) 100vw, 50vw"
                />
              ) : null}
            </div>
          ) : null}

          {chunk[3] ? (
            <GalleryTile
              item={chunk[3]}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 767px) 100vw, 80rem"
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}
