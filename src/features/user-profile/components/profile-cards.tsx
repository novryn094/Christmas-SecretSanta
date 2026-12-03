import { ChartNoAxesColumnIncreasingIcon, GiftIcon, HeartIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { FavouriteHeart } from "@/components/christmas/favourite-heart";
import { setWishlisted } from "@/features/gift-finder/actions";
import { ROUTES } from "@/lib/constants";

import { levelFor, POINTS_PER_LEVEL } from "../options";
import type { WishlistPreview } from "../queries";
import { Panel, panelClass, ViewAllLink } from "./panel";

const number = new Intl.NumberFormat("en-GB");

function price(gift: WishlistPreview) {
  if (gift.price === null) return null;
  try {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency: gift.currency }).format(gift.price);
  } catch {
    return number.format(gift.price);
  }
}

export function WishlistPanel({ gifts, total }: { gifts: WishlistPreview[]; total: number }) {
  return (
    <Panel
      id="wishlist-title"
      icon={<HeartIcon aria-hidden className="size-7 fill-festive-red text-festive-red" />}
      title="My Wishlist"
      action={<ViewAllLink href={ROUTES.wishlist} label={`View all ${total} gifts on your wishlist`} />}
    >
      {gifts.length === 0 ? (
        <div className="py-6 text-center text-sm text-foreground/75">
          <p>Your wishlist is empty.</p>
          <Link href={ROUTES.gifts} className={greenPill("md", "mt-3")}>
            <GiftIcon aria-hidden className="size-4" /> Find gift ideas
          </Link>
        </div>
      ) : (
        <ul className="mt-4 grid grid-cols-3 gap-3">
          {gifts.map((gift) => (
            <li key={gift.id} className="relative overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10">
              <div className="relative aspect-[4/3] bg-neutral-100 dark:bg-white/10">
                {gift.imageUrl ? (
                  // Product pictures will come from many shops, so skip next/image's domain allow-list.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={gift.imageUrl} alt="" loading="lazy" className="size-full object-cover" />
                ) : (
                  <GiftIcon aria-hidden className="absolute inset-0 m-auto size-10 text-festive-red/60" />
                )}
              </div>
              <FavouriteHeart
                itemId={gift.id}
                itemName={gift.name}
                saved
                signedIn
                returnTo={ROUTES.profile}
                action={setWishlisted}
                className="top-1.5 right-1.5 size-7"
              />
              <div className="p-2.5">
                <p className="line-clamp-2 text-sm leading-snug font-semibold">{gift.name}</p>
                {price(gift) && <p className="mt-0.5 font-bold">{price(gift)}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

export function LevelPanel({ points }: { points: number }) {
  const { level, nextLevelAt } = levelFor(points);
  const into = points - (nextLevelAt - POINTS_PER_LEVEL);

  return (
    <section aria-labelledby="level-title" className={panelClass}>
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="level-title" className="flex items-center gap-2.5 text-xl font-bold">
              <ChartNoAxesColumnIncreasingIcon aria-hidden className="size-7 text-festive-green" strokeWidth={3} />
              My Progress
            </h2>
            <p className="text-sm font-medium">
              Level {level} • {number.format(points)} / {number.format(nextLevelAt)} points
            </p>
          </div>
          <div
            role="progressbar"
            aria-label={`Progress to level ${level + 1}`}
            aria-valuemin={0}
            aria-valuemax={POINTS_PER_LEVEL}
            aria-valuenow={into}
            aria-valuetext={`${nextLevelAt - points} points to level ${level + 1}`}
            className="mt-3 h-4 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"
          >
            <div className="h-full rounded-full bg-festive-green" style={{ width: `${(into / POINTS_PER_LEVEL) * 100}%` }} />
          </div>
          <p className="mt-2 text-sm text-foreground/75">
            Earn points by opening advent doors and unlocking achievements.
          </p>
        </div>
        <div aria-hidden className="relative grid size-20 shrink-0 place-items-center">
          <Image src="/images/profile/badge-star.webp" alt="" width={86} height={82} className="absolute inset-0 size-full object-contain" />
          <span className="relative font-heading text-2xl font-bold text-white [text-shadow:0_1px_3px_rgb(146_64_14)]">{level}</span>
        </div>
      </div>
    </section>
  );
}
