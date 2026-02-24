import manifest from "./images.json";
import type { GalleryImagePlaceholder } from "./schema";
import type { Locale } from "@/i18n/config";

type SupportedLocale = "es" | "en" | "fr";
type ManifestImageKey = keyof typeof manifest.images;

type LocalizedText = Record<SupportedLocale, string>;

type GalleryCopyItem = {
  title: LocalizedText;
  note: LocalizedText;
};

export const imageManifest = manifest;
export const imageCollections = manifest.collections;

function normalizeLocale(locale: Locale | string): SupportedLocale {
  return locale === "en" || locale === "fr" ? locale : "es";
}

export function getImageAsset(key: ManifestImageKey | string) {
  return manifest.images[key as ManifestImageKey];
}

export function getImageAlt(key: ManifestImageKey | string, locale: Locale | string) {
  return manifest.images[key as ManifestImageKey].alt[normalizeLocale(locale)];
}

export function getImageForLocale(key: ManifestImageKey | string, locale: Locale | string) {
  const image = getImageAsset(key);
  return {
    ...image,
    alt: getImageAlt(key, locale),
  };
}

const galleryCopy: Record<string, GalleryCopyItem> = {
  galleryInteriorCofrade: {
    title: { es: "Rincón cofrade", en: "Holy Week corner", fr: "Coin confrérique" },
    note: { es: "Interior del local", en: "Inside the venue", fr: "Intérieur du local" },
  },
  homeHeritageFeature: {
    title: { es: "Azulejo histórico", en: "Historic tile sign", fr: "Azulejo historique" },
    note: { es: "Fachada tradicional", en: "Traditional facade", fr: "Façade traditionnelle" },
  },
  galleryLionPlaque: {
    title: { es: "Emblema del león", en: "Lion emblem", fr: "Emblème du lion" },
    note: { es: "Detalle interior", en: "Interior detail", fr: "Détail intérieur" },
  },
  menuArrozMarisco: {
    title: { es: "Arroz de la casa", en: "House rice", fr: "Riz de la maison" },
    note: { es: "Plato tradicional", en: "Traditional dish", fr: "Plat traditionnel" },
  },
  menuCervezaTapaBarra: {
    title: { es: "Tapa en barra", en: "Bar tapa", fr: "Tapa au comptoir" },
    note: { es: "Servicio de barra", en: "Bar service", fr: "Service au comptoir" },
  },
  galleryFacadeFlowers: {
    title: { es: "Fachada con flores", en: "Facade with flowers", fr: "Façade fleurie" },
    note: { es: "Azulejo exterior", en: "Exterior tile facade", fr: "Façade extérieure en azulejos" },
  },
};

export function buildLocalizedGallery(locale: Locale): GalleryImagePlaceholder[] {
  const normalized = normalizeLocale(locale);

  return imageCollections.gallery.map((key) => {
    const image = getImageAsset(key as ManifestImageKey);
    const copy = galleryCopy[key];

    return {
      src: image.src,
      title: copy?.title[normalized] ?? key,
      alt: image.alt[normalized],
      note: copy?.note[normalized] ?? "",
    };
  });
}

export type { ManifestImageKey };
