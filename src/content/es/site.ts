import type { RestaurantContent, PressMention } from "../schema";
import { buildLocalizedGallery } from "../images";
import { buildEsContactOverrides, getSiteOperationalES } from "../loaders";

const esSiteOperational = getSiteOperationalES();

export const esContent: RestaurantContent = {
  site: {
    brandName: "Bar León",
    city: "Granada",
    localeLabel: "Español",
  },
  hero: {
    kicker: "Desde 1959 · Calle Pan · Plaza Nueva",
    headline: "Tradición granadina desde 1959",
    subline: "Cocina andaluza casera en el corazón del Albaicín. Tres generaciones manteniendo el sabor de siempre junto a Plaza Nueva.",
  },
  barGranada: {
    title: "Tradición granadina desde 1959",
    body: "Cocina andaluza casera en el corazón del Albaicín. Tres generaciones manteniendo el sabor de siempre junto a Plaza Nueva.",
  },
  herencia: {
    title: "Herencia familiar",
    body: "Fundado en 1959 en la calle Pan, en pleno Albaicín y a pocos pasos de Plaza Nueva, Restaurante Bar León forma parte de la historia viva de Granada. Generación tras generación, este bar familiar ha mantenido una cocina andaluza sólida y reconocible, con tapas clásicas, arroces y platos regionales servidos en un ambiente tradicional de azulejos y madera. Punto de encuentro habitual para vecinos, visitantes y cofrades, León combina memoria, cercanía y autenticidad.",
  },
  vinosHome: {
    title: "Vinos con Carácter",
    body: "Nuestra bodega es un homenaje a los vinos de la tierra y a las grandes denominaciones nacionales. De los blancos frescos de la Contraviesa a los tintos robustos con alma granadina.",
    featured: ["Tintos con alma", "Blancos de la Contraviesa", "Generosos y locales"]
  },
  cofrade: {
    title: "Tradición cofrade",
    body: "Restaurante Bar León es parte del tejido cofrade de Granada. Cada Semana Santa, el bar se convierte en punto de encuentro para hermandades y visitantes que viven la tradición con fervor y cercanía. Aquí se comparte mesa, se cruzan historias y se celebra una Granada que sigue latiendo al ritmo de sus cofradías.",
  },
  seo: {
    titleHome: "Restaurante Bar León | Cocina andaluza en Plaza Nueva, Granada desde 1959",
    descriptionHome: "Restaurante tradicional en Plaza Nueva (Granada) desde 1959. Tortilla del Sacromonte, riñones al Jerez, cocina andaluza auténtica y ambiente cofrade en el centro histórico.",
    titleMenu: "Carta — Bar León · Granada",
    descriptionMenu: "Carta de Bar León: tapas, raciones, carnes, pescados, postres y vinos. Menú del día. Granada.",
    titleGallery: "Galería — Bar León · Granada",
    descriptionGallery: "Fotos del local, la barra, el comedor y los platos de Bar León en Granada.",
    titleContact: "Contacto — Bar León · Granada",
    descriptionContact: "Dirección, teléfono y horario de Bar León. Calle Pan, Plaza Nueva, Granada.",
    rating: 4.1,
    reviewCount: 1894,
  },
  menu: {
    sections: [
      {
        id: "tapas",
        title: "Tapas",
        items: [
          { name: "Ensaladilla rusa", description: "Ración pequeña, mayonesa casera", priceEUR: 4.5 },
          { name: "Boquerones en vinagre", description: "Con aceite de oliva y perejil", priceEUR: 5.5 },
        ],
      },
      {
        id: "raciones",
        title: "Raciones",
        items: [
          { name: "Croquetas de jamón", description: "8 unidades", priceEUR: 10 },
          { name: "Berenjenas fritas", description: "Con miel de caña", priceEUR: 9.5 },
        ],
      },
      {
        id: "carnes",
        title: "Carnes",
        items: [
          { name: "Carrillada ibérica", description: "Salsa de vino tinto", priceEUR: 15.5 },
          { name: "Lomo alto a la plancha", description: "Guarnición del día", priceEUR: 19 },
        ],
      },
      {
        id: "pescados",
        title: "Pescados",
        items: [
          { name: "Bacalao confitado", description: "Pisto de temporada", priceEUR: 16 },
          { name: "Calamar a la plancha", description: "Aliño de limón", priceEUR: 14 },
        ],
      },
      {
        id: "postres",
        title: "Postres",
        items: [
          { name: "Tarta de queso", description: "Horno, porción", priceEUR: 5.5 },
          { name: "Flan casero", description: "Caramelo líquido", priceEUR: 4.5 },
        ],
      },
      {
        id: "vinos",
        title: "Vinos",
        items: [
          { name: "Copa tinto de la casa", description: "Ribera / Rioja según servicio", priceEUR: 3.2 },
          { name: "Copa blanco de la casa", description: "Verdejo", priceEUR: 3 },
        ],
      },
    ],
    dailyMenu: {
      label: "Menú del día",
      availabilityNote: "Laborables de 13:00 a 16:00",
      priceEUR: 14.5,
      firstCourses: ["Lentejas estofadas", "Ensalada mixta"],
      mainCourses: ["Pollo al horno", "Merluza en salsa verde"],
      dessertOrCoffee: ["Fruta de temporada", "Café"],
    },
    especialidades: [
      { name: "Ensaladilla rusa", description: "Mayonesa casera, atún y patata", since: "1959" },
      { name: "Croquetas de jamón", description: "Receta original de la casa", since: "1965" },
      { name: "Boquerones en vinagre", description: "Aceite de oliva y perejil", since: "1959" },
      { name: "Carrillada ibérica", description: "Salsa de vino tinto, cocción lenta", since: "1998" },
      { name: "Berenjenas fritas", description: "Con miel de caña", since: "1982" },
      { name: "Flan casero", description: "Caramelo líquido, receta familiar", since: "1959" },
    ],
  },
  reviews: esSiteOperational.reviewsFeatured,
  gallery: {
    title: "Galería",
    images: buildLocalizedGallery("es"),
  },
  contact: buildEsContactOverrides({
    address: "",
    addressLines: [],
    city: "",
    postalCode: "",
    phone: "",
    phoneDisplay: "",
    phoneHref: "",
    email: "info@barleon.es",
    hours: [],
    mapQuery: "Bar León Calle Pan Granada",
    mapUrl: "https://maps.google.com/?q=Bar+León+Calle+Pan+Granada",
  }, esSiteOperational),
  legal: {
    businessName: "Bar León",
    legalForm: "Titular pendiente de completar",
    taxId: "B00000000",
    registeredAddress: "Calle Pan, 0, 18010 Granada",
    contactEmail: "legal@barleon.es",
    purpose: "Información del establecimiento y contacto",
    hosting: "Proveedor pendiente de completar",
    lastUpdatedISO: "2026-02-23",
  },
  google: {
    mapsUrl: "https://share.google/xJVQZSEIEcJKQ0uD3",
    reviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJy0azKad5cQ0RRKraBMzGJEE",
    writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJy0azKad5cQ0RRKraBMzGJEE",
    rating: 4.1,
    reviewCount: 1894,
  },
  pressMentions: [
    { title: "Sabores clásicos del centro histórico", outlet: "Granada Hoy", url: "", needs_url: true },
    { title: "Dónde comer tradición andaluza en Plaza Nueva", outlet: "Ideal", url: "", needs_url: true },
    { title: "Bares con historia en Granada", outlet: "ABC Sevilla", url: "", needs_url: true },
  ],
};
