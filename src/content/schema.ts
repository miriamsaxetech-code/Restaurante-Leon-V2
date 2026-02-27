export type MenuItem = {
  name: string;
  description: string;
  priceEUR: number;
};

export type MenuSection = {
  id: string;
  title: string;
  items: MenuItem[];
};

export type DailyMenu = {
  label: string;
  availabilityNote: string;
  priceEUR: number;
  firstCourses: string[];
  mainCourses: string[];
  dessertOrCoffee: string[];
};

export type Especialidad = {
  name: string;
  description: string;
  since?: string;
};

export type ReviewPlaceholder = {
  source: string;
  date: string;
  rating: number;
  author: string;
  text: string;
};

export type GalleryImagePlaceholder = {
  src: string;
  title: string;
  alt: string;
  note: string;
};

export type ContactPlaceholder = {
  address: string;
  addressLines: string[];
  city: string;
  postalCode: string;
  phone: string;
  phoneDisplay: string;
  phoneHref: string;
  callLabel?: string;
  email: string;
  hours: Array<{ days: string; hours: string }>;
  mapQuery: string;
  mapUrl: string;
};

export type LegalPlaceholder = {
  businessName: string;
  legalForm: string;
  taxId: string;
  registeredAddress: string;
  contactEmail: string;
  purpose: string;
  hosting: string;
  lastUpdatedISO: string;
};

export type HeroCopy = {
  kicker: string;
  headline: string;
  subline: string;
};

export type HerenciaCopy = {
  title: string;
  body: string;
};

export type CofradeCopy = {
  title: string;
  body: string;
};

export type BarGranadaCopy = {
  title: string;
  body: string;
};

export type SEOMeta = {
  titleHome: string;
  descriptionHome: string;
  titleMenu: string;
  descriptionMenu: string;
  titleGallery: string;
  descriptionGallery: string;
  titleContact: string;
  descriptionContact: string;
  rating: number;
  reviewCount: number;
};

/* ── V1 schema types (migrated from Restaurante-Leon) ─────────────── */

export type SocialLink = {
  label: string;
  url: string;
};

export type MenuItemPrices = {
  media?: string;
  racion?: string;
  botella?: string;
};

export type V1MenuItem = {
  name: string;
  description?: string;
  explain?: string;
  ingredients?: string;
  allergens?: string[];
  price?: string;
  price_unit?: string;
  prices?: MenuItemPrices;
  featured?: boolean;
  recommendedDrinks?: string[];
};

export type V1MenuSection = {
  title: string;
  note?: string;
  items: V1MenuItem[];
};

export type GoogleBusiness = {
  mapsUrl: string;
  reviewsUrl: string;
  writeReviewUrl: string;
  rating: number | null;
  reviewCount: number | null;
};

export type PressMention = {
  title: string;
  outlet: string;
  year?: string;
  url: string;
  needs_url?: boolean;
};

export type MenuDelDiaGroup = {
  label: string;
  items: string[];
};

export type MenuDelDiaContent = {
  note: string;
  groups: MenuDelDiaGroup[];
};

export type V1SiteContent = {
  brand_name: string;
  city: string;
  hero_headline: string;
  hero_subheadline: string;
  short_story: string;
  menu_sections: V1MenuSection[];
  address: string;
  phone: string;
  hours: string;
  social_links: SocialLink[];
  google?: GoogleBusiness;
  press_mentions?: PressMention[];
  seo: { title: string; description: string };
  cofrade_text?: string;
  menu_del_dia?: MenuDelDiaContent;
};

/* ── Wine types ───────────────────────────────────────────────────── */

export type WineItem = {
  name: string;
  type: "tinto" | "blanco" | "rosado" | "generoso";
  region?: string;
  grape?: string;
  note?: string;
  pairing?: string;
  price?: string;
};

export type WineCategory = {
  title: string;
  items: WineItem[];
};

/* ── Day-menu JSON type ───────────────────────────────────────────── */

export type DayMenuJSON = {
  label: string;
  priceEUR: number;
  availabilityNote: string;
  includes: string[];
  aside: string;
  sections: Array<{ title: string; items: string[] }>;
};

export type VinosHomeCopy = {
  title: string;
  body: string;
  featured: string[];
};

/* ── V2 schema (original) ─────────────────────────────────────────── */

export type RestaurantContent = {
  site: {
    brandName: string;
    city: string;
    localeLabel: string;
  };
  hero: HeroCopy;
  barGranada: BarGranadaCopy;
  herencia: HerenciaCopy;
  vinosHome: VinosHomeCopy;
  cofrade: CofradeCopy;
  seo: SEOMeta;
  menu: {
    sections: MenuSection[];
    dailyMenu: DailyMenu;
    especialidades: Especialidad[];
  };
  reviews: ReviewPlaceholder[];
  gallery: {
    title: string;
    images: GalleryImagePlaceholder[];
  };
  contact: ContactPlaceholder;
  legal: LegalPlaceholder;
  google: GoogleBusiness;
  pressMentions?: PressMention[];
};
