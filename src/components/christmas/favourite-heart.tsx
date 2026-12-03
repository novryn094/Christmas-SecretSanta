"use client";

import { HeartIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOptimistic, useState, useTransition } from "react";

import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export type FavouriteResult = { ok: true } | { ok: false; reason: "signed-out" | "invalid" | "error" };

type Props = {
  itemId: string;
  itemName: string;
  saved: boolean;
  signedIn: boolean;
  /** Where to come back to after signing in. */
  returnTo: string;
  /** Server action that saves or clears the favourite. */
  action: (itemId: string, saved: boolean) => Promise<FavouriteResult>;
  className?: string;
};

const heartClass =
  "absolute top-2 right-2 z-10 grid size-8 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-colors hover:text-festive-red dark:bg-neutral-900";

/** Heart in a picture's corner. Guests are sent to sign in, then back where they were. */
export function FavouriteHeart({ itemId, itemName, saved, signedIn, returnTo, action, className }: Props) {
  const router = useRouter();
  const [optimisticSaved, setOptimisticSaved] = useOptimistic(saved);
  const [failed, setFailed] = useState(false);
  const [, startTransition] = useTransition();
  const signInHref = `${ROUTES.signIn}?next=${encodeURIComponent(returnTo)}`;

  if (!signedIn) {
    return (
      <Link href={signInHref} aria-label={`Sign in to save ${itemName} as a favourite`} className={cn(heartClass, className)}>
        <HeartIcon aria-hidden className="size-4" />
      </Link>
    );
  }

  function toggle() {
    const next = !optimisticSaved;
    setFailed(false);
    startTransition(async () => {
      setOptimisticSaved(next);
      const result = await action(itemId, next);
      if (result.ok) return;
      if (result.reason === "signed-out") router.push(signInHref);
      else setFailed(true);
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={optimisticSaved}
      aria-label={`${itemName}: favourite`}
      title={failed ? "Couldn't save that. Please try again." : undefined}
      className={cn(heartClass, (optimisticSaved || failed) && "text-festive-red", className)}
    >
      <HeartIcon aria-hidden className={cn("size-4", optimisticSaved && "fill-current")} />
    </button>
  );
}
