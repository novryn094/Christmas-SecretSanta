/** Game categories for the Games page. Must match the `games.category` check. */
export const GAME_CATEGORIES = [
  { slug: "puzzle", name: "Puzzle", emoji: "🧩" },
  { slug: "quiz", name: "Quiz", emoji: "💡" },
  { slug: "action", name: "Action", emoji: "🚀" },
  { slug: "arcade", name: "Arcade", emoji: "🏆" },
  { slug: "hidden-object", name: "Hidden Object", emoji: "🔍" },
  { slug: "card", name: "Card", emoji: "🃏" },
  { slug: "multiplayer", name: "Multiplayer", emoji: "👥" },
] as const;

export type GameCategorySlug = (typeof GAME_CATEGORIES)[number]["slug"];

/** Must match the `games.badge` check. */
export const GAME_BADGES = {
  popular: { label: "Popular", className: "bg-festive-green text-white" },
  hot: { label: "Hot", className: "bg-festive-red text-white" },
  new: { label: "New", className: "bg-sky-600 text-white" },
} as const;

export type GameBadge = keyof typeof GAME_BADGES;

export function gameCategoryName(slug: string) {
  return GAME_CATEGORIES.find((c) => c.slug === slug)?.name ?? "Game";
}
