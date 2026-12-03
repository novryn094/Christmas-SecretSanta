/** Template categories for the Cards gallery. Must match the `card_templates.category` check. */
export const CARD_CATEGORIES = [
  { slug: "classic", name: "Classic", emoji: "🎁" },
  { slug: "winter-wonderland", name: "Winter Wonderland", emoji: "❄️" },
  { slug: "santa-friends", name: "Santa & Friends", emoji: "🎅" },
  { slug: "elegant", name: "Elegant", emoji: "👑" },
  { slug: "cute", name: "Cute", emoji: "❤️" },
  { slug: "traditional", name: "Traditional", emoji: "🎄" },
  { slug: "festive-treats", name: "Festive Treats", emoji: "🍪" },
] as const;

export type CardCategorySlug = (typeof CARD_CATEGORIES)[number]["slug"];

/** How many categories get their own chip; the rest go under "More". */
export const VISIBLE_CATEGORY_CHIPS = 6;

export function cardCategoryName(slug: string) {
  return CARD_CATEGORIES.find((c) => c.slug === slug)?.name ?? "Christmas";
}
