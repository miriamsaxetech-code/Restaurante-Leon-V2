import type { RestaurantContent, PressMention } from "../schema";

export const frContent: RestaurantContent = {
  site: {
    brandName: "Bar León",
    city: "Granada",
    localeLabel: "Français",
  },
  hero: {
    kicker: "Depuis 1959 · Calle Pan · Plaza Nueva",
    headline: "Un vrai bar grenadin",
    subline: "Plats à partager. Cuisine maison.\nLa tapa est offerte par la maison.",
  },
  barGranada: {
    title: "Ici, on vient pour manger",
    body: "À Grenade, la tapa ne se commande pas et ne se change pas.\nC'est la courtoisie de la maison.\n\nSi vous voulez choisir, commandez quelques plats à partager.\nSi vous voulez des nappes et des cocktails, c'est plus haut.\n\nUn comptoir, une cuisine propre et trois générations derrière.",
  },
  herencia: {
    title: "Héritage familial",
    body: "Fondé en 1959 dans la rue Pan, en plein Albaicín et à quelques pas de la Plaza Nueva, le Restaurante Bar León fait partie de l'histoire vivante de Grenade. Génération après génération, ce bar familial a maintenu une cuisine andalouse solide et reconnaissable, avec des tapas classiques, des plats de riz et des spécialités régionales servis dans une ambiance traditionnelle d'azulejos et de bois. Point de rencontre régulier pour les voisins, les visiteurs et les membres des confréries, León allie mémoire, proximité et authenticité.",
  },
  vinosHome: {
    title: "Vins de Caractère",
    body: "Notre cave est un hommage aux vins locaux et aux grandes dénominations nationales. Des blancs frais de la Contraviesa aux rouges robustes à l'âme grenadine.",
    featured: ["Rouges avec âme", "Blancs de la Contraviesa", "Vins locaux et fortifiés"]
  },
  cofrade: {
    title: "Tradition de la Semaine Sainte",
    body: "Restaurante Bar León fait partie du tissu confrérique de Grenade. Chaque Semaine Sainte, le bar devient un lieu de rencontre pour les confréries et les visiteurs qui vivent la tradition avec ferveur et proximité. Ici, on partage la table, les histoires se croisent et on célèbre une Grenade qui bat encore au rythme de ses cofradías.",
  },
  seo: {
    titleHome: "Bar León — Depuis 1959 à Grenade · Calle Pan, Plaza Nueva",
    descriptionHome: "Bar León : tapas, plats à partager et menu du jour au centre de Grenade. Depuis 1959 dans la Calle Pan, Plaza Nueva.",
    titleMenu: "Carte — Bar León · Grenade",
    descriptionMenu: "Carte du Bar León : tapas, plats à partager, viandes, poissons, desserts et vins. Menu du jour. Grenade.",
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
  pressMentions: [
    { title: "Cuisine andalouse au cœur de Grenade", outlet: "Granada Hoy", url: "", needs_url: true },
    { title: "Adresses historiques près de Plaza Nueva", outlet: "Ideal", url: "", needs_url: true },
    { title: "Bars emblématiques de Grenade", outlet: "ABC", url: "", needs_url: true },
  ],
};
