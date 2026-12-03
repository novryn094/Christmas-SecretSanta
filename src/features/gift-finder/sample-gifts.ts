/**
 * The starter catalogue. `supabase/seed.sql` inserts the same items, and in
 * development the Gift Finder falls back to this list when Supabase isn't
 * reachable, so the page can be worked on before the database is set up.
 * Real products will come from the provider feed later.
 *
 * Kept free of runtime imports so a script can read it directly.
 */
import type { GiftBadge, GiftCategorySlug, GiftRecipient } from "./options";

export type SampleGift = {
  id: string;
  name: string;
  description: string;
  category: GiftCategorySlug;
  price: number;
  rating: number;
  reviewCount: number;
  badge: GiftBadge | null;
  recipients: GiftRecipient[];
  image: string | null;
};

const img = (name: string) => `/images/gifts/products/${name}.webp`;
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

export const SAMPLE_GIFTS: SampleGift[] = [
  { id: id(1), name: "Nintendo Switch", description: "Handheld and TV games console for the whole family.", category: "toys-games", price: 299.99, rating: 4.8, reviewCount: 2300, badge: "best-seller", recipients: ["kids", "men", "women", "friends"], image: img("game-console") },
  { id: id(2), name: "Wireless Earbuds", description: "Compact earbuds with a charging case.", category: "electronics", price: 79.99, rating: 4.7, reviewCount: 1800, badge: "popular", recipients: ["men", "women", "friends"], image: img("wireless-earbuds") },
  { id: id(3), name: "LEGO Building Set", description: "A city rescue helicopter to build and play with.", category: "toys-games", price: 34.99, rating: 4.8, reviewCount: 1200, badge: "great-value", recipients: ["kids"], image: img("building-set") },
  { id: id(4), name: "Teddy Bear", description: "A soft, cuddly bear in a red Christmas scarf.", category: "toys-games", price: 24.99, rating: 4.9, reviewCount: 1500, badge: "for-kids", recipients: ["kids"], image: img("teddy-bear") },
  { id: id(5), name: "Smart Watch", description: "Fitness tracking, notifications and a week of battery.", category: "electronics", price: 129.99, rating: 4.7, reviewCount: 1100, badge: "christmas-favourite", recipients: ["men", "women"], image: img("smart-watch") },
  { id: id(6), name: "Mini Drone", description: "An easy-to-fly camera drone for beginners.", category: "electronics", price: 49.99, rating: 4.6, reviewCount: 987, badge: "new", recipients: ["kids", "men", "friends"], image: img("mini-drone") },
  { id: id(7), name: "Perfume Gift Set", description: "A warm, sweet fragrance in a festive gift box.", category: "beauty-self-care", price: 59.99, rating: 4.8, reviewCount: 745, badge: "for-her", recipients: ["women"], image: img("perfume-set") },
  { id: id(8), name: "Noise Cancelling Headphones", description: "Over-ear headphones for quiet journeys.", category: "electronics", price: 99.99, rating: 4.7, reviewCount: 642, badge: "for-him", recipients: ["men", "friends"], image: img("headphones") },
  { id: id(9), name: "Reusable Water Bottle", description: "Insulated steel bottle with a Christmas tree print.", category: "sports-outdoor", price: 19.99, rating: 4.6, reviewCount: 521, badge: "eco-friendly", recipients: ["men", "women", "kids", "friends"], image: img("water-bottle") },
  { id: id(10), name: "Christmas Socks", description: "Chunky knitted socks with a Nordic pattern.", category: "fashion-accessories", price: 14.99, rating: 4.7, reviewCount: 498, badge: "under-20", recipients: ["men", "women", "kids", "friends"], image: img("christmas-socks") },
  { id: id(11), name: "Knitted Reindeer Blanket", description: "Soft oversized throw for long winter evenings.", category: "home-lifestyle", price: 39, rating: 4.5, reviewCount: 410, badge: null, recipients: ["men", "women", "friends"], image: null },
  { id: id(12), name: "Scented Candle Trio", description: "Cinnamon, pine and orange candles in tins.", category: "home-lifestyle", price: 24, rating: 4.6, reviewCount: 380, badge: null, recipients: ["women", "friends"], image: null },
  { id: id(13), name: "Gingerbread Baking Kit", description: "Cutters, icing bags and a family recipe card.", category: "home-lifestyle", price: 28, rating: 4.4, reviewCount: 260, badge: null, recipients: ["kids"], image: null },
  { id: id(14), name: "Hot Chocolate Gift Set", description: "Three cocoas, marshmallows and a mug.", category: "home-lifestyle", price: 22, rating: 4.7, reviewCount: 455, badge: "popular", recipients: ["men", "women", "friends"], image: null },
  { id: id(15), name: "Instant Print Camera", description: "Prints photos on the spot at parties.", category: "electronics", price: 79, rating: 4.5, reviewCount: 330, badge: null, recipients: ["women", "friends"], image: null },
  { id: id(16), name: "Illustrated Christmas Stories", description: "A hardback collection of classic winter tales.", category: "books-learning", price: 19, rating: 4.8, reviewCount: 290, badge: "under-20", recipients: ["kids"], image: null },
  { id: id(17), name: "Beginner Watercolour Set", description: "Paints, brushes and a guided sketchbook.", category: "books-learning", price: 32, rating: 4.5, reviewCount: 175, badge: null, recipients: ["women", "friends"], image: null },
  { id: id(18), name: "Build-Your-Own Snow Globe", description: "Craft kit with figures, glitter and globes.", category: "toys-games", price: 18, rating: 4.3, reviewCount: 140, badge: "for-kids", recipients: ["kids"], image: null },
  { id: id(19), name: "Wooden Train Set", description: "Thirty-piece track with a little steam engine.", category: "toys-games", price: 45, rating: 4.7, reviewCount: 220, badge: null, recipients: ["kids"], image: null },
  { id: id(20), name: "Cashmere-Blend Scarf", description: "A soft, warm scarf in a gift box.", category: "fashion-accessories", price: 35, rating: 4.6, reviewCount: 310, badge: null, recipients: ["men", "women"], image: null },
  { id: id(21), name: "Leather Wallet", description: "Slim wallet with room for cards and notes.", category: "fashion-accessories", price: 29.99, rating: 4.5, reviewCount: 270, badge: "for-him", recipients: ["men"], image: null },
  { id: id(22), name: "Skincare Gift Box", description: "Cleanser, serum and moisturiser minis.", category: "beauty-self-care", price: 42, rating: 4.6, reviewCount: 360, badge: "for-her", recipients: ["women"], image: null },
  { id: id(23), name: "Yoga Mat", description: "Non-slip mat with a carry strap.", category: "sports-outdoor", price: 27.5, rating: 4.5, reviewCount: 240, badge: null, recipients: ["men", "women", "friends"], image: null },
  { id: id(24), name: "Insulated Camping Mug", description: "Keeps cocoa hot on frosty walks.", category: "sports-outdoor", price: 16.99, rating: 4.4, reviewCount: 190, badge: "eco-friendly", recipients: ["men", "friends"], image: null },
  { id: id(25), name: "Knitting Starter Kit", description: "Yarn, needles and a pattern for a first scarf.", category: "home-lifestyle", price: 27, rating: 4.3, reviewCount: 120, badge: null, recipients: ["women", "friends"], image: null },
];
