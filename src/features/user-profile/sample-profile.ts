import type { ActivityKind } from "./options";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Starter profile shown in the development preview while Supabase isn't connected. */
export const SAMPLE_PROFILE = {
  displayName: "Jack",
  email: "jack@example.com",
  location: "Birmingham, UK",
  bio: "Hot chocolate fan and Christmas quiz champion.",
  avatarUrl: "/images/profile/sample-avatar.webp",
};

export const SAMPLE_POINTS = { points: 145, place: 12, players: 240 };

/** Timestamps are this long before now, so the date filters work on any day. */
export const SAMPLE_EVENTS: { kind: ActivityKind; label: string; ago: number }[] = [
  { kind: "door", label: "Opened Advent Door #2", ago: 2 * HOUR },
  { kind: "game", label: "Played Christmas Quiz", ago: 3 * HOUR },
  { kind: "card", label: "Created a card: Merry Christmas, Gran!", ago: 1 * DAY },
  { kind: "gift", label: "Added Teddy Bear to your wishlist", ago: 1 * DAY + 2 * HOUR },
  { kind: "group", label: "Joined the Secret Santa group Office Party", ago: 2 * DAY },
  { kind: "door", label: "Opened Advent Door #1", ago: 1 * DAY + 5 * HOUR },
  { kind: "achievement", label: "Earned the First Door achievement", ago: 1 * DAY + 5 * HOUR },
  { kind: "game", label: "Played Santa Runner", ago: 4 * DAY },
  { kind: "gift", label: "Added Noise Cancelling Headphones to your wishlist", ago: 6 * DAY },
  { kind: "game", label: "Played Christmas Memory", ago: 9 * DAY },
  { kind: "card", label: "Created a card: Season's Greetings", ago: 12 * DAY },
  { kind: "gift", label: "Added LEGO Building Set to your wishlist", ago: 15 * DAY },
  ...Array.from({ length: 9 }, (_, i) => ({ kind: "game" as const, label: "Played Catch the Gifts", ago: (20 + i * 9) * DAY })),
  ...Array.from({ length: 5 }, (_, i) => ({ kind: "gift" as const, label: "Added a gift to your wishlist", ago: (40 + i * 30) * DAY })),
  ...Array.from({ length: 4 }, (_, i) => ({ kind: "card" as const, label: "Created a Christmas card", ago: (300 + i * 5) * DAY })),
];

export const SAMPLE_EARNED = { "first-door": 1 * DAY + 5 * HOUR, "first-game": 20 * DAY, "first-card": 12 * DAY, "wishlist-5": 15 * DAY };

export const SAMPLE_ACHIEVEMENTS = [
  { slug: "first-door", name: "First Door", description: "Open your first advent door.", icon: "door-open", points: 10 },
  { slug: "advent-week", name: "One Week In", description: "Open 7 advent doors.", icon: "calendar-days", points: 25 },
  { slug: "advent-complete", name: "Advent Champion", description: "Open all 25 advent doors.", icon: "trophy", points: 100 },
  { slug: "first-card", name: "Card Maker", description: "Create your first Christmas card.", icon: "mail", points: 10 },
  { slug: "first-game", name: "Game On", description: "Save your first game score.", icon: "gamepad-2", points: 10 },
  { slug: "wishlist-5", name: "Wish Upon a Star", description: "Save 5 gifts to your wishlist.", icon: "star", points: 15 },
  { slug: "organiser", name: "Head Elf", description: "Organise a Secret Santa exchange.", icon: "users", points: 20 },
];

export const SAMPLE_WISHLIST = [
  { id: "00000000-0000-4000-8000-000000000004", name: "Teddy Bear", price: 24.99, currency: "GBP", imageUrl: "/images/gifts/products/teddy-bear.webp" },
  { id: "00000000-0000-4000-8000-000000000008", name: "Noise Cancelling Headphones", price: 99.99, currency: "GBP", imageUrl: "/images/gifts/products/headphones.webp" },
  { id: "00000000-0000-4000-8000-000000000003", name: "LEGO Building Set", price: 34.99, currency: "GBP", imageUrl: "/images/gifts/products/building-set.webp" },
];
export const SAMPLE_WISHLIST_TOTAL = 8;
