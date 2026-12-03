import { ROUTES } from "@/lib/constants";

export type ExploreIdea = { title: string; text: string; href: string; cta: string };

export type ExploreCategory = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  /** Card background, matching the soft tints in the design. */
  tint: string;
  ideas: ExploreIdea[];
};

export const EXPLORE_CATEGORIES: ExploreCategory[] = [
  {
    slug: "christmas-activities",
    title: "Christmas Activities",
    tagline: "Fun for everyone",
    description: "Festive things to do on your own, with family or with the whole office.",
    icon: "/images/explore/icon-activities.webp",
    tint: "from-rose-100/90 to-white/85",
    ideas: [
      { title: "Play a festive game", text: "Memory match, quizzes and more, with scores to beat.", href: ROUTES.games, cta: "Play games" },
      { title: "Make a Christmas card", text: "Pick a template, write your message and share it.", href: ROUTES.cards, cta: "Create a card" },
      { title: "Run a Secret Santa", text: "Invite friends, set a budget and draw names fairly.", href: ROUTES.secretSanta, cta: "Get started" },
    ],
  },
  {
    slug: "festive-traditions",
    title: "Festive Traditions",
    tagline: "Learn and celebrate",
    description: "The customs that make the season special, old and new, from around the world.",
    icon: "/images/explore/icon-traditions.webp",
    tint: "from-sky-100/90 to-white/85",
    ideas: [
      { title: "Count down with Advent", text: "A fact, recipe, craft or story behind every door.", href: ROUTES.advent, cta: "Open the calendar" },
      { title: "Send season's greetings", text: "Keep the card-sending tradition alive, the easy way.", href: ROUTES.cards, cta: "Create a card" },
      { title: "Swap gifts with Secret Santa", text: "One of the best-loved office and family traditions.", href: ROUTES.secretSanta, cta: "Start an exchange" },
    ],
  },
  {
    slug: "christmas-experiences",
    title: "Christmas Experiences",
    tagline: "Feel the magic",
    description: "Little moments of wonder to enjoy all through December.",
    icon: "/images/explore/icon-experiences.webp",
    tint: "from-orange-100/80 to-white/85",
    ideas: [
      { title: "Visit Santa's Workshop", text: "Write a letter, build a wishlist and say hello to Santa.", href: ROUTES.workshop, cta: "Visit the workshop" },
      { title: "Open today's door", text: "A new surprise is waiting every day until Christmas.", href: ROUTES.advent, cta: "Open the calendar" },
      { title: "Challenge your family", text: "Play together and see who tops the leaderboard.", href: ROUTES.games, cta: "Play games" },
    ],
  },
  {
    slug: "featured-attractions",
    title: "Featured Attractions",
    tagline: "Explore more",
    description: "The most popular corners of SecretSanta this season.",
    icon: "/images/explore/icon-attractions.webp",
    tint: "from-emerald-100/80 to-white/85",
    ideas: [
      { title: "Gift Finder", text: "Search gift ideas by person, interest and budget.", href: ROUTES.gifts, cta: "Find gifts" },
      { title: "Advent Calendar", text: "25 doors, 25 surprises and rewards along the way.", href: ROUTES.advent, cta: "Open the calendar" },
      { title: "Santa's Workshop", text: "Crafts, recipes and ideas from the elves.", href: ROUTES.workshop, cta: "Visit the workshop" },
    ],
  },
  {
    slug: "hidden-surprises",
    title: "Hidden Surprises",
    tagline: "Discover delights",
    description: "Rewards, secrets and little treats tucked away around the site.",
    icon: "/images/explore/icon-surprises.webp",
    tint: "from-pink-100/90 to-white/85",
    ideas: [
      { title: "Advent rewards", text: "Open doors to collect points and unlock milestones.", href: ROUTES.advent, cta: "Start collecting" },
      { title: "Game achievements", text: "Earn badges as you play and improve your scores.", href: ROUTES.games, cta: "Play games" },
      { title: "The big reveal", text: "Find out who you're buying for in your Secret Santa.", href: ROUTES.secretSanta, cta: "Join an exchange" },
    ],
  },
  {
    slug: "winter-wonderland",
    title: "Winter Wonderland",
    tagline: "Step into magic",
    description: "Snowy scenes, cosy crafts and frosty fun for chilly days.",
    icon: "/images/explore/icon-wonderland.webp",
    tint: "from-violet-100/90 to-white/85",
    ideas: [
      { title: "Snowy card designs", text: "Send a winter scene to everyone on your list.", href: ROUTES.cards, cta: "Create a card" },
      { title: "Cosy crafts", text: "Paper snowflakes, garlands and more from the workshop.", href: ROUTES.workshop, cta: "Get crafting" },
      { title: "Frosty games", text: "Catch falling presents before they hit the snow.", href: ROUTES.games, cta: "Play games" },
    ],
  },
];

export function getExploreCategory(slug: string) {
  return EXPLORE_CATEGORIES.find((category) => category.slug === slug);
}

export const EXPLORE_HIGHLIGHTS = [
  {
    badge: "Don't Miss",
    badgeClass: "bg-rose-100 text-rose-700",
    title: "Advent Calendar",
    text: "Open a new door every day and discover special surprises!",
    href: ROUTES.advent,
    cta: "Explore Now",
    image: "/images/explore/highlight-advent.webp",
    size: [252, 212],
    tint: "from-white/90 to-rose-50",
  },
  {
    badge: "Magical",
    badgeClass: "bg-emerald-100 text-emerald-800",
    title: "Santa's Workshop",
    text: "Write a letter, create a wishlist and meet Santa!",
    href: ROUTES.workshop,
    cta: "Visit Workshop",
    image: "/images/explore/highlight-workshop.webp",
    size: [232, 212],
    tint: "from-white/90 to-orange-50",
  },
  {
    badge: "Play & Enjoy",
    badgeClass: "bg-amber-100 text-amber-800",
    title: "Christmas Games",
    text: "Test your skills with fun festive games!",
    href: ROUTES.games,
    cta: "Play Now",
    image: "/images/explore/highlight-games.webp",
    size: [248, 212],
    tint: "from-white/90 to-sky-50",
  },
] as const;
