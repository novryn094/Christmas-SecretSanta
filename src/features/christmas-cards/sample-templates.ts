/**
 * The starter card templates. `supabase/seed.sql` inserts the same rows, and in
 * development the gallery falls back to this list when Supabase isn't reachable.
 *
 * Kept free of runtime imports so a script can read it directly.
 */
import type { CardCategorySlug } from "./options";

export type SampleTemplate = {
  id: string;
  slug: string;
  name: string;
  category: CardCategorySlug;
  image: string;
  message: string;
  font: "serif" | "sans" | "rounded" | "handwritten";
  textColor: string;
  backgroundColor: string;
};

const img = (slug: string) => `/images/cards/templates/${slug}.webp`;
const id = (n: number) => `00000000-0000-4000-9000-${String(n).padStart(12, "0")}`;

export const SAMPLE_TEMPLATES: SampleTemplate[] = [
  { id: id(1), slug: "winter-village", name: "Winter Village", category: "winter-wonderland", image: img("winter-village"), message: "Merry Christmas! Wishing you a cosy winter full of light.", font: "handwritten", textColor: "#ffffff", backgroundColor: "#1e3a8a" },
  { id: id(2), slug: "santa-greeting", name: "Santa Greeting", category: "santa-friends", image: img("santa-greeting"), message: "Ho-ho-ho! Merry Christmas from Santa and me.", font: "handwritten", textColor: "#ffffff", backgroundColor: "#1d4ed8" },
  { id: id(3), slug: "cute-reindeer", name: "Cute Reindeer", category: "cute", image: img("cute-reindeer"), message: "Sending you dear wishes for a merry Christmas!", font: "handwritten", textColor: "#b91c1c", backgroundColor: "#fff1f2" },
  { id: id(4), slug: "snowman-joy", name: "Snowman Joy", category: "santa-friends", image: img("snowman-joy"), message: "Season's greetings! Hope your holidays are snow much fun.", font: "handwritten", textColor: "#1e3a8a", backgroundColor: "#e0f2fe" },
  { id: id(5), slug: "christmas-tree", name: "Christmas Tree", category: "classic", image: img("christmas-tree"), message: "Merry Christmas and a happy new year!", font: "handwritten", textColor: "#b91c1c", backgroundColor: "#fff7ed" },
  { id: id(6), slug: "ornament-wishes", name: "Ornament Wishes", category: "elegant", image: img("ornament-wishes"), message: "Best wishes for a merry Christmas!", font: "serif", textColor: "#ffffff", backgroundColor: "#b91c1c" },
  { id: id(7), slug: "snowy-night", name: "Snowy Night", category: "classic", image: img("snowy-night"), message: "Merry Christmas! May your night be calm and bright.", font: "handwritten", textColor: "#ffffff", backgroundColor: "#312e81" },
  { id: id(8), slug: "gingerbread", name: "Gingerbread", category: "festive-treats", image: img("gingerbread"), message: "Merry Christmas! Hope it's full of sweet treats.", font: "handwritten", textColor: "#b91c1c", backgroundColor: "#fff7ed" },
  { id: id(9), slug: "fireplace-cheer", name: "Fireplace Cheer", category: "traditional", image: img("fireplace-cheer"), message: "Warmest Christmas wishes from our home to yours.", font: "serif", textColor: "#ffffff", backgroundColor: "#7f1d1d" },
  { id: id(10), slug: "happy-holiday", name: "Happy Holiday", category: "cute", image: img("happy-holiday"), message: "Happy holidays! Stay warm and cosy.", font: "handwritten", textColor: "#1e3a8a", backgroundColor: "#dbeafe" },
];
