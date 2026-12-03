export const SITE_NAME = "SecretSanta";

export const ROUTES = {
  home: "/",
  explore: "/explore",
  gifts: "/gifts",
  cards: "/cards",
  createCard: "/cards/create",
  games: "/games",
  advent: "/advent",
  workshop: "/workshop",
  secretSanta: "/secret-santa",
  signIn: "/sign-in",
  signUp: "/sign-up",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  authCallback: "/auth/callback",
  dashboard: "/dashboard",
  profile: "/profile",
  wishlist: "/wishlist",
  myCards: "/my-cards",
  myGames: "/my-games",
  adventProgress: "/advent-progress",
  myGroups: "/my-groups",
  settings: "/settings",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;

/** Routes in the (dashboard) group: signed-out visitors are sent to sign-in. */
export const PROTECTED_PATH_PREFIXES = [
  ROUTES.dashboard,
  ROUTES.profile,
  ROUTES.wishlist,
  ROUTES.myCards,
  ROUTES.myGames,
  ROUTES.adventProgress,
  ROUTES.myGroups,
  ROUTES.settings,
] as const;

export const MAIN_NAV = [
  { href: ROUTES.explore, label: "Explore", description: "Christmas traditions and stories from the community." },
  { href: ROUTES.gifts, label: "Gift Finder", description: "Search and filter gift ideas, then save them to your wishlist." },
  { href: ROUTES.cards, label: "Cards", description: "Pick a template, make it yours, then download or share it." },
  { href: ROUTES.games, label: "Games", description: "Festive games with scores and achievements." },
  { href: ROUTES.advent, label: "Advent", description: "Open a new door every day from 1 to 25 December." },
  { href: ROUTES.workshop, label: "Santa's Workshop", description: "Crafts, recipes and ideas from the workshop." },
  { href: ROUTES.secretSanta, label: "Secret Santa", description: "Organise a gift exchange and draw names fairly." },
] as const;

/** Pages that only make sense when signed out: signed-in visitors go to the dashboard. */
export const GUEST_ONLY_PATHS = [ROUTES.signIn, ROUTES.signUp, ROUTES.forgotPassword] as const;

/** Header links, in the order shown in the homepage design. */
export const HEADER_NAV = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.explore, label: "Explore" },
  { href: ROUTES.gifts, label: "Gifts" },
  { href: ROUTES.cards, label: "Cards" },
  { href: ROUTES.games, label: "Games" },
  { href: ROUTES.advent, label: "Advent Calendar" },
] as const;

export const FOOTER_NAV = [
  { href: ROUTES.about, label: "About" },
  { href: ROUTES.contact, label: "Contact" },
  { href: ROUTES.privacy, label: "Privacy" },
  { href: ROUTES.terms, label: "Terms" },
] as const;

// TODO: replace with SecretSanta's own social accounts.
export const SOCIAL_LINKS = [
  { network: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { network: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
  { network: "discord", label: "Discord", href: "https://discord.com/" },
  { network: "x", label: "X", href: "https://x.com/" },
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
] as const;

export const DASHBOARD_NAV = [
  { href: ROUTES.dashboard, label: "Overview" },
  { href: ROUTES.profile, label: "My Profile" },
  { href: ROUTES.wishlist, label: "My Wishlist" },
  { href: ROUTES.myCards, label: "My Cards" },
  { href: ROUTES.myGames, label: "My Games" },
  { href: ROUTES.adventProgress, label: "My Advent Progress" },
  { href: ROUTES.myGroups, label: "My Groups" },
  { href: ROUTES.settings, label: "Settings" },
  { href: ROUTES.contact, label: "Help & Support" },
] as const;

export const ADVENT_DOOR_COUNT = 25;
export const SECRET_SANTA_MIN_MEMBERS = 3;
