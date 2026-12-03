import { ROUTES } from "@/lib/constants";

import { CARD_CATEGORIES, type CardCategorySlug } from "./options";

export type CardSearchParams = Promise<Record<string, string | string[] | undefined>>;

export type CardFilters = { category: CardCategorySlug | null; q: string };

function first(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

/** Reads `?category=` and `?q=` for the template gallery. */
export function parseCardFilters(params: Record<string, string | string[] | undefined>): CardFilters {
  const category = first(params.category);
  return {
    category: CARD_CATEGORIES.some((c) => c.slug === category) ? (category as CardCategorySlug) : null,
    q: first(params.q).slice(0, 60),
  };
}

export function cardGalleryHref(filters: CardFilters, changes: Partial<CardFilters> = {}) {
  const f = { ...filters, ...changes };
  const query = new URLSearchParams();
  if (f.category) query.set("category", f.category);
  if (f.q) query.set("q", f.q);
  const search = query.toString();
  return `${ROUTES.cards}${search ? `?${search}` : ""}`;
}

export function createCardHref(templateSlug?: string) {
  return templateSlug ? `${ROUTES.createCard}?template=${encodeURIComponent(templateSlug)}` : ROUTES.createCard;
}
