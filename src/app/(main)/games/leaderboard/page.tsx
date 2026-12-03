import { ArrowLeftIcon, TrophyIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { PlayerAvatar } from "@/features/christmas-games/components/player-avatar";
import { getLeaderboard } from "@/features/christmas-games/queries";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Game Leaderboard",
  description: "The top players across all SecretSanta games.",
};

const MEDALS = ["bg-amber-100 text-amber-800", "bg-slate-200 text-slate-700", "bg-orange-100 text-orange-800"];

export default function LeaderboardPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:py-12">
      <Link href={`${ROUTES.games}#games`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-festive-green hover:underline">
        <ArrowLeftIcon aria-hidden className="size-4" /> Back to games
      </Link>
      <h1 className="mt-4 flex items-center gap-3 text-4xl font-bold sm:text-5xl">
        <TrophyIcon aria-hidden className="size-10 fill-festive-gold/70 text-amber-600" /> Game Leaderboard
      </h1>
      <p className="mt-2 text-foreground/80">
        Each player&apos;s best score in every game, added together. Play more games to climb the board!
      </p>
      <Suspense fallback={<div aria-hidden className="mt-6 h-80 animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />}>
        <Rankings />
      </Suspense>
    </div>
  );
}

async function Rankings() {
  const { entries } = await getLeaderboard(25);
  const score = new Intl.NumberFormat("en-GB");

  if (entries.length === 0) {
    return (
      <p className="mt-6 rounded-2xl bg-white/85 px-6 py-10 text-center text-foreground/75 ring-1 ring-white dark:bg-card dark:ring-white/10">
        No scores yet. Play a game and be the first on the board!
      </p>
    );
  }

  return (
    <ol className="mt-6 space-y-2">
      {entries.map((entry) => (
        <li
          key={entry.userId}
          className="flex items-center gap-4 rounded-2xl bg-white/85 px-4 py-3 shadow-sm ring-1 ring-white dark:bg-card dark:ring-white/10"
        >
          <span className={cn("grid size-8 place-items-center rounded-full text-sm font-bold", MEDALS[entry.place - 1] ?? "bg-white/0")}>
            {entry.place}
          </span>
          <PlayerAvatar name={entry.displayName} url={entry.avatarUrl} className="size-10" />
          <span className="min-w-0 flex-1 truncate font-semibold">{entry.displayName}</span>
          <span className="text-lg font-bold tabular-nums">{score.format(entry.totalScore)}</span>
        </li>
      ))}
    </ol>
  );
}
