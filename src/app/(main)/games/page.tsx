import type { Metadata } from "next";
import { Suspense } from "react";

import { GameCatalogue, GameCatalogueSkeleton } from "@/features/christmas-games/components/game-catalogue";
import {
  LeaderboardPanel,
  LeaderboardPanelSkeleton,
  PlayTogetherPanel,
} from "@/features/christmas-games/components/game-side-panels";
import { GamesBanner } from "@/features/christmas-games/components/games-banner";
import { GamesHero } from "@/features/christmas-games/components/games-hero";
import type { GameSearchParams } from "@/features/christmas-games/search-params";

export const metadata: Metadata = {
  title: "Christmas Games",
  description: "Festive puzzles, quizzes and arcade games, with a leaderboard to climb.",
};

export default function GamesPage({ searchParams }: { searchParams: GameSearchParams }) {
  return (
    <>
      <GamesHero />
      <section
        id="games"
        aria-label="Games"
        className="mx-auto grid max-w-[96rem] scroll-mt-20 items-start gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_18rem] lg:gap-5"
      >
        <Suspense fallback={<GameCatalogueSkeleton />}>
          <GameCatalogue searchParams={searchParams} />
        </Suspense>
        <div className="space-y-4 lg:sticky lg:top-20">
          <PlayTogetherPanel />
          <Suspense fallback={<LeaderboardPanelSkeleton />}>
            <LeaderboardPanel />
          </Suspense>
        </div>
      </section>
      <GamesBanner />
    </>
  );
}
