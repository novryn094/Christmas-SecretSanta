"use client";

import { HeartIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOptimistic, useState, useTransition } from "react";

import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { setWishlisted } from "../actions";

type Props = {
  giftId: string;
  giftName: string;
  saved: boolean;
  signedIn: boolean;
  /** Where to come back to after signing in. */
  returnTo: string;
};

const heartClass =
  "absolute top-3 right-3 z-10 grid size-8 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-colors hover:text-festive-red dark:bg-white/10";
const buttonClass =
  "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold ring-1 transition-colors";

/** The heart in the card's corner and the "Add to Wishlist" button, which share one saved state. */
export function WishlistControls({ giftId, giftName, saved, signedIn, returnTo }: Props) {
  const router = useRouter();
  const [optimisticSaved, setOptimisticSaved] = useOptimistic(saved);
  const [failed, setFailed] = useState(false);
  const [, startTransition] = useTransition();

  const signInHref = `${ROUTES.signIn}?next=${encodeURIComponent(returnTo)}`;
  const label = optimisticSaved ? `Remove ${giftName} from your wishlist` : `Add ${giftName} to your wishlist`;
  const text = failed ? "Try again" : optimisticSaved ? "In Wishlist" : "Add to Wishlist";
  const tone = optimisticSaved
    ? "bg-festive-red/10 text-festive-red ring-festive-red/30"
    : "bg-white text-festive-green ring-festive-green/30 hover:bg-festive-green/10 dark:bg-transparent";

  if (!signedIn) {
    return (
      <>
        <Link href={signInHref} aria-label={`Sign in to save ${giftName}`} className={heartClass}>
          <HeartIcon aria-hidden className="size-4" />
        </Link>
        <Link href={signInHref} className={cn(buttonClass, tone)}>
          <HeartIcon aria-hidden className="size-3.5" />
          <span>Add to Wishlist</span>
        </Link>
      </>
    );
  }

  function toggle() {
    const next = !optimisticSaved;
    setFailed(false);
    startTransition(async () => {
      setOptimisticSaved(next);
      const result = await setWishlisted(giftId, next);
      if (result.ok) return;
      if (result.reason === "signed-out") router.push(signInHref);
      else setFailed(true);
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={optimisticSaved}
        aria-label={label}
        className={cn(heartClass, optimisticSaved && "text-festive-red")}
      >
        <HeartIcon aria-hidden className={cn("size-4", optimisticSaved && "fill-current")} />
      </button>
      <button type="button" onClick={toggle} aria-pressed={optimisticSaved} aria-label={label} className={cn(buttonClass, tone)}>
        <HeartIcon aria-hidden className={cn("size-3.5", optimisticSaved && "fill-current")} />
        <span aria-live="polite">{text}</span>
      </button>
    </>
  );
}
