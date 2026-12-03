import {
  CrownIcon,
  FlameIcon,
  GiftIcon,
  LeafIcon,
  MarsIcon,
  SmileIcon,
  SparklesIcon,
  TagIcon,
  TreePineIcon,
  VenusIcon,
} from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import { GIFT_BADGES, type GiftBadge } from "../options";
import type { GiftItem } from "../queries";
import type { GiftView } from "../search-params";
import { StarRating } from "./star-rating";
import { WishlistControls } from "./wishlist-controls";

const BADGE_ICONS: Record<GiftBadge, typeof GiftIcon> = {
  "best-seller": CrownIcon,
  popular: FlameIcon,
  "great-value": TagIcon,
  "for-kids": SmileIcon,
  "christmas-favourite": TreePineIcon,
  new: SparklesIcon,
  "for-her": VenusIcon,
  "for-him": MarsIcon,
  "eco-friendly": LeafIcon,
  "under-20": GiftIcon,
};

function formatPrice(price: number | null, currency: string) {
  if (price === null) return "See price";
  try {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency }).format(price);
  } catch {
    return `${price.toFixed(2)} ${currency}`;
  }
}

type Props = {
  gift: GiftItem;
  view: GiftView;
  saved: boolean;
  signedIn: boolean;
  returnTo: string;
  /** The first row loads eagerly so it can paint quickly. */
  priority?: boolean;
};

export function GiftCard({ gift, view, saved, signedIn, returnTo, priority }: Props) {
  const badge = gift.badge ? GIFT_BADGES[gift.badge] : null;
  const BadgeIcon = gift.badge ? BADGE_ICONS[gift.badge] : null;
  const list = view === "list";

  return (
    <article
      className={cn(
        "relative flex rounded-2xl bg-white/90 p-3 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white transition-transform hover:-translate-y-0.5 sm:p-4 dark:bg-card dark:ring-white/10",
        list ? "flex-row items-center gap-4" : "flex-col",
      )}
    >
      {badge && BadgeIcon && (
        <span
          className={cn(
            "absolute top-3 left-3 z-10 inline-flex max-w-[calc(100%-3.5rem)] items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-semibold shadow-sm sm:text-xs",
            badge.className,
          )}
        >
          <BadgeIcon aria-hidden className="size-3 shrink-0" />
          <span className="truncate">{badge.label}</span>
        </span>
      )}

      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-xl",
          list ? "aspect-square w-28 sm:w-36" : "mt-6 aspect-[5/3] w-full",
        )}
      >
        <GiftImage src={gift.imageUrl} name={gift.name} priority={priority} sizes={list ? "144px" : "(min-width: 1536px) 15vw, (min-width: 768px) 25vw, 45vw"} />
      </div>

      <div className={cn("flex min-w-0 flex-1 flex-col", list ? "gap-1 pr-10" : "mt-2 gap-1")}>
        <h3 className="line-clamp-2 font-sans text-sm font-semibold sm:text-base">
          {gift.externalUrl ? (
            <a
              href={gift.externalUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="after:absolute after:inset-0 hover:text-festive-green"
            >
              {gift.name}
              <span className="sr-only"> (opens the shop in a new tab)</span>
            </a>
          ) : (
            gift.name
          )}
        </h3>
        <StarRating rating={gift.rating} reviewCount={gift.reviewCount} />
        {/* A flex item, so z-10 lifts the buttons above the card-wide shop link without
            becoming the containing block for the heart, which sits in the card's corner. */}
        <div className="z-10 mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pt-2">
          <p className="text-lg font-bold">{formatPrice(gift.price, gift.currency)}</p>
          <WishlistControls giftId={gift.id} giftName={gift.name} saved={saved} signedIn={signedIn} returnTo={returnTo} />
        </div>
      </div>
    </article>
  );
}

function GiftImage({ src, name, sizes, priority }: { src: string | null; name: string; sizes: string; priority?: boolean }) {
  if (!src) {
    return (
      <div className="grid size-full place-items-center bg-gradient-to-br from-festive-pink to-festive-lavender">
        <GiftIcon aria-hidden className="size-10 text-festive-red/70" />
      </div>
    );
  }

  // Feed images come from many shops, so they skip the optimiser's host allow-list.
  const remote = /^https?:\/\//.test(src);
  return (
    <Image
      src={src}
      alt={name}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={remote}
      className="object-contain mix-blend-multiply dark:mix-blend-normal"
    />
  );
}
