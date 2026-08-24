export type Weave =
  | "Pattu Handloom"
  | "Cotton"
  | "Silk"
  | "Pochampally"
  | "Gadwal"
  | "Mangalagiri"
  | "Kanchipuram"
  | "Uppada Jamdani"
  | "Venkatagiri"
  | "Banarasi"
  | "Patola"
  | "Paithani"
  | "Mysore Silk"
  | "Chanderi"
  | "Maheshwari"
  | "Tussar"
  | "Organza"
  | "Ajrakh";

export type HeroCollection = {
  id: string;
  title: string;
  blurb: string;
  weaves: Weave[];
  accent: string;
  featured?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  weave: Weave;
  collectionId: string;
  price: number;
  description: string;
  palette: [string, string, string];
  motif: string;
};

export const ALL_WEAVES: Weave[] = [
  "Kanchipuram",
  "Pattu Handloom",
  "Silk",
  "Mangalagiri",
  "Mysore Silk",
  "Cotton",
  "Pochampally",
  "Gadwal",
  "Uppada Jamdani",
  "Venkatagiri",
  "Banarasi",
  "Patola",
  "Paithani",
  "Chanderi",
  "Maheshwari",
  "Tussar",
  "Organza",
  "Ajrakh",
];

export const heroCollections: HeroCollection[] = [
  {
    id: "pattu-silk",
    title: "Pattu & Handloom Silk",
    blurb: "Heirloom silk with temple borders and liquid drape.",
    weaves: ["Pattu Handloom", "Silk", "Mysore Silk", "Mangalagiri"],
    accent: "#722F37",
  },
  {
    id: "kanchi-uppada",
    title: "Kanchipuram & Uppada",
    blurb: "South classic zari and jamdani airiness — our signature weave.",
    weaves: ["Kanchipuram", "Uppada Jamdani", "Venkatagiri"],
    accent: "#C5A46E",
    featured: true,
  },
  {
    id: "cotton",
    title: "Cotton Sarees",
    blurb: "Breathable everyday elegance for warm Indian light.",
    weaves: ["Cotton"],
    accent: "#1B6B5A",
  },
  {
    id: "pochampally-gadwal",
    title: "Pochampally & Gadwal",
    blurb: "Ikat geometry and contrast borders",
    weaves: ["Pochampally", "Gadwal"],
    accent: "#8B3A2A",
  },
  {
    id: "banarasi-north",
    title: "Banarasi & North Classics",
    blurb: "Brocade shimmer with Chanderi and Maheshwari lightness.",
    weaves: ["Banarasi", "Chanderi", "Maheshwari"],
    accent: "#4A1C40",
  },
  {
    id: "prints-special",
    title: "Prints & Special Weaves",
    blurb: "Ajrakh, Patola, Paithani, Tussar and Organza statements.",
    weaves: ["Ajrakh", "Patola", "Paithani", "Tussar", "Organza"],
    accent: "#0D5C63",
  },
];

