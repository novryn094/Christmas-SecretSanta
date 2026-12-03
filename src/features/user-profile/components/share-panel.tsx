"use client";

import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

import { greenPill } from "@/components/christmas/pill";
import { SITE_NAME } from "@/lib/constants";

const MESSAGE = `Join me on ${SITE_NAME} for advent surprises, Christmas games, cards and Secret Santa!`;

/** Opens the device's share sheet, or copies an invitation link where there isn't one. */
export function SharePanel() {
  async function invite() {
    const url = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({ title: SITE_NAME, text: MESSAGE, url });
      } catch {
        // Closing the share sheet without sharing isn't an error.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${MESSAGE} ${url}`);
      toast.success("Invitation copied. Paste it into a message to your friends!");
    } catch {
      toast.error(`Couldn't copy the invitation. Share this link instead: ${url}`);
    }
  }

  return (
    <section
      aria-labelledby="share-title"
      className="relative flex items-center gap-4 overflow-hidden rounded-2xl bg-linear-to-r from-rose-50 via-white to-rose-100 py-4 pr-5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white dark:from-rose-950/40 dark:via-card dark:to-rose-950/40 dark:ring-white/10"
    >
      <Image src="/images/profile/share-gift.webp" alt="" width={160} height={114} className="-my-4 hidden w-36 self-stretch object-cover mask-r-from-70% sm:block" />
      <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-3 pl-5 sm:pl-0">
        <div className="min-w-48 flex-1">
          <h2 id="share-title" className="text-xl font-bold">
            Share the Magic!
          </h2>
          <p className="mt-1 text-sm text-foreground/80">Invite your friends to join {SITE_NAME} and spread the Christmas joy!</p>
        </div>
        <button type="button" onClick={invite} className={greenPill("lg", "h-11")}>
          Invite Friends <ArrowRightIcon aria-hidden className="size-5" />
        </button>
      </div>
    </section>
  );
}
