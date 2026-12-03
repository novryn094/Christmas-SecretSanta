import { ROUTES } from "@/lib/constants";

import { GAME_CATEGORIES, type GameCategorySlug } from "./options";

export type GameSearchParams = Promise<Record<string, string | string[] | undefined>>;

export type GameFilters = { category: GameCategorySlug | null; q: string };

function first(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

/** Reads `?category=` and `?q=` for the Games page. */
export function parseGameFilters(params: Record<string, string | string[] | undefined>): GameFilters {
  const category = first(params.category);
  return {
    category: GAME_CATEGORIES.some((c) => c.slug === category) ? (category as GameCategorySlug) : null,
    q: first(params.q).slice(0, 60),
  };
}

export function gamesHref(filters: GameFilters, changes: Partial<GameFilters> = {}) {
  const f = { ...filters, ...changes };
  const query = new URLSearchParams();
  if (f.category) query.set("category", f.category);
  if (f.q) query.set("q", f.q);
  const search = query.toString();
  return `${ROUTES.games}${search ? `?${search}` : ""}`;
}

export const gameHref = (slug: string) => `${ROUTES.games}/${slug}`;
export const LEADERBOARD_HREF = `${ROUTES.games}/leaderboard`;
