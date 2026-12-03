import { ArrowRightIcon, TrophyIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";

import { getLeaderboard } from "../queries";
import { gamesHref, LEADERBOARD_HREF } from "../search-params";
import { PlayerAvatar } from "./player-avatar";

const score = new Intl.NumberFormat("en-GB");
const panel =
  "rounded-2xl p-5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white dark:from-card dark:to-card dark:ring-white/10";

export function PlayTogetherPanel() {
  return (
    <section aria-labelledby="play-together-title" className={`${panel} bg-gradient-to-b from-emerald-50 to-white/90 text-center`}>
      <h2 id="play-together-title" className="flex items-center justify-center gap-2 text-2xl font-bold">
        <TrophyIcon aria-hidden className="size-7 fill-festive-gold/70 text-amber-600" /> Play Together
      </h2>
      <p className="mt-2 text-sm text-foreground/80">Invite your friends and enjoy Christmas games together!</p>
      <Image src="/images/games/play-together.webp" alt="" width={277} height={112} className="mx-auto mt-3 w-full max-w-64" />
      <Link href={`${gamesHref({ category: "multiplayer", q: "" })}#games`} className={greenPill("lg", "-mt-2 w-full")}>
        Play With Friends <ArrowRightIcon aria-hidden className="size-5" />
      </Link>
    </section>
  );
}

export async function LeaderboardPanel() {
  const { entries } = await getLeaderboard(3);

  return (
    <section aria-labelledby="leaderboard-title" className={`${panel} bg-gradient-to-b from-rose-50 to-white/90`}>
      <h2 id="leaderboard-title" className="flex items-center gap-2 font-sans text-lg font-bold">
        <TrophyIcon aria-hidden className="size-6 fill-festive-gold/70 text-amber-600" /> Game Leaderboard
      </h2>
      {entries.length === 0 ? (
        <p className="mt-3 rounded-xl bg-white/80 px-4 py-5 text-center text-sm text-foreground/75 ring-1 ring-black/5 dark:bg-white/5">
          No scores yet. Play a game and be the first on the board!
        </p>
      ) : (
        <ol className="mt-3 space-y-2">
          {entries.map((entry) => (
            <li key={entry.userId} className="flex items-center gap-3 rounded-xl bg-white/85 px-3 py-2 text-sm shadow-sm ring-1 ring-black/5 dark:bg-white/5">
              <span className="w-4 text-center font-bold">{entry.place}</span>
              <PlayerAvatar name={entry.displayName} url={entry.avatarUrl} />
              <span className="min-w-0 flex-1 truncate font-medium">{entry.displayName}</span>
              <span className="font-semibold tabular-nums">{score.format(entry.totalScore)}</span>
            </li>
          ))}
        </ol>
      )}
      <Link
        href={LEADERBOARD_HREF}
        className="mx-auto mt-3 flex w-fit items-center gap-1 text-sm font-semibold text-festive-green hover:underline"
      >
        View More <ArrowRightIcon aria-hidden className="size-4" />
      </Link>
    </section>
  );
}

export function LeaderboardPanelSkeleton() {
  return <div aria-hidden className="h-64 animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />;
}
