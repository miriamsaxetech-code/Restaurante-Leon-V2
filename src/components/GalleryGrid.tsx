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

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
      {visibleItems.map((item) => {
        return (
          <figure key={item.src} className="break-inside-avoid relative group rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
            <Image
              src={item.src}
              alt={item.alt}
              width={4000}
              height={3000}
              loading="lazy"
              unoptimized
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <figcaption className="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-sans text-sm md:text-base leading-snug drop-shadow-md">
                  {item.note}
                </p>
              </figcaption>
            </div>
          </figure>
        );
      })}
    </div>
  );
}
