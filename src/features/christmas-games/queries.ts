import "server-only";

import { cache } from "react";

import { getCurrentUser } from "@/features/authentication/queries";
import { likePattern, withSampleFallback } from "@/lib/supabase/sample-fallback";
import { createClient } from "@/lib/supabase/server";

import { GAME_BADGES, gameCategoryName, type GameBadge } from "./options";
import { SAMPLE_GAMES } from "./sample-games";
import type { GameFilters } from "./search-params";

export type GameItem = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  categoryName: string;
  badge: GameBadge | null;
  rating: number | null;
  playCount: number;
  imageUrl: string | null;
};

export type LeaderboardEntry = {
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  totalScore: number;
  place: number;
};

const COLUMNS = "id, slug, name, tagline, description, category, badge, rating, play_count, image_url";

type GameRow = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  category: string;
  badge: string | null;
  rating: number | null;
  play_count: number;
  image_url: string | null;
};

const isBadge = (value: string | null): value is GameBadge => value !== null && value in GAME_BADGES;

const fromRow = (row: GameRow): GameItem => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  tagline: row.tagline ?? "",
  description: row.description ?? "",
  category: row.category,
  categoryName: gameCategoryName(row.category),
  badge: isBadge(row.badge) ? row.badge : null,
  rating: row.rating,
  playCount: row.play_count,
  imageUrl: row.image_url,
});

const SAMPLE: GameItem[] = SAMPLE_GAMES.map((g) => ({
  id: g.id,
  slug: g.slug,
  name: g.name,
  tagline: g.tagline,
  description: g.description,
  category: g.category,
  categoryName: gameCategoryName(g.category),
  badge: g.badge,
  rating: g.rating,
  playCount: g.playCount,
  imageUrl: g.image,
}));

export async function getGameCatalogue(filters: GameFilters) {
  const term = filters.q.toLowerCase();
  return withSampleFallback(
    "Games",
    async () => {
      const supabase = await createClient();
      let query = supabase.from("games").select(COLUMNS).eq("is_active", true).order("sort_order").order("name");
      if (filters.category) query = query.eq("category", filters.category);
      if (filters.q) query = query.ilike("name", likePattern(filters.q));
      const { data, error } = await query;
      if (error) throw error;
      return { games: data.map(fromRow), favouriteIds: await favouriteGameIds() };
    },
    () => ({
      games: SAMPLE.filter(
        (g) => (!filters.category || g.category === filters.category) && (!term || g.name.toLowerCase().includes(term)),
      ),
      favouriteIds: new Set<string>(),
    }),
  );
}

export const getGame = cache(async (slug: string) => {
  const { game } = await withSampleFallback(
    "Games",
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase.from("games").select(COLUMNS).eq("slug", slug).eq("is_active", true).maybeSingle();
      if (error) throw error;
      return { game: data ? fromRow(data) : null };
    },
    () => ({ game: SAMPLE.find((g) => g.slug === slug) ?? null }),
  );
  return game;
});

/** Overall ranking: each player's best score per game, added up. Empty until people play. */
export async function getLeaderboard(limit: number) {
  return withSampleFallback(
    "Leaderboard",
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase.rpc("game_leaderboard", { max_rows: limit });
      if (error) throw error;
      const entries: LeaderboardEntry[] = (data ?? []).map((row) => ({
        userId: row.user_id,
        displayName: row.display_name,
        avatarUrl: row.avatar_url,
        totalScore: Number(row.total_score),
        place: Number(row.place),
      }));
      return { entries };
    },
    () => ({ entries: [] as LeaderboardEntry[] }),
  );
}

async function favouriteGameIds() {
  const user = await getCurrentUser();
  if (!user) return new Set<string>();
  const supabase = await createClient();
  const { data } = await supabase.from("game_favourites").select("game_id").eq("user_id", user.id);
  return new Set((data ?? []).map((row) => row.game_id));
}
