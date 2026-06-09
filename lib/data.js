// Centrálne dáta pre demo návrh.
// V Shopify toto nahradia kolekcie / produkty.

export const categories = [
  {
    slug: "kozene-sedacie-supravy",
    name: "Kožené sedačky",
    tagline: "Celokožené súpravy na mieru",
    image:
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "atypicke-supravy",
    name: "Atypické súpravy",
    tagline: "Vyrobené presne pre váš priestor",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "kresla",
    name: "Kreslá",
    tagline: "Solitéry, ktoré definujú miestnosť",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "postele-a-valendy",
    name: "Postele a válendy",
    tagline: "Čalúnené spanie v koži aj látke",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "taburety",
    name: "Taburety",
    tagline: "Doplnok aj samostatný kus",
    image:
      "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "vankuse",
    name: "Vankúše",
    tagline: "Detail, ktorý dotvára pohodlie",
    image:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80",
  },
];

// Položky do hlavného menu (premyslené – bez auto/chrbát vecí)
export const navCategories = [
  { slug: "kozene-sedacie-supravy", name: "Sedačky" },
  { slug: "kresla", name: "Kreslá" },
  { slug: "postele-a-valendy", name: "Postele & válendy" },
  { slug: "atypicke-supravy", name: "Atypické súpravy" },
  { slug: "taburety", name: "Taburety" },
];

export const products = [
  {
    slug: "sabina",
    name: "Sabina",
    line: "Anilín",
    price: "od 3 890 €",
    category: "kozene-sedacie-supravy",
    badge: "Bestseller",
    color: "Koňak",
    image:
      "https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    slug: "carmen",
    name: "Carmen",
    line: "Anilín",
    price: "od 4 250 €",
    category: "kozene-sedacie-supravy",
    color: "Tmavá hnedá",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    slug: "suvage",
    name: "Suvage",
    line: "Anilín",
    price: "od 4 600 €",
    category: "kozene-sedacie-supravy",
    badge: "Novinka",
    color: "Karamel",
    image:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    slug: "sanora",
    name: "Sanora",
    line: "Semianilín",
    price: "od 3 200 €",
    category: "kozene-sedacie-supravy",
    color: "Pieskovo béžová",
    image:
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    slug: "avon",
    name: "Avon",
    line: "Semianilín",
    price: "od 2 950 €",
    category: "kresla",
    color: "Koňak",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80",
    ],
  },
  {
    slug: "dallas",
    name: "Dallas",
    line: "Koriga",
    price: "od 1 990 €",
    category: "kresla",
    badge: "Outlet",
    color: "Čokoládová",
    image:
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1400&q=80",
    ],
  },
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug) {
  return categories.find((c) => c.slug === slug);
}

export function productsByCategory(slug) {
  return products.filter((p) => p.category === slug);
}
