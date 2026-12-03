import { Gamepad2Icon } from "lucide-react";
import Link from "next/link";

import { getCurrentUser } from "@/features/authentication/queries";
import { ROUTES } from "@/lib/constants";

import { getGameCatalogue } from "../queries";
import { gamesHref, parseGameFilters, type GameSearchParams } from "../search-params";
import { GameCard } from "./game-card";
import { GameToolbar } from "./game-toolbar";

const grid = "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4";

/** Category chips, search and the game grid. Reads the URL and the session, so render it inside Suspense. */
export async function GameCatalogue({ searchParams }: { searchParams: GameSearchParams }) {
  const filters = parseGameFilters(await searchParams);
  const [catalogue, user] = await Promise.all([getGameCatalogue(filters), getCurrentUser()]);
  const returnTo = gamesHref(filters);

  return (
    <>
      {/* Spans the grid and the side panels. Keyed so the search box resets when the URL changes. */}
      <div className="min-w-0 lg:col-span-2">
        <GameToolbar key={returnTo} filters={filters} />
        {catalogue.source === "sample" && (
          <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-900">
            Showing the starter games because Supabase isn&apos;t connected yet.
          </p>
        )}
      </div>

      <div className="min-w-0">
        <p role="status" className="sr-only">
          {catalogue.games.length === 1 ? "1 game" : `${catalogue.games.length} games`}
        </p>
        {catalogue.games.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/85 px-6 py-14 text-center ring-1 ring-white dark:bg-card dark:ring-white/10">
            <Gamepad2Icon aria-hidden className="size-10 text-festive-green" />
            <h3 className="text-2xl font-bold">No games found</h3>
            <p className="text-foreground/75">Try another search or pick a different category.</p>
            <Link href={`${ROUTES.games}#games`} scroll={false} className="font-semibold text-festive-green hover:underline">
              Show all games
            </Link>
          </div>
        ) : (
          <ul className={grid}>
            {catalogue.games.map((game, i) => (
              <li key={game.id} className="min-w-0">
                <GameCard
                  game={game}
                  favourite={catalogue.favouriteIds.has(game.id)}
                  signedIn={Boolean(user)}
                  returnTo={returnTo}
                  priority={i < 2}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export function GameCatalogueSkeleton() {
  return (
    <>
      <div aria-hidden className="h-14 animate-pulse rounded-2xl bg-white/60 lg:col-span-2 dark:bg-white/10" />
      <div aria-hidden className={grid}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-[4/3.4] animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />
        ))}
      </div>
    </>
  );
}
