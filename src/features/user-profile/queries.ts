import "server-only";

import { connection } from "next/server";

import { getCurrentUser } from "@/features/authentication/queries";
import { isDashboardPreview } from "@/lib/env";
import { withSampleFallback } from "@/lib/supabase/sample-fallback";
import { createClient } from "@/lib/supabase/server";

import type { ActivityKind, ActivityPeriod } from "./options";
import {
  SAMPLE_ACHIEVEMENTS,
  SAMPLE_EARNED,
  SAMPLE_EVENTS,
  SAMPLE_POINTS,
  SAMPLE_PROFILE,
  SAMPLE_WISHLIST,
  SAMPLE_WISHLIST_TOTAL,
} from "./sample-profile";

export type ProfileActivity = { id: string; kind: ActivityKind; label: string; at: string };
export type ActivityCounts = { games: number; gifts: number; cards: number; doors: number };
export type ProfileAchievement = {
  slug: string;
  name: string;
  description: string;
  icon: string | null;
  points: number;
  earnedAt: string | null;
};
export type WishlistPreview = { id: string; name: string; price: number | null; currency: string; imageUrl: string | null };

export type ProfileData = {
  profile: { displayName: string; email: string | null; location: string | null; bio: string | null; avatarUrl: string | null };
  points: number;
  /** Place among everyone with points, or null before the first point. */
  place: number | null;
  counts: Record<ActivityPeriod, ActivityCounts>;
  /** Newest first. */
  recent: ProfileActivity[];
  /** Earned ones first, newest first, then the rest. */
  achievements: ProfileAchievement[];
  wishlist: WishlistPreview[];
  wishlistTotal: number;
  /** Server time the relative "2 hours ago" labels are measured from. */
  now: number;
  source: "database" | "sample";
};

type Event = { kind: ActivityKind; at: string; label: string; id: string };
const COUNTED: Record<keyof ActivityCounts, ActivityKind> = { games: "game", gifts: "gift", cards: "card", doors: "door" };
const RECENT_LIMIT = 15;

