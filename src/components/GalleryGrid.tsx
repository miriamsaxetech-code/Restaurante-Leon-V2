import Image from "next/image";
import type { GalleryImagePlaceholder } from "@/content/schema";

const REAL_GALLERY_IMAGES = [
  { src: "/images/gallery-1.jpg", width: 1116, height: 1312 },
  { src: "/images/gallery-2.jpg", width: 1500, height: 2000 },
  { src: "/images/gallery-3.jpg", width: 1500, height: 2000 },
  { src: "/images/gallery-4.jpg", width: 1274, height: 1996 },
] as const;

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
  const visibleItems = (typeof limit === "number" ? items.slice(0, limit) : items).slice(
    0,
    REAL_GALLERY_IMAGES.length,
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "0.875rem",
      }}
    >
      {visibleItems.map((item, index) => {
        const image = REAL_GALLERY_IMAGES[index];

        if (!image) return null;

        return (
        <figure key={item.id} style={{ display: "grid", gap: "0.5rem" }}>
          <Image
            src={image.src}
            alt={item.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            unoptimized
            sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw"
            style={{
              ...tileStyle(),
              width: "100%",
              height: "auto",
              aspectRatio: "4 / 3",
              objectFit: "cover",
              borderRadius: "0.5rem",
              border: "1px solid var(--color-border)",
            }}
          />
          <figcaption className="ui-muted" style={{ fontSize: "var(--text-sm)" }}>
            {item.note}
          </figcaption>
        </figure>
        );
      })}
    </div>
  );
}
