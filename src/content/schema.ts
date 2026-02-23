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
  id: string;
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

export type RestaurantContent = {
  site: {
    brandName: string;
    city: string;
    localeLabel: string;
  };
  hero: HeroCopy;
  barGranada: BarGranadaCopy;
  herencia: HerenciaCopy;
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
};
