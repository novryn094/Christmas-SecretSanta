import { ArrowRightIcon, GiftIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { greenPill } from "@/components/christmas/pill";
import { AdventBoard } from "@/features/advent-calendar/components/advent-board";
import { getAdventCalendar } from "@/features/advent-calendar/queries";

export const metadata: Metadata = {
  title: "Advent Calendar",
  description: "Open a new door each day from 1 to 25 December and enjoy a festive surprise.",
};

function AdventIntro() {
  return (
    <>
      <p className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-black/5 dark:bg-white/10">
        <GiftIcon aria-hidden className="size-4 text-festive-red" />
        Advent Calendar
      </p>
      <h1 className="mt-4 text-5xl leading-[0.95] font-bold sm:text-7xl xl:text-7xl 2xl:text-[5.5rem]">Advent Calendar</h1>
      <p className="mt-4 max-w-sm text-base leading-relaxed text-foreground/85 sm:text-lg">
        Open a new door each day in December and enjoy magical surprises!
      </p>
      <Link href="#doors" className={greenPill("lg", "mt-6")}>
        Start Countdown <ArrowRightIcon aria-hidden className="size-5" />
      </Link>
    </>
  );
}

async function AdventCalendar() {
  const calendar = await getAdventCalendar();
  return (
    <AdventBoard calendar={calendar}>
      <AdventIntro />
    </AdventBoard>
  );
}

export default function AdventPage() {
  return (
    <Suspense
      fallback={
        <AdventBoard calendar={null}>
          <AdventIntro />
        </AdventBoard>
      }
    >
      <AdventCalendar />
    </Suspense>
  );
}
