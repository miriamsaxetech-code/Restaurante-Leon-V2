import type { Locale } from "./config";

export type AppRouteKey = "home" | "menu" | "gallery" | "contact" | "legal" | "vinos" | "cervezas" | "hemeroteca" | "reservas";

const routeSegments: Record<AppRouteKey, Record<Locale, string>> = {
  home: { es: "", en: "", fr: "" },
  menu: { es: "menu", en: "menu", fr: "menu" },
  gallery: { es: "galeria", en: "gallery", fr: "galerie" },
  contact: { es: "contacto", en: "contacto", fr: "contacto" },
  legal: { es: "legal", en: "legal", fr: "legal" },
  vinos: { es: "vinos", en: "wines", fr: "vins" },
  cervezas: { es: "cervezas", en: "beers", fr: "bieres" },
  hemeroteca: { es: "hemeroteca", en: "archive", fr: "archives" },
  reservas: { es: "reservas", en: "reservations", fr: "reservations" },
};

export function getLocalizedPath(lang: Locale, route: AppRouteKey) {
  const segment = routeSegments[route][lang];
  return segment ? `/${lang}/${segment}` : `/${lang}`;
}

function findRouteKeyBySegment(segment: string): AppRouteKey | null {
  for (const [route, localized] of Object.entries(routeSegments) as Array<[
    AppRouteKey,
    Record<Locale, string>,
  ]>) {
    if (Object.values(localized).includes(segment)) return route;
  }

  return null;
}

export function localizePathname(pathname: string, targetLang: Locale) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return `/${targetLang}`;

  const [, ...rest] = parts;
  if (rest.length === 0) return `/${targetLang}`;

  const [segment, ...tail] = rest;
  const routeKey = findRouteKeyBySegment(segment);

  if (!routeKey) {
    return `/${targetLang}/${rest.join("/")}`;
  }

  const localizedSegment = routeSegments[routeKey][targetLang];
  const rebuilt = [targetLang, localizedSegment, ...tail].filter(Boolean).join("/");
  return `/${rebuilt}`;
}
