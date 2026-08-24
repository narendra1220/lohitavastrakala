import type { Weave } from "@/data/products";

export type OccasionItem = {
  label: string;
  /** Matching Weave from products, if any */
  weave?: Weave;
};

export type OccasionCategory = {
  id: string;
  label: string;
  /** Short homepage column title */
  shortLabel: string;
  /** One-line “when to wear” */
  when: string;
  items: OccasionItem[];
};

export const occasionCategories: OccasionCategory[] = [
  {
    id: "traditional",
    label: "Traditional Sarees",
    shortLabel: "Traditional",
    when: "Weddings, temple visits, and family ceremonies.",
    items: [
      { label: "Kanchi Pattu Sarees", weave: "Kanchipuram" },
      { label: "Gadwal Pattu Sarees", weave: "Gadwal" },
      { label: "Pochampally Pattu Sarees", weave: "Pochampally" },
      { label: "Mangalagiri Pattu Sarees", weave: "Mangalagiri" },
      { label: "Venkatagiri Sarees", weave: "Venkatagiri" },
      { label: "Uppada Sarees", weave: "Uppada Jamdani" },
      { label: "Mysore Silk Sarees", weave: "Mysore Silk" },
      { label: "Banaras Sarees", weave: "Banarasi" },
      { label: "Paithani Sarees", weave: "Paithani" },
      { label: "Patola Sarees", weave: "Patola" },
    ],
  },
  {
    id: "designer-party",
    label: "Designer and Party Wear",
    shortLabel: "Designer & Party",
    when: "Receptions, cocktail evenings, and statement nights.",
    items: [
      { label: "Organza Sarees", weave: "Organza" },
      { label: "Tussar Silk Sarees", weave: "Tussar" },
      { label: "Muslin, Dola & Mashru Silk Sarees" },
      { label: "Zari Kota Sarees" },
    ],
  },
  {
    id: "festive",
    label: "Festive Wear",
    shortLabel: "Festive",
    when: "Pujas, festivals, and bright seasonal gatherings.",
    items: [
      { label: "Pattu Pavada Set", weave: "Pattu Handloom" },
      { label: "Chanderi & Maheshwari Sarees", weave: "Chanderi" },
      { label: "Ikkat Sarees", weave: "Pochampally" },
      { label: "Soft Pattu Sarees", weave: "Pattu Handloom" },
      { label: "Fancy & Designer Sarees" },
    ],
  },
  {
    id: "casual-work",
    label: "Casual & Work Wear Sarees",
    shortLabel: "Casual & Work",
    when: "Office days, travel, and everyday elegance.",
    items: [
      { label: "Georgette, Crepe, Chiffon" },
      { label: "Khadi, Jute, Lenin, Printed Sarees", weave: "Cotton" },
      { label: "Ajrakh Sarees", weave: "Ajrakh" },
      { label: "Tussar Silk Sarees", weave: "Tussar" },
    ],
  },
];

export function occasionItemHref(item: OccasionItem): string {
  if (!item.weave) return "/shop";
  return `/shop?weave=${encodeURIComponent(item.weave)}`;
}

export function occasionCategoryHref(category: OccasionCategory): string {
  return `/shop?occasion=${encodeURIComponent(category.id)}`;
}

/** Weaves linked to an occasion category (for shop filtering). */
export function occasionWeaves(category: OccasionCategory): Weave[] {
  const seen = new Set<Weave>();
  const out: Weave[] = [];
  for (const item of category.items) {
    if (item.weave && !seen.has(item.weave)) {
      seen.add(item.weave);
      out.push(item.weave);
    }
  }
  return out;
}

export function getOccasionById(id: string): OccasionCategory | undefined {
  return occasionCategories.find((c) => c.id === id);
}
