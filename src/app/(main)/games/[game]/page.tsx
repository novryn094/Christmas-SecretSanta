import { ArrowLeftIcon, StarIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getGame } from "@/features/christmas-games/queries";
import { ROUTES } from "@/lib/constants";

type Props = { params: Promise<{ game: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = await getGame((await params).game);
  return game ? { title: game.name, description: game.tagline } : {};
}

// Games live in the database, so this page looks the game up before rendering
// and unknown slugs get a real 404 instead of a streamed not-found message.
export const instant = false;

/** Holding page for each game until its own design is built. */
export default async function GamePage({ params }: Props) {
  const game = await getGame((await params).game);
  if (!game) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <Link href={`${ROUTES.games}#games`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-festive-green hover:underline">
        <ArrowLeftIcon aria-hidden className="size-4" /> Back to games
      </Link>
      <article className="mt-5 overflow-hidden rounded-3xl bg-white/85 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white dark:bg-card dark:ring-white/10">
        {game.imageUrl && (
          <div className="relative aspect-[2/1]">
            <Image src={game.imageUrl} alt="" fill priority sizes="(min-width: 896px) 56rem, 100vw" className="object-cover" />
          </div>
        )}
        <div className="p-6 sm:p-8">
          <p className="text-sm font-semibold text-festive-green">{game.categoryName}</p>
          <h1 className="text-4xl font-bold sm:text-5xl">{game.name}</h1>
          <p className="mt-2 text-lg text-foreground/85">{game.description}</p>
          {game.rating !== null && (
            <p className="mt-3 flex items-center gap-1.5 text-sm text-foreground/75">
              <StarIcon aria-hidden className="size-4 fill-festive-gold text-festive-gold" />
              <span className="font-semibold text-foreground">{game.rating.toFixed(1)}</span> rating ·{" "}
              {new Intl.NumberFormat("en-GB").format(game.playCount)} plays
            </p>
          )}
          <p className="mt-6 rounded-2xl bg-festive-green/10 px-5 py-4 font-semibold text-festive-green">
            🎮 This game is being built by the elves. Check back soon to play!
          </p>
        </div>
      </article>
    </div>
  );
}
