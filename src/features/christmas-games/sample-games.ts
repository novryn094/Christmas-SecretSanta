/**
 * The starter games. `supabase/seed.sql` inserts the same rows, and in
 * development the Games page falls back to this list when Supabase isn't
 * reachable. Ratings are editorial starting values; play counts go up by one
 * every time a score is saved.
 *
 * Kept free of runtime imports so a script can read it directly.
 */
import type { GameBadge, GameCategorySlug } from "./options";

export type SampleGame = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: GameCategorySlug;
  badge: GameBadge | null;
  rating: number;
  playCount: number;
  image: string;
};

const img = (slug: string) => `/images/games/games/${slug}.webp`;
const id = (n: number) => `00000000-0000-4000-a000-${String(n).padStart(12, "0")}`;

export const SAMPLE_GAMES: SampleGame[] = [
  { id: id(1), slug: "christmas-memory", name: "Christmas Memory", tagline: "Match the festive pairs!", description: "Flip the tiles and find every matching pair of festive pictures in as few moves as you can.", category: "card", badge: "popular", rating: 4.8, playCount: 12000, image: img("christmas-memory") },
  { id: id(2), slug: "christmas-quiz", name: "Christmas Quiz", tagline: "Test your Christmas knowledge!", description: "Questions about Christmas traditions, films, songs and food from around the world.", category: "quiz", badge: "hot", rating: 4.7, playCount: 8900, image: img("christmas-quiz") },
  { id: id(3), slug: "santa-runner", name: "Santa Runner", tagline: "Help Santa collect gifts!", description: "Jump across snowy rooftops with Santa and grab every present on the way.", category: "action", badge: null, rating: 4.6, playCount: 7500, image: img("santa-runner") },
  { id: id(4), slug: "catch-the-gifts", name: "Catch the Gifts", tagline: "Catch as many gifts as you can!", description: "Move the basket to catch falling presents, and keep clear of the lumps of coal.", category: "arcade", badge: null, rating: 4.7, playCount: 6800, image: img("catch-the-gifts") },
  { id: id(5), slug: "word-search", name: "Word Search", tagline: "Find hidden Christmas words!", description: "Hunt for festive words hidden across, down and diagonally before time runs out.", category: "puzzle", badge: null, rating: 4.5, playCount: 5300, image: img("word-search") },
  { id: id(6), slug: "find-the-differences", name: "Find the Differences", tagline: "Spot the differences!", description: "Two snowy scenes look the same, but they aren't. Find every difference.", category: "hidden-object", badge: null, rating: 4.6, playCount: 4900, image: img("find-the-differences") },
  { id: id(7), slug: "decorate-the-tree", name: "Decorate the Tree", tagline: "Add ornaments to the tree!", description: "Hang baubles, lights and a star to make the most beautiful tree in town.", category: "puzzle", badge: null, rating: 4.7, playCount: 6100, image: img("decorate-the-tree") },
  { id: id(8), slug: "snowball-fight", name: "Snowball Fight", tagline: "Defeat your opponent!", description: "Duck, aim and throw. Win the snowball fight against a friend.", category: "multiplayer", badge: null, rating: 4.6, playCount: 4200, image: img("snowball-fight") },
];
