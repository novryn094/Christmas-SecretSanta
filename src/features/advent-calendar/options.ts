export const ADVENT_DAYS = 25;

export const SURPRISE_TYPES = {
  fact: { label: "Fun Fact", emoji: "💡" },
  recipe: { label: "Festive Recipe", emoji: "🍪" },
  craft: { label: "Christmas Craft", emoji: "✂️" },
  story: { label: "Little Story", emoji: "📖" },
  game: { label: "Game Challenge", emoji: "🎮" },
  reward: { label: "Special Reward", emoji: "🎁" },
} as const;

export type SurpriseType = keyof typeof SURPRISE_TYPES;

export const surpriseType = (value: string) =>
  SURPRISE_TYPES[value as SurpriseType] ?? { label: "Surprise", emoji: "✨" };

/**
 * Where each door sits on the calendar picture, as percentages of the picture
 * (1045 × 950, cut from the mockup at x 255, y 15). Doors run left to right, top to bottom.
 */
const COLUMNS = [413, 557, 700, 843, 985];
const ROWS = [418, 527, 635, 742, 850];
export const DOOR_BOXES = Array.from({ length: ADVENT_DAYS }, (_, i) => ({
  day: i + 1,
  left: ((COLUMNS[i % 5] - 255) / 1045) * 100,
  top: ((ROWS[Math.floor(i / 5)] - 15) / 950) * 100,
  width: (123 / 1045) * 100,
  height: (104 / 950) * 100,
}));

/**
 * A door opens at local midnight in the earliest time zone (UTC+14), matching
 * advent_door_is_open() in the database. The page also checks the visitor's own date.
 */
export function doorIsOpenSomewhere(day: number, now: Date) {
  const kiritimati = new Date(now.getTime() + 14 * 3_600_000);
  return kiritimati.getUTCMonth() === 11 && kiritimati.getUTCDate() >= day;
}
