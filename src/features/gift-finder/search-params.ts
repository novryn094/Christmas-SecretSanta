import { ROUTES } from "@/lib/constants";

import {
  BUDGET_MAX,
  GIFT_CATEGORIES,
  GIFT_RECIPIENTS,
  GIFT_SORTS,
  type GiftCategorySlug,
  type GiftRecipient,
  type GiftSort,
} from "./options";

export type GiftSearchParams = Promise<Record<string, string | string[] | undefined>>;

export type GiftView = "grid" | "list";

export type GiftFilters = {
  q: string;
  category: GiftCategorySlug | null;
  recipient: GiftRecipient | null;
  min: number;
  max: number;
  sort: GiftSort;
  page: number;
  view: GiftView;
};

export const DEFAULT_GIFT_FILTERS: GiftFilters = {
  q: "",
  category: null,
  recipient: null,
  min: 0,
  max: BUDGET_MAX,
  sort: "popular",
  page: 1,
  view: "grid",
};

function first(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

function oneOf<T extends string>(value: string, allowed: readonly T[]): T | null {
  return (allowed as readonly string[]).includes(value) ? (value as T) : null;
}

function wholeNumber(value: string, fallback: number, min: number, max: number) {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : fallback;
}

/**
 * Reads the Gift Finder's URL: `q`, `category`, `for`, `min`, `max`, `sort`,
 * `page` and `view`. Anything unknown or out of range falls back to the default.
 */
export function parseGiftFilters(params: Record<string, string | string[] | undefined>): GiftFilters {
  let min = wholeNumber(first(params.min), 0, 0, BUDGET_MAX);
  let max = wholeNumber(first(params.max), BUDGET_MAX, 0, BUDGET_MAX);
  if (min > max) [min, max] = [max, min];

  return {
    q: first(params.q).slice(0, 80),
    category: oneOf(first(params.category), GIFT_CATEGORIES.map((c) => c.slug)),
    recipient: oneOf(first(params.for), GIFT_RECIPIENTS.map((r) => r.value)),
    min,
    max,
    sort: oneOf(first(params.sort), GIFT_SORTS.map((s) => s.value)) ?? "popular",
    page: wholeNumber(first(params.page), 1, 1, 10_000),
    view: first(params.view) === "list" ? "list" : "grid",
  };
}

/** A `/gifts?...` link for these filters, leaving out anything at its default. */
export function giftFinderHref(filters: GiftFilters, changes: Partial<GiftFilters> = {}) {
  const f = { ...filters, ...changes };
  const query = new URLSearchParams();
  if (f.q) query.set("q", f.q);
  if (f.category) query.set("category", f.category);
  if (f.recipient) query.set("for", f.recipient);
  if (f.min > 0) query.set("min", String(f.min));
  if (f.max < BUDGET_MAX) query.set("max", String(f.max));
  if (f.sort !== DEFAULT_GIFT_FILTERS.sort) query.set("sort", f.sort);
  if (f.view !== DEFAULT_GIFT_FILTERS.view) query.set("view", f.view);
  if (f.page > 1) query.set("page", String(f.page));
  const search = query.toString();
  return search ? `${ROUTES.gifts}?${search}` : ROUTES.gifts;
}

export function hasActiveFilters(filters: GiftFilters) {
  return Boolean(
    filters.q || filters.category || filters.recipient || filters.min > 0 || filters.max < BUDGET_MAX,
  );
}
