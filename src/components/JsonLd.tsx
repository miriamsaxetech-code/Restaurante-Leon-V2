import type { RestaurantContent } from "@/content/schema";

export function RestaurantJsonLd({ content, lang }: { content: RestaurantContent; lang: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Restaurante Bar León",
    description: content.seo.descriptionHome,
    url: `https://barleon.es/${lang}`,
    telephone: content.contact.phoneHref,
    email: content.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: content.contact.addressLines.join(", "),
      addressLocality: content.contact.city,
      postalCode: content.contact.postalCode,
      addressCountry: "ES",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 37.1773,
      longitude: -3.5986,
    },
    servesCuisine: "Spanish",
    priceRange: "€€",
    openingHoursSpecification: content.contact.hours
      .filter((h) => h.hours !== "Cerrado" && h.hours !== "Closed" && h.hours !== "Fermé")
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: mapDays(h.days),
        opens: h.hours.split(" / ")[0]?.split("-")[0],
        closes: h.hours.split(" / ").pop()?.split("-")[1],
      })),
    ...(content.seo.reviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: content.seo.rating,
            reviewCount: content.seo.reviewCount,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    hasMenu: {
      "@type": "Menu",
      url: `https://barleon.es/${lang}/menu`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function mapDays(days: string): string[] {
  const dayMap: Record<string, string> = {
    lun: "Monday",
    mar: "Tuesday",
    mié: "Wednesday",
    jue: "Thursday",
    vie: "Friday",
    sáb: "Saturday",
    sab: "Saturday",
    dom: "Sunday",
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday",
    ven: "Friday",
    sam: "Saturday",
    dim: "Sunday",
  };

  const lower = days.toLowerCase();

  for (const [abbr, full] of Object.entries(dayMap)) {
    if (lower === abbr) return [full];
  }

  const match = lower.match(/^(\w+)-(\w+)$/);
  if (match) {
    const start = dayMap[match[1]];
    const end = dayMap[match[2]];
    if (start && end) {
      const weekOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
      const si = weekOrder.indexOf(start);
      const ei = weekOrder.indexOf(end);
      if (si >= 0 && ei >= 0 && ei >= si) {
        return weekOrder.slice(si, ei + 1);
      }
    }
  }

  return [];
}
