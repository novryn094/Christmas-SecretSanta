/** Filter, sort and badge choices for the Gift Finder. Imported by client and server code. */

export const GIFT_CATEGORIES = [
  { slug: "toys-games", name: "Toys & Games", emoji: "🧸" },
  { slug: "electronics", name: "Electronics", emoji: "💻" },
  { slug: "books-learning", name: "Books & Learning", emoji: "📚" },
  { slug: "fashion-accessories", name: "Fashion & Accessories", emoji: "👜" },
  { slug: "home-lifestyle", name: "Home & Lifestyle", emoji: "🏠" },
  { slug: "beauty-self-care", name: "Beauty & Self-Care", emoji: "💖" },
  { slug: "sports-outdoor", name: "Sports & Outdoor", emoji: "⚽" },
] as const;

export type GiftCategorySlug = (typeof GIFT_CATEGORIES)[number]["slug"];

export const GIFT_RECIPIENTS = [
  { value: "men", label: "Men", emoji: "👨" },
  { value: "women", label: "Women", emoji: "👩" },
  { value: "kids", label: "Kids", emoji: "🧒" },
  { value: "friends", label: "Friends", emoji: "🧑‍🤝‍🧑" },
] as const;

export type GiftRecipient = (typeof GIFT_RECIPIENTS)[number]["value"];

/** Must match the `gifts.badge` check constraint. */
export const GIFT_BADGES = {
  "best-seller": { label: "Best Seller", className: "bg-festive-red text-white" },
  popular: { label: "Popular", className: "bg-festive-green text-white" },
  "great-value": { label: "Great Value", className: "bg-orange-500 text-white" },
  "for-kids": { label: "For Kids", className: "bg-violet-100 text-violet-700" },
  "christmas-favourite": { label: "Christmas Favourite", className: "bg-emerald-100 text-emerald-800" },
  new: { label: "New", className: "bg-lime-100 text-lime-800" },
  "for-her": { label: "For Her", className: "bg-pink-100 text-pink-700" },
  "for-him": { label: "For Him", className: "bg-blue-600 text-white" },
  "eco-friendly": { label: "Eco Friendly", className: "bg-green-100 text-green-800" },
  "under-20": { label: "Under £20", className: "bg-purple-100 text-purple-700" },
} as const;

export type GiftBadge = keyof typeof GIFT_BADGES;

export const GIFT_SORTS = [
  { value: "popular", label: "Popularity" },
  { value: "rating", label: "Top Rated" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
] as const;

export type GiftSort = (typeof GIFT_SORTS)[number]["value"];

/** The budget slider runs from 0 to this; the top value means "and above". */
export const BUDGET_MAX = 100;
export const BUDGET_STEP = 5;
export const GIFTS_PER_PAGE = 10;
