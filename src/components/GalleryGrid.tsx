import Image from "next/image";
import type { GalleryImagePlaceholder } from "@/content/schema";

function tileStyle(): React.CSSProperties {
  return {
    margin: 0,
  };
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
          {/* Pattern: 1 large, 2 side-by-side, 1 large */}
          {chunk[0] && (
            <figure className="relative overflow-hidden rounded-sm border border-[var(--color-border)]">
              <Image
                src={chunk[0].src}
                alt={chunk[0].alt}
                width={1200}
                height={800}
                className="w-full h-auto object-cover aspect-[16/9]"
              />
              {chunk[0].note && (
                <figcaption className="p-4 bg-white/80 backdrop-blur-sm text-xs italic text-[var(--color-ink-muted)]">
                  {chunk[0].note}
                </figcaption>
              )}
            </figure>
          )}

          {(chunk[1] || chunk[2]) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {chunk[1] && (
                <figure className="relative overflow-hidden rounded-sm border border-[var(--color-border)]">
                  <Image
                    src={chunk[1].src}
                    alt={chunk[1].alt}
                    width={800}
                    height={1000}
                    className="w-full h-auto object-cover aspect-[4/5]"
                  />
                  {chunk[1].note && (
                    <figcaption className="p-4 bg-white/80 backdrop-blur-sm text-xs italic text-[var(--color-ink-muted)]">
                      {chunk[1].note}
                    </figcaption>
                  )}
                </figure>
              )}
              {chunk[2] && (
                <figure className="relative overflow-hidden rounded-sm border border-[var(--color-border)]">
                  <Image
                    src={chunk[2].src}
                    alt={chunk[2].alt}
                    width={800}
                    height={1000}
                    className="w-full h-auto object-cover aspect-[4/5]"
                  />
                  {chunk[2].note && (
                    <figcaption className="p-4 bg-white/80 backdrop-blur-sm text-xs italic text-[var(--color-ink-muted)]">
                      {chunk[2].note}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          )}

          {chunk[3] && (
            <figure className="relative overflow-hidden rounded-sm border border-[var(--color-border)]">
              <Image
                src={chunk[3].src}
                alt={chunk[3].alt}
                width={1200}
                height={800}
                className="w-full h-auto object-cover aspect-[16/9]"
              />
              {chunk[3].note && (
                <figcaption className="p-4 bg-white/80 backdrop-blur-sm text-xs italic text-[var(--color-ink-muted)]">
                  {chunk[3].note}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      ))}
    </div>
  );
}
