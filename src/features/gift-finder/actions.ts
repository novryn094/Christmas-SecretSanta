"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { ROUTES } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

export type WishlistResult = { ok: true } | { ok: false; reason: "signed-out" | "invalid" | "error" };

const input = z.object({ giftId: z.uuid(), saved: z.boolean() });

/** Adds a gift to (saved = true) or removes it from the signed-in user's wishlist. */
export async function setWishlisted(giftId: string, saved: boolean): Promise<WishlistResult> {
  const parsed = input.safeParse({ giftId, saved });
  if (!parsed.success) return { ok: false, reason: "invalid" };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) return { ok: false, reason: "signed-out" };

  const { error } = parsed.data.saved
    ? await supabase
        .from("wishlists")
        .upsert({ user_id: userId, gift_id: parsed.data.giftId }, { onConflict: "user_id,gift_id", ignoreDuplicates: true })
    : await supabase.from("wishlists").delete().eq("user_id", userId).eq("gift_id", parsed.data.giftId);

  if (error) {
    console.error("Wishlist update failed", error);
    return { ok: false, reason: "error" };
  }

  revalidatePath(ROUTES.gifts);
  revalidatePath(ROUTES.wishlist);
  revalidatePath(ROUTES.profile);
  return { ok: true };
}