/** Everything on the profile page for the signed-in user. Null when signed out. */
export async function getProfilePage(): Promise<ProfileData | null> {
  const user = await getCurrentUser();
  if (!user && !isDashboardPreview()) return null;
  await connection(); // counts and "time ago" labels depend on the current time

  const data = await withSampleFallback(
    "Profile",
    async () => {
      if (!user) throw new Error("Signed out");
      const supabase = await createClient();
      const [profile, points, scores, wishes, cards, doors, groups, earned, achievements] = await Promise.all([
        supabase.from("profiles").select("display_name, avatar_url, bio, location").eq("id", user.id).single(),
        supabase.rpc("my_points").maybeSingle(),
        supabase.from("game_scores").select("id, created_at, games(name)").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1000),
        supabase.from("wishlists").select("id, created_at, gifts(id, name, price, currency, image_url)").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1000),
        supabase.from("christmas_cards").select("id, title, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1000),
        supabase.from("advent_progress").select("year, day, opened_at").eq("user_id", user.id).order("opened_at", { ascending: false }).limit(1000),
        supabase.from("group_members").select("group_id, joined_at, secret_santa_groups(name)").eq("user_id", user.id).order("joined_at", { ascending: false }).limit(20),
        supabase.from("user_achievements").select("achievement_id, earned_at").eq("user_id", user.id),
        supabase.from("achievements").select("id, slug, name, description, icon, points").order("points"),
      ]);
      for (const result of [profile, points, scores, wishes, cards, doors, groups, earned, achievements]) {
        if (result.error) throw result.error;
      }

      const earnedAt = new Map(earned.data!.map((e) => [e.achievement_id, e.earned_at]));
      const allAchievements = achievements.data!.map((a) => ({
        slug: a.slug,
        name: a.name,
        description: a.description,
        icon: a.icon,
        points: a.points,
        earnedAt: earnedAt.get(a.id) ?? null,
      }));

      const events: Event[] = [
        ...scores.data!.map((s) => ({ id: `game-${s.id}`, kind: "game" as const, at: s.created_at, label: `Played ${s.games?.name ?? "a game"}` })),
        ...wishes.data!.map((w) => ({
          id: `gift-${w.id}`,
          kind: "gift" as const,
          at: w.created_at,
          label: `Added ${w.gifts?.name ?? "a gift"} to your wishlist`,
        })),
        ...cards.data!.map((c) => ({ id: `card-${c.id}`, kind: "card" as const, at: c.created_at, label: `Created a card: ${c.title}` })),
        ...doors.data!.map((d) => ({ id: `door-${d.year}-${d.day}`, kind: "door" as const, at: d.opened_at, label: `Opened Advent Door #${d.day}` })),
        ...groups.data!.map((g) => ({
          id: `group-${g.group_id}`,
          kind: "group" as const,
          at: g.joined_at,
          label: `Joined the Secret Santa group ${g.secret_santa_groups?.name ?? ""}`.trim(),
        })),
        ...allAchievements
          .filter((a) => a.earnedAt)
          .map((a) => ({ id: `achievement-${a.slug}`, kind: "achievement" as const, at: a.earnedAt!, label: `Earned the ${a.name} achievement` })),
      ];

      return {
        profile: {
          displayName: profile.data!.display_name,
          email: user.email,
          location: profile.data!.location,
          bio: profile.data!.bio,
          avatarUrl: profile.data!.avatar_url,
        },
        points: Number(points.data?.points ?? 0),
        place: points.data?.place == null ? null : Number(points.data.place),
        events,
        achievements: allAchievements,
        wishlist: wishes.data!.flatMap((w) =>
          w.gifts
            ? [{ id: w.gifts.id, name: w.gifts.name, price: w.gifts.price, currency: w.gifts.currency, imageUrl: w.gifts.image_url }]
            : [],
        ),
        wishlistTotal: wishes.data!.length,
      };
    },
    () => {
      const now = Date.now();
      const ago = (ms: number) => new Date(now - ms).toISOString();
      return {
        profile: SAMPLE_PROFILE,
        points: SAMPLE_POINTS.points,
        place: SAMPLE_POINTS.place as number | null,
        events: SAMPLE_EVENTS.map((e, i) => ({ id: `sample-${i}`, kind: e.kind, label: e.label, at: ago(e.ago) })),
        achievements: SAMPLE_ACHIEVEMENTS.map((a) => {
          const earned = SAMPLE_EARNED[a.slug as keyof typeof SAMPLE_EARNED];
          return { ...a, earnedAt: earned === undefined ? null : ago(earned) };
        }),
        wishlist: SAMPLE_WISHLIST,
        wishlistTotal: SAMPLE_WISHLIST_TOTAL,
      };
    },
  );

  const now = Date.now();
  const sorted = [...data.events].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const achievements = [...data.achievements].sort(
    (a, b) => Number(Boolean(b.earnedAt)) - Number(Boolean(a.earnedAt)) || Date.parse(b.earnedAt ?? "0") - Date.parse(a.earnedAt ?? "0"),
  );

  return {
    profile: data.profile,
    points: data.points,
    place: data.place,
    counts: countByPeriod(sorted, new Date(now)),
    recent: sorted.slice(0, RECENT_LIMIT),
    achievements,
    wishlist: data.wishlist.slice(0, 3),
    wishlistTotal: data.wishlistTotal,
    now,
    source: data.source,
  };
}

/** Months and years start in UTC: the server doesn't know the visitor's time zone. */
function countByPeriod(events: Event[], now: Date): Record<ActivityPeriod, ActivityCounts> {
  const starts: Record<ActivityPeriod, number> = {
    month: Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1),
    year: Date.UTC(now.getUTCFullYear(), 0, 1),
    all: -Infinity,
  };
  const counts = {} as Record<ActivityPeriod, ActivityCounts>;
  for (const [period, start] of Object.entries(starts) as [ActivityPeriod, number][]) {
    const since = events.filter((e) => Date.parse(e.at) >= start);
    counts[period] = Object.fromEntries(
      Object.entries(COUNTED).map(([key, kind]) => [key, since.filter((e) => e.kind === kind).length]),
    ) as ActivityCounts;
  }
  return counts;
}
