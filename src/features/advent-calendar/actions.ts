"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { ROUTES } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

import { ADVENT_DAYS } from "./options";

export type OpenDoorResult = { ok: true } | { ok: false; reason: "signed-out" | "locked" | "invalid" | "error" };

/** Records that the signed-in visitor opened a door. Locked doors are refused by the database. */
export async function recordDoorOpened(day: number): Promise<OpenDoorResult> {
  const parsed = z.number().int().min(1).max(ADVENT_DAYS).safeParse(day);
  if (!parsed.success) return { ok: false, reason: "invalid" };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims?.sub) return { ok: false, reason: "signed-out" };

  const { error } = await supabase.rpc("open_advent_door", { door_day: parsed.data });
  if (error) {
    if (error.code === "P0001") return { ok: false, reason: "locked" };
    console.error("Opening advent door failed", error);
    return { ok: false, reason: "error" };
  }

  revalidatePath(ROUTES.advent);
  revalidatePath(ROUTES.adventProgress);
  return { ok: true };
}
