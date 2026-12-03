/** Points needed for each level. Points come from achievements and opened advent doors. */
export const POINTS_PER_LEVEL = 50;

export function levelFor(points: number) {
  const level = Math.floor(points / POINTS_PER_LEVEL) + 1;
  return { level, nextLevelAt: level * POINTS_PER_LEVEL };
}

export const ACTIVITY_PERIODS = {
  month: "This Month",
  year: "This Year",
  all: "All Time",
} as const;

export type ActivityPeriod = keyof typeof ACTIVITY_PERIODS;

export type ActivityKind = "game" | "gift" | "card" | "door" | "group" | "achievement";

/** Achievement badges cut from the design; others use their icon in a gold medal. */
export const ACHIEVEMENT_ART: Record<string, string> = {
  "first-door": "/images/profile/badge-explorer.webp",
  "advent-week": "/images/profile/badge-explorer.webp",
  "advent-complete": "/images/profile/badge-star.webp",
  "first-game": "/images/profile/badge-games.webp",
  "wishlist-5": "/images/profile/badge-gifts.webp",
};

export const PROFILE_LIMITS = { displayName: 60, location: 80, bio: 500, avatarBytes: 2 * 1024 * 1024 } as const;
export const AVATAR_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;
