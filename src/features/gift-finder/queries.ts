import "server-only";

import { getCurrentUser } from "@/features/authentication/queries";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

import { BUDGET_MAX, GIFT_BADGES, GIFTS_PER_PAGE, type GiftBadge } from "./options";
import { SAMPLE_GIFTS } from "./sample-gifts";
import type { GiftFilters } from "./search-params";

export type GiftItem = {
  id: string;
  name: string;
  price: number | null;
  currency: string;
  imageUrl: string | null;
  externalUrl: string | null;
  rating: number | null;
  reviewCount: number;
  badge: GiftBadge | null;
};

export type GiftSearchResult = {
  gifts: GiftItem[];
  total: number;
  pageCount: number;
  /** "sample" means Supabase wasn't reachable in development and the starter list is shown. */
  source: "database" | "sample";
  savedIds: Set<string>;
};

const isBadge = (value: string | null): value is GiftBadge => value !== null && value in GIFT_BADGES;

/** Escapes `%`, `_` and `\` so a search term is matched literally by ILIKE. */
const likePattern = (term: string) => `%${term.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

export async function searchGifts(filters: GiftFilters): Promise<GiftSearchResult> {
  if (!isSupabaseConfigured()) return sampleResult(filters);

  try {
    return await databaseResult(filters);
  } catch (error) {
    if (process.env.NODE_ENV !== "development") throw error;
    console.warn("Gift Finder: Supabase unavailable, showing sample gifts.", error);
    return sampleResult(filters);
  }
}

async function databaseResult(filters: GiftFilters): Promise<GiftSearchResult> {
  const supabase = await createClient();
  const from = (filters.page - 1) * GIFTS_PER_PAGE;

  let categoryId: string | null = null;
  if (filters.category) {
    const { data, error } = await supabase
      .from("gift_categories")
      .select("id")
      .eq("slug", filters.category)
      .maybeSingle();
    if (error) throw error;
    if (!data) return { gifts: [], total: 0, pageCount: 0, source: "database", savedIds: new Set() };
    categoryId = data.id;
  }

  let query = supabase
    .from("gifts")
    .select("id, name, price, currency, image_url, external_url, rating, review_count, badge", {
      count: "exact",
    })
    .eq("is_active", true);

  if (categoryId) query = query.eq("category_id", categoryId);
  if (filters.recipient) query = query.contains("recipients", [filters.recipient]);
  if (filters.q) query = query.ilike("name", likePattern(filters.q));
  if (filters.min > 0) query = query.gte("price", filters.min);
  if (filters.max < BUDGET_MAX) query = query.lte("price", filters.max);

  switch (filters.sort) {
    case "rating":
      query = query.order("rating", { ascending: false, nullsFirst: false }).order("review_count", { ascending: false });
      break;
    case "price-asc":
      query = query.order("price", { ascending: true, nullsFirst: false });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false, nullsFirst: false });
      break;
    case "newest":
      query = query.order("created_at", { ascending: false });
      break;
    default:
      query = query.order("review_count", { ascending: false }).order("rating", { ascending: false, nullsFirst: false });
  }

  const { data, count, error } = await query.order("id").range(from, from + GIFTS_PER_PAGE - 1);
  // PostgREST answers 416 when the page is past the end; treat that as an empty page.
  if (error && error.code !== "PGRST103") throw error;

  const gifts: GiftItem[] = (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    price: row.price,
    currency: row.currency,
    imageUrl: row.image_url,
    externalUrl: row.external_url,
    rating: row.rating,
    reviewCount: row.review_count,
    badge: isBadge(row.badge) ? row.badge : null,
  }));

  const total = count ?? 0;
  return {
    gifts,
    total,
    pageCount: Math.ceil(total / GIFTS_PER_PAGE),
    source: "database",
    savedIds: await savedGiftIds(gifts.map((g) => g.id)),
  };
}

/** Which of these gifts the signed-in user already has on their wishlist. */
async function savedGiftIds(giftIds: string[]) {
  const user = await getCurrentUser();
  if (!user || giftIds.length === 0) return new Set<string>();

  const supabase = await createClient();
  const { data } = await supabase
    .from("wishlists")
    .select("gift_id")
    .eq("user_id", user.id)
    .in("gift_id", giftIds);
  return new Set((data ?? []).map((row) => row.gift_id));
}

function sampleResult(filters: GiftFilters): GiftSearchResult {
  const term = filters.q.toLowerCase();
  const matches = SAMPLE_GIFTS.filter(
    (g) =>
      (!filters.category || g.category === filters.category) &&
      (!filters.recipient || g.recipients.includes(filters.recipient)) &&
      (!term || g.name.toLowerCase().includes(term)) &&
      g.price >= filters.min &&
      (filters.max >= BUDGET_MAX || g.price <= filters.max),
  );

  const order = SAMPLE_GIFTS.map((g) => g.id);
  matches.sort((a, b) => {
    switch (filters.sort) {
      case "rating":
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "newest":
        return order.indexOf(b.id) - order.indexOf(a.id);
      default:
        return b.reviewCount - a.reviewCount || b.rating - a.rating;
    }
  });

  const from = (filters.page - 1) * GIFTS_PER_PAGE;
  return {
    gifts: matches.slice(from, from + GIFTS_PER_PAGE).map((g) => ({
      id: g.id,
      name: g.name,
      price: g.price,
      currency: "GBP",
      imageUrl: g.image,
      externalUrl: null,
      rating: g.rating,
      reviewCount: g.reviewCount,
      badge: g.badge,
    })),
    total: matches.length,
    pageCount: Math.ceil(matches.length / GIFTS_PER_PAGE),
    source: "sample",
    savedIds: new Set(),
  };
}
