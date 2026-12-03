import { ArrowRightIcon, Gamepad2Icon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { FavouriteHeart } from "@/components/christmas/favourite-heart";
import { greenPill } from "@/components/christmas/pill";
import { cn } from "@/lib/utils";

import { setGameFavourite } from "../actions";
import { GAME_BADGES } from "../options";
import type { GameItem } from "../queries";
import { gameHref } from "../search-params";

const plays = new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 });

type Props = { game: GameItem; favourite: boolean; signedIn: boolean; returnTo: string; priority?: boolean };

export function GameCard({ game, favourite, signedIn, returnTo, priority }: Props) {
  const badge = game.badge ? GAME_BADGES[game.badge] : null;
  const playLabel = `${plays.format(game.playCount)} play${game.playCount === 1 ? "" : "s"}`;

  return (
    <article className="relative flex h-full flex-col rounded-2xl bg-white/90 p-2 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white transition-transform hover:-translate-y-0.5 dark:bg-card dark:ring-white/10">
      <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-festive-pink">
        {game.imageUrl ? (
          <Image
            src={game.imageUrl}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 46vw"
            className="object-cover"
          />
        ) : (
          <div className="grid size-full place-items-center">
            <Gamepad2Icon aria-hidden className="size-10 text-festive-green/70" />
          </div>
        )}
        {badge && (
          <span className={cn("absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded-full py-0.5 pr-2.5 pl-1.5 text-xs font-semibold shadow-sm", badge.className)}>
            <StarIcon aria-hidden className="size-3.5 fill-festive-gold text-festive-gold" />
            {badge.label}
          </span>
        )}
        <FavouriteHeart
          itemId={game.id}
          itemName={game.name}
          saved={favourite}
          signedIn={signedIn}
          returnTo={returnTo}
          action={setGameFavourite}
        />
      </div>

      <div className="flex flex-1 flex-col px-2 pt-2.5 pb-1.5">
        <h3 className="font-sans text-base font-bold sm:text-lg">{game.name}</h3>
        <p className="text-xs text-foreground/75 sm:text-sm">{game.tagline}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <p className="flex items-center gap-1 text-xs text-foreground/75 sm:text-sm">
            <StarIcon aria-hidden className="size-4 fill-festive-gold text-festive-gold" />
            {game.rating !== null && <span className="font-semibold text-foreground">{game.rating.toFixed(1)}</span>}
            <span>({playLabel})</span>
          </p>
          <Link href={gameHref(game.slug)} aria-label={`Play ${game.name}`} className={greenPill("sm", "h-8 whitespace-nowrap sm:text-sm")}>
            Play Now <ArrowRightIcon aria-hidden className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
