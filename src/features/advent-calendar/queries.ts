import "server-only";

import { connection } from "next/server";

import { getCurrentUser } from "@/features/authentication/queries";
import { withSampleFallback } from "@/lib/supabase/sample-fallback";
import { createClient } from "@/lib/supabase/server";

import { doorIsOpenSomewhere } from "./options";
import { SAMPLE_DOORS } from "./sample-doors";

export type AdventDoor = { day: number; title: string; type: string; content: string };

export type AdventCalendarData = {
  /** Only doors that have opened somewhere in the world. Later doors stay secret. */
  doors: AdventDoor[];
  /** Days this visitor has already opened this year. Empty for guests. */
  openedDays: number[];
  signedIn: boolean;
  source: "database" | "sample";
};

export async function getAdventCalendar(): Promise<AdventCalendarData> {
  const user = await getCurrentUser();
  const calendar = await withSampleFallback(
    "Advent",
    async () => {
      const supabase = await createClient();
      // Row-level security only returns doors that are open, so no date filter is needed here.
      const doorsQuery = supabase.from("advent_doors").select("day, title, surprise_type, content").order("day");
      const progressQuery = user
        ? supabase.from("advent_progress").select("day").eq("user_id", user.id).eq("year", new Date().getUTCFullYear())
        : null;
      const [doors, progress] = await Promise.all([doorsQuery, progressQuery]);
      if (doors.error) throw doors.error;
      if (progress?.error) throw progress.error;
      return {
        doors: doors.data.map((d) => ({ day: d.day, title: d.title, type: d.surprise_type, content: d.content })),
        openedDays: progress?.data.map((p) => p.day) ?? [],
      };
    },
    () => ({ doors: [] as AdventDoor[], openedDays: [] as number[] }),
  );

  if (calendar.source === "sample") {
    await connection(); // the open doors depend on today's date
    const now = new Date();
    calendar.doors = SAMPLE_DOORS.filter((door) => doorIsOpenSomewhere(door.day, now));
  }

  return { ...calendar, signedIn: Boolean(user) };
}
