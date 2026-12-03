import "server-only";

import { connection } from "next/server";
import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

/** The signed-in user's id and profile, or null for guests. Cached per request. */
export const getCurrentUser = cache(async () => {
  // The session check compares the token's expiry with the current time, so it
  // must run per request, never while Next.js prerenders the page.
  await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, display_name, avatar_url")
    .eq("id", userId)
    .maybeSingle();

  return {
    id: userId,
    email: (data.claims.email as string | undefined) ?? null,
    displayName: profile?.display_name ?? "Elf",
    avatarUrl: profile?.avatar_url ?? null,
  };
});
