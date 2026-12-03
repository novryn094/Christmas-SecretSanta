"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { FavouriteResult } from "@/components/christmas/favourite-heart";
import { ROUTES } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

const input = z.object({ templateId: z.uuid(), saved: z.boolean() });

/** Marks a card template as a favourite (saved = true) or removes the mark. */
export async function setTemplateFavourite(templateId: string, saved: boolean): Promise<FavouriteResult> {
  const parsed = input.safeParse({ templateId, saved });
  if (!parsed.success) return { ok: false, reason: "invalid" };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) return { ok: false, reason: "signed-out" };

  const { error } = parsed.data.saved
    ? await supabase
        .from("card_template_favourites")
        .upsert(
          { user_id: userId, template_id: parsed.data.templateId },
          { onConflict: "user_id,template_id", ignoreDuplicates: true },
        )
    : await supabase
        .from("card_template_favourites")
        .delete()
        .eq("user_id", userId)
        .eq("template_id", parsed.data.templateId);

  if (error) {
    console.error("Favourite template update failed", error);
    return { ok: false, reason: "error" };
  }

  revalidatePath(ROUTES.cards);
  return { ok: true };
}