export const products: Product[] = [
  {
    slug: "madder-pattu-temple",
    name: "Madder Pattu Temple Border",
    weave: "Pattu Handloom",
    collectionId: "pattu-silk",
    price: 18999,
    description:
      "Deep wine body with antique gold temple motifs — woven for festive evenings and family rites.",
    palette: ["#722F37", "#C5A46E", "#F7F1E8"],
    motif: "temple",
  },
  {
    slug: "ivory-silk-zari",
    name: "Ivory Silk Zari Cascade",
    weave: "Silk",
    collectionId: "pattu-silk",
    price: 22499,
    description:
      "Cream silk with a running zari cascade — quiet luxury for day ceremonies.",
    palette: ["#F7F1E8", "#C5A46E", "#722F37"],
    motif: "zari",
  },
  {
    slug: "mysore-mango-gold",
    name: "Mysore Mango Gold",
    weave: "Mysore Silk",
    collectionId: "pattu-silk",
    price: 15999,
    description:
      "Soft Mysore drape in turmeric gold with mango buttas along the pallu.",
    palette: ["#E6B422", "#8B4513", "#FFF8E7"],
    motif: "mango",
  },
  {
    slug: "indigo-cotton-stripe",
    name: "Indigo Cotton Loom Stripe",
    weave: "Cotton",
    collectionId: "cotton",
    price: 3499,
    description:
      "Handloom cotton in indigo stripes — light, washable, endlessly wearable.",
    palette: ["#1B3A6B", "#F7F1E8", "#C5A46E"],
    motif: "stripe",
  },
  {
    slug: "mangalagiri-mustard",
    name: "Mangalagiri Mustard Border",
    weave: "Mangalagiri",
    collectionId: "pattu-silk",
    price: 4299,
    description:
      "Crisp Mangalagiri silk-cotton body with a mustard contrast border and fine checks.",
    palette: ["#D4A017", "#2C1810", "#F5E6C8"],
    motif: "check",
  },
  {
    slug: "pochampally-diamond-fire",
    name: "Pochampally Diamond Fire",
    weave: "Pochampally",
    collectionId: "pochampally-gadwal",
    price: 8999,
    description:
      "Classic ikat diamonds in madder and indigo — geometric poetry from the loom.",
    palette: ["#C41E3A", "#1B3A6B", "#F7F1E8"],
    motif: "ikat",
  },
  {
    slug: "gadwal-korvai-sunset",
    name: "Gadwal Korvai Sunset",
    weave: "Gadwal",
    collectionId: "pochampally-gadwal",
    price: 11999,
    description:
      "Korvai-joined contrast border in sunset wine against a soft cream field.",
    palette: ["#9B2335", "#F7F1E8", "#C5A46E"],
    motif: "korvai",
  },
  {
    slug: "kanchi-peacock-border",
    name: "Kanchipuram Peacock Border",
    weave: "Kanchipuram",
    collectionId: "kanchi-uppada",
    price: 28999,
    description:
      "Heavy silk with peacock and temple motifs in rich zari — bridal-ready stature.",
    palette: ["#0D5C63", "#C5A46E", "#722F37"],
    motif: "peacock",
  },
  {
    slug: "uppada-jamdani-mist",
    name: "Uppada Jamdani Mist",
    weave: "Uppada Jamdani",
    collectionId: "kanchi-uppada",
    price: 14999,
    description:
      "Airy Uppada with jamdani florals floating on a mist-ivory ground.",
    palette: ["#E8DFD0", "#722F37", "#C5A46E"],
    motif: "jamdani",
  },
  {
    slug: "venkatagiri-rose-check",
    name: "Venkatagiri Rose Check",
    weave: "Venkatagiri",
    collectionId: "kanchi-uppada",
    price: 7999,
    description:
      "Fine Venkatagiri checks in rose and cream — delicate south charm.",
    palette: ["#B76E79", "#F7F1E8", "#5C4033"],
    motif: "check",
  },
  {
    slug: "banarasi-wine-brocade",
    name: "Banarasi Wine Brocade",
    weave: "Banarasi",
    collectionId: "banarasi-north",
    price: 24999,
    description:
      "Dense Banarasi brocade in wine and gold — celebration armour for the soul.",
    palette: ["#722F37", "#C5A46E", "#2C1810"],
    motif: "brocade",
  },
  {
    slug: "chanderi-moonlight",
    name: "Chanderi Moonlight",
    weave: "Chanderi",
    collectionId: "banarasi-north",
    price: 9999,
    description:
      "Sheer Chanderi with silver-tint buttis — luminous under evening lamps.",
    palette: ["#E8E4DC", "#A8A9AD", "#722F37"],
    motif: "butti",
  },
  {
    slug: "ajrakh-indigo-garden",
    name: "Ajrakh Indigo Garden",
    weave: "Ajrakh",
    collectionId: "prints-special",
    price: 6999,
    description:
      "Natural-dye Ajrakh geometry in indigo and madder — artisan print heritage.",
    palette: ["#1B3A6B", "#C41E3A", "#E8DFD0"],
    motif: "ajrakh",
  },
  {
    slug: "patola-double-ikat",
    name: "Patola Double Ikat Flame",
    weave: "Patola",
    collectionId: "prints-special",
    price: 45999,
    description:
      "Rare double-ikat geometry in flame and gold — a collector’s weave.",
    palette: ["#C41E3A", "#C5A46E", "#1A1210"],
    motif: "patola",
  },
];

export function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelated(product: Product, limit = 3) {
  return products
    .filter((p) => p.slug !== product.slug && p.collectionId === product.collectionId)
    .concat(products.filter((p) => p.slug !== product.slug && p.weave === product.weave))
    .filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, limit);
}
