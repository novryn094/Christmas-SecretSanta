import "server-only";

import { cache } from "react";

import { getCurrentUser } from "@/features/authentication/queries";
import { likePattern, withSampleFallback } from "@/lib/supabase/sample-fallback";
import { createClient } from "@/lib/supabase/server";

import { cardCategoryName } from "./options";
import { SAMPLE_TEMPLATES } from "./sample-templates";
import type { CardFilters } from "./search-params";

export type CardTemplate = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  imageUrl: string | null;
  message: string;
};

export type TemplateGallery = {
  templates: CardTemplate[];
  /** "sample" means Supabase wasn't reachable in development and the starter list is shown. */
  source: "database" | "sample";
  favouriteIds: Set<string>;
};


const SAMPLE: CardTemplate[] = SAMPLE_TEMPLATES.map((t) => ({
  id: t.id,
  slug: t.slug,
  name: t.name,
  category: t.category,
  categoryName: cardCategoryName(t.category),
  imageUrl: t.image,
  message: t.message,
}));

export async function getTemplateGallery(filters: CardFilters): Promise<TemplateGallery> {
  const term = filters.q.toLowerCase();
  const matches = (t: CardTemplate) =>
    (!filters.category || t.category === filters.category) &&
    (!term || t.name.toLowerCase().includes(term));

  return withSampleFallback(
    "Cards",
    async () => {
      const supabase = await createClient();
      let query = supabase
        .from("card_templates")
        .select("id, slug, name, category, background_url, default_message")
        .eq("is_active", true)
        .order("sort_order")
        .order("name");
      if (filters.category) query = query.eq("category", filters.category);
      if (filters.q) query = query.ilike("name", likePattern(filters.q));

      const { data, error } = await query;
      if (error) throw error;

      const templates = data.map(
        (row): CardTemplate => ({
          id: row.id,
          slug: row.slug,
          name: row.name,
          category: row.category,
          categoryName: cardCategoryName(row.category),
          imageUrl: row.background_url,
          message: row.default_message,
        }),
      );
      return { templates, favouriteIds: await favouriteTemplateIds() };
    },
    () => ({ templates: SAMPLE.filter(matches), favouriteIds: new Set<string>() }),
  );
}

/** One template by slug, for the card editor. */
export const getCardTemplate = cache(async (slug: string) => {
  const result = await withSampleFallback(
    "Cards",
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("card_templates")
        .select("id, slug, name, category, background_url, default_message")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();
      if (error) throw error;
      const template: CardTemplate | null = data && {
        id: data.id,
        slug: data.slug,
        name: data.name,
        category: data.category,
        categoryName: cardCategoryName(data.category),
        imageUrl: data.background_url,
        message: data.default_message,
      };
      return { template };
    },
    () => ({ template: SAMPLE.find((t) => t.slug === slug) ?? null }),
  );
  return result.template;
});

async function favouriteTemplateIds() {
  const user = await getCurrentUser();
  if (!user) return new Set<string>();
  const supabase = await createClient();
  const { data } = await supabase.from("card_template_favourites").select("template_id").eq("user_id", user.id);
  return new Set((data ?? []).map((row) => row.template_id));
}
