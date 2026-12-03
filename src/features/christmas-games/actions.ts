"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { FavouriteResult } from "@/components/christmas/favourite-heart";
import { ROUTES } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

const input = z.object({ gameId: z.uuid(), saved: z.boolean() });

/** Marks a game as a favourite (saved = true) or removes the mark. */
export async function setGameFavourite(gameId: string, saved: boolean): Promise<FavouriteResult> {
  const parsed = input.safeParse({ gameId, saved });
  if (!parsed.success) return { ok: false, reason: "invalid" };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) return { ok: false, reason: "signed-out" };

  const { error } = parsed.data.saved
    ? await supabase
        .from("game_favourites")
        .upsert({ user_id: userId, game_id: parsed.data.gameId }, { onConflict: "user_id,game_id", ignoreDuplicates: true })
    : await supabase.from("game_favourites").delete().eq("user_id", userId).eq("game_id", parsed.data.gameId);

  if (error) {
    console.error("Favourite game update failed", error);
    return { ok: false, reason: "error" };
  }

  revalidatePath(ROUTES.games);
  return { ok: true };
}
