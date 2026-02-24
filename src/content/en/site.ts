import type { RestaurantContent, PressMention } from "../schema";

export const enContent: RestaurantContent = {
  site: {
    brandName: "Bar León",
    city: "Granada",
    localeLabel: "English",
  },
  hero: {
    kicker: "Since 1959 · Calle Pan · Plaza Nueva",
    headline: "Granada tradition since 1959",
    subline: "Homestyle Andalusian cooking in the heart of the Albaicín. Three generations keeping the same flavour alive, right next to Plaza Nueva.",
  },
  barGranada: {
    title: "A bar in Granada",
    body: "In Granada you eat at the bar. The tapa comes with the drink — you don't order it separately. Bar León is not a conventional restaurant: it's a neighbourhood bar with its own kitchen. The menu exists, but the daily set lunch and the tapa of the moment drive the service. Market produce, daily rotation, no cocktail list. If you're after tablecloths and a long wine list, this isn't the place.",
  },
  herencia: {
    title: "Family heritage",
    body: "On Calle Pan, just steps from Plaza Nueva, there's a bar where something is always happening. Sometimes it's a freshly prepared tapa. Sometimes it's a conversation that lasts longer than planned. And quite often, it's half of Granada leaning on the bar, putting the world to rights.\n\nThat place is León.\n\nFounded in 1959 by Antonio León, the restaurant has remained in the same spot for three generations, without changing the way things are done. Here, the cooking is traditional: hearty stews, Andalusian classics, tortilla del Sacromonte, homemade flamenquines and rice dishes that taste like Sunday at home.\n\nLeón is also deeply rooted in local life. Known as a meeting place for the city's Holy Week brotherhoods, it's where conversations continue long after the plates are cleared — and where one phrase is often heard: here, there are no customers, only friends.\n\nIf you're visiting Granada, take a seat.\nIf you live here, you already know where we are.",
  },
  cofrade: {
    title: "Holy Week tradition",
    body: "Restaurante Bar León is woven into Granada's cofradía tradition. Every Holy Week, the bar becomes a meeting point for brotherhoods and visitors who experience the tradition with devotion and warmth. Here, tables are shared, stories cross paths, and a Granada that still beats to the rhythm of its cofradías is celebrated.",
  },
  seo: {
    titleHome: "Bar León — Since 1959 in Granada · Calle Pan, Plaza Nueva",
    descriptionHome: "Bar León: tapas, sharing plates and daily menu in central Granada. Since 1959 on Calle Pan, next to Plaza Nueva.",
    titleMenu: "Menu — Bar León · Granada",
    descriptionMenu: "Bar León menu: tapas, sharing plates, meat, fish, desserts and wines. Daily menu. Granada.",
    titleGallery: "Gallery — Bar León · Granada",
    descriptionGallery: "Photos of the venue, bar, dining room and dishes at Bar León in Granada.",
    titleContact: "Contact — Bar León · Granada",
    descriptionContact: "Address, phone and opening hours for Bar León. Calle Pan, Plaza Nueva, Granada.",
    rating: 4.1,
    reviewCount: 1894,
  },
  menu: {
    sections: [
      {
        id: "tapas",
        title: "Tapas",
        items: [
          { name: "Russian salad", description: "Small portion, house mayo", priceEUR: 4.5 },
          { name: "Anchovies in vinegar", description: "Olive oil and parsley", priceEUR: 5.5 },
        ],
      },
      {
        id: "raciones",
        title: "Sharing plates",
        items: [
          { name: "Ham croquettes", description: "8 pieces", priceEUR: 10 },
          { name: "Fried aubergine", description: "With cane syrup", priceEUR: 9.5 },
        ],
      },
      {
        id: "carnes",
        title: "Meat",
        items: [
          { name: "Iberian pork cheeks", description: "Red wine sauce", priceEUR: 15.5 },
          { name: "Grilled sirloin", description: "Side of the day", priceEUR: 19 },
        ],
      },
      {
        id: "pescados",
        title: "Fish",
        items: [
          { name: "Confit cod", description: "Seasonal ratatouille", priceEUR: 16 },
          { name: "Grilled squid", description: "Lemon dressing", priceEUR: 14 },
        ],
      },
      {
        id: "postres",
        title: "Desserts",
        items: [
          { name: "Baked cheesecake", description: "Per slice", priceEUR: 5.5 },
          { name: "House flan", description: "Liquid caramel", priceEUR: 4.5 },
        ],
      },
      {
        id: "vinos",
        title: "Wines",
        items: [
          { name: "House red (glass)", description: "Ribera / Rioja by service", priceEUR: 3.2 },
          { name: "House white (glass)", description: "Verdejo", priceEUR: 3 },
        ],
      },
    ],
    dailyMenu: {
      label: "Daily menu",
      availabilityNote: "Weekdays 13:00 to 16:00",
      priceEUR: 14.5,
      firstCourses: ["Stewed lentils", "Mixed salad"],
      mainCourses: ["Roast chicken", "Hake in green sauce"],
      dessertOrCoffee: ["Seasonal fruit", "Coffee"],
    },
    especialidades: [
      { name: "Russian salad", description: "House mayo, tuna and potato", since: "1959" },
      { name: "Ham croquettes", description: "Original house recipe", since: "1965" },
      { name: "Anchovies in vinegar", description: "Olive oil and parsley", since: "1959" },
      { name: "Iberian pork cheeks", description: "Red wine sauce, slow-cooked", since: "1998" },
      { name: "Fried aubergine", description: "With cane syrup", since: "1982" },
      { name: "House flan", description: "Liquid caramel, family recipe", since: "1959" },
    ],
  },
  reviews: [
    { source: "Google", date: "2025-01-12", rating: 4, author: "Guest A", text: "Bar seating with tapas and quick lunch service." },
    { source: "Google", date: "2025-01-28", rating: 5, author: "Guest B", text: "Booked table. Short menu and clear prices." },
    { source: "Google", date: "2025-02-03", rating: 4, author: "Guest C", text: "Good dining room turnover. Sharing plates work well." },
  ],
  gallery: {
    title: "Gallery",
    images: [
      { src: "/photos/set_20260219_215021.jpg", title: "Bar", alt: "Bar counter at Bar León", note: "Interior view" },
      { src: "/photos/set_20260219_205429.jpg", title: "Dining room", alt: "Tables in the dining room", note: "Main room" },
      { src: "/photos/set_20260219_203757.jpg", title: "Tapas of the day", alt: "Tapas dish of the day", note: "Lunch service" },
      { src: "/photos/set_20260219_205428.jpg", title: "Front facade", alt: "Exterior facade of the venue", note: "Entrance" },
      { src: "/photos/set_20260219_203604.jpg", title: "Wine by the glass", alt: "Glass of wine at the bar", note: "Bar service" },
      { src: "/photos/set_20260219_215012.jpg", title: "Kitchen pass", alt: "Kitchen pass with plates", note: "Dish dispatch" },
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
      { days: "Monday", hours: "13:00-16:00 / 20:00-23:00" },
      { days: "Tuesday", hours: "13:00-16:00" },
      { days: "Wednesday", hours: "Closed" },
      { days: "Thursday", hours: "13:00-16:00 / 20:00-23:00" },
      { days: "Friday", hours: "13:00-16:00 / 20:30-23:30" },
      { days: "Saturday", hours: "13:00-16:00 / 20:00-23:30" },
      { days: "Sunday", hours: "13:00-16:00 / 20:00-23:00" },
    ],
    mapQuery: "Bar León Calle Pan Granada",
    mapUrl: "https://maps.google.com/?q=Bar+León+Calle+Pan+Granada",
  },
  legal: {
    businessName: "Bar León",
    legalForm: "Owner details pending",
    taxId: "B00000000",
    registeredAddress: "Calle Pan, 0, 18010 Granada",
    contactEmail: "legal@barleon.es",
    purpose: "Venue information and contact",
    hosting: "Hosting provider pending",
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
    { title: "Classic Andalusian cooking in old Granada", outlet: "Granada Hoy", url: "", needs_url: true },
    { title: "Where to eat near Plaza Nueva", outlet: "Ideal", url: "", needs_url: true },
    { title: "Historic bars of Granada", outlet: "ABC", url: "", needs_url: true },
  ],
};
