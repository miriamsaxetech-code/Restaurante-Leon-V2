import type { RestaurantContent } from "../schema";

export const frContent: RestaurantContent = {
  site: {
    brandName: "Bar León",
    city: "Granada",
    localeLabel: "Français",
  },
  hero: {
    kicker: "Depuis 1959 · Calle Pan · Plaza Nueva",
    headline: "Bar León",
    subline: "Ici depuis 1959. Jamais déménagé.",
  },
  barGranada: {
    title: "Un bar à Grenade",
    body: "À Grenade, on mange au comptoir. La tapa accompagne la boisson — on ne la commande pas à part. Bar León n'est pas un restaurant classique : c'est un bar de quartier avec sa propre cuisine. La carte existe, mais le menu du jour et la tapa du moment sont ce qui fait tourner le service. Produits du marché, rotation quotidienne, pas de carte de cocktails. Si vous cherchez des nappes et une longue carte des vins, ce n'est pas le bon endroit.",
  },
  herencia: {
    title: "Héritage familial",
    body: "Bar León a ouvert en 1959 dans la Calle Pan, à côté de Plaza Nueva. Trois générations ont maintenu le comptoir et la salle. La cuisine travaille avec des produits de saison et des fournisseurs locaux. La carte change selon la disponibilité. Le menu du jour est servi du lundi au vendredi à midi. Il n'y a ni carte de cocktails ni musique d'ambiance. Le service est direct, au comptoir et en salle.",
  },
  cofrade: {
    title: "Tradition de la Semaine Sainte",
    body: "Pendant la Semaine Sainte de Grenade, Bar León propose un service continu avec des horaires spéciaux. Le local se trouve à quelques mètres des parcours officiels des principales confréries du centre. Vérifier les horaires de la Semaine Sainte par téléphone ou au comptoir.",
  },
  seo: {
    titleHome: "Bar León — Depuis 1959 à Grenade · Calle Pan, Plaza Nueva",
    descriptionHome: "Bar León : tapas, plats à partager et menu du jour au centre de Grenade. Depuis 1959 dans la Calle Pan, Plaza Nueva.",
    titleMenu: "Carte — Bar León · Grenade",
    descriptionMenu: "Carte du Bar León : tapas, plats à partager, viandes, poissons, desserts et vins. Menu du jour 14,50 €. Grenade.",
    titleGallery: "Galerie — Bar León · Grenade",
    descriptionGallery: "Photos du local, du comptoir, de la salle et des plats du Bar León à Grenade.",
    titleContact: "Contact — Bar León · Grenade",
    descriptionContact: "Adresse, téléphone et horaires du Bar León. Calle Pan, Plaza Nueva, Grenade.",
    rating: 4.1,
    reviewCount: 1894,
  },
  menu: {
    sections: [
      {
        id: "tapas",
        title: "Tapas",
        items: [
          { name: "Salade russe", description: "Petite portion, mayonnaise maison", priceEUR: 4.5 },
          { name: "Anchois au vinaigre", description: "Huile d'olive et persil", priceEUR: 5.5 },
        ],
      },
      {
        id: "raciones",
        title: "Plats à partager",
        items: [
          { name: "Croquettes au jambon", description: "8 pièces", priceEUR: 10 },
          { name: "Aubergines frites", description: "Avec mélasse de canne", priceEUR: 9.5 },
        ],
      },
      {
        id: "carnes",
        title: "Viandes",
        items: [
          { name: "Joues de porc ibérique", description: "Sauce au vin rouge", priceEUR: 15.5 },
          { name: "Faux-filet grillé", description: "Garniture du jour", priceEUR: 19 },
        ],
      },
      {
        id: "pescados",
        title: "Poissons",
        items: [
          { name: "Morue confite", description: "Piperade de saison", priceEUR: 16 },
          { name: "Calamar grillé", description: "Assaisonnement citron", priceEUR: 14 },
        ],
      },
      {
        id: "postres",
        title: "Desserts",
        items: [
          { name: "Cheesecake au four", description: "Part", priceEUR: 5.5 },
          { name: "Flan maison", description: "Caramel liquide", priceEUR: 4.5 },
        ],
      },
      {
        id: "vinos",
        title: "Vins",
        items: [
          { name: "Vin rouge maison (verre)", description: "Ribera / Rioja selon service", priceEUR: 3.2 },
          { name: "Vin blanc maison (verre)", description: "Verdejo", priceEUR: 3 },
        ],
      },
    ],
    dailyMenu: {
      label: "Menu du jour",
      availabilityNote: "En semaine de 13h00 à 16h00",
      priceEUR: 14.5,
      firstCourses: ["Lentilles mijotées", "Salade mixte"],
      mainCourses: ["Poulet rôti", "Merlu en sauce verte"],
      dessertOrCoffee: ["Fruit de saison", "Café"],
    },
    especialidades: [
      { name: "Salade russe", description: "Mayonnaise maison, thon et pomme de terre", since: "1959" },
      { name: "Croquettes au jambon", description: "Recette originale de la maison", since: "1965" },
      { name: "Anchois au vinaigre", description: "Huile d'olive et persil", since: "1959" },
      { name: "Joues de porc ibérique", description: "Sauce au vin rouge, cuisson lente", since: "1998" },
      { name: "Aubergines frites", description: "Avec mélasse de canne", since: "1982" },
      { name: "Flan maison", description: "Caramel liquide, recette familiale", since: "1959" },
    ],
  },
  reviews: [
    { source: "Google", date: "2025-01-12", rating: 4, author: "Client A", text: "Comptoir avec tapas et service rapide à midi." },
    { source: "Google", date: "2025-01-28", rating: 5, author: "Client B", text: "Table réservée. Carte courte et prix clairs." },
    { source: "Google", date: "2025-02-03", rating: 4, author: "Client C", text: "Bonne rotation en salle. Plats à partager utiles." },
  ],
  gallery: {
    title: "Galerie",
    images: [
      { src: "/photos/set_20260219_215021.jpg", title: "Comptoir", alt: "Comptoir du Bar León", note: "Vue intérieure" },
      { src: "/photos/set_20260219_205429.jpg", title: "Salle", alt: "Tables de la salle", note: "Salle principale" },
      { src: "/photos/set_20260219_203757.jpg", title: "Tapa du jour", alt: "Assiette de tapa du jour", note: "Service du midi" },
      { src: "/photos/set_20260219_205428.jpg", title: "Façade", alt: "Façade extérieure du local", note: "Entrée" },
      { src: "/photos/set_20260219_203604.jpg", title: "Verre de vin", alt: "Verre de vin au comptoir", note: "Service au comptoir" },
      { src: "/photos/set_20260219_215012.jpg", title: "Passe", alt: "Passe en cuisine", note: "Sortie des plats" },
    ],
  },
  contact: {
    address: "C. Pan, 1, Albaicín, 18010 Granada, España",
    addressLines: ["C. Pan, 1", "Albaicín"],
    city: "Granada",
    postalCode: "18010",
    phone: "(+34) 958 22 51 43",
    phoneDisplay: "(+34) 958 22 51 43",
    phoneHref: "+34958225143",
    email: "info@barleon.es",
    hours: [
      { days: "Lundi", hours: "13:00-16:00 / 20:00-23:00" },
      { days: "Mardi", hours: "13:00-16:00" },
      { days: "Mercredi", hours: "Fermé" },
      { days: "Jeudi", hours: "13:00-16:00 / 20:00-23:00" },
      { days: "Vendredi", hours: "13:00-16:00 / 20:30-23:30" },
      { days: "Samedi", hours: "13:00-16:00 / 20:00-23:30" },
      { days: "Dimanche", hours: "13:00-16:00 / 20:00-23:00" },
    ],
    mapQuery: "Bar León Calle Pan Granada",
    mapUrl: "https://maps.google.com/?q=Bar+León+Calle+Pan+Granada",
  },
  legal: {
    businessName: "Bar León",
    legalForm: "Détails du titulaire en attente",
    taxId: "B00000000",
    registeredAddress: "Calle Pan, 0, 18010 Granada",
    contactEmail: "legal@barleon.es",
    purpose: "Informations sur l'établissement et contact",
    hosting: "Hébergeur en attente",
    lastUpdatedISO: "2026-02-23",
  },
  google: {
    mapsUrl: "https://share.google/xJVQZSEIEcJKQ0uD3",
    reviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJy0azKad5cQ0RRKraBMzGJEE",
    writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJy0azKad5cQ0RRKraBMzGJEE",
    rating: 4.1,
    reviewCount: 1894,
  },
};
