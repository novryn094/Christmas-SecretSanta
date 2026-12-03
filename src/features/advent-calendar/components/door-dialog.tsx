"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowRightIcon, LockIcon, XIcon } from "lucide-react";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { ROUTES } from "@/lib/constants";

import { surpriseType } from "../options";
import type { AdventDoor } from "../queries";

export type DoorView =
  | { kind: "open"; door: AdventDoor; signedIn: boolean; saveFailed: boolean }
  | { kind: "locked"; day: number; daysToGo: number | null };

type Props = { open: boolean; view: DoorView | null; onClose: () => void };

const signInHref = `${ROUTES.signIn}?next=${encodeURIComponent(ROUTES.advent)}`;

/** What's behind a door, or when a locked door will open. */
export function DoorDialog({ open, view, onClose }: Props) {
  return (
    <Dialog.Root open={open && view !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[28rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-background p-6 text-center shadow-2xl ring-1 ring-black/10 transition-[scale,opacity] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 dark:ring-white/10">
          <Dialog.Close
            aria-label="Close"
            className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/10 outline-none hover:bg-festive-green/10 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10"
          >
            <XIcon aria-hidden className="size-4" />
          </Dialog.Close>
          {view?.kind === "open" && <OpenDoor {...view} />}
          {view?.kind === "locked" && <LockedDoor {...view} />}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function OpenDoor({ door, signedIn, saveFailed }: Extract<DoorView, { kind: "open" }>) {
  const type = surpriseType(door.type);
  return (
    <>
      <p className="mx-auto grid size-16 place-items-center rounded-2xl bg-festive-red font-heading text-3xl font-bold text-white shadow-md">
        {door.day}
      </p>
      <p className="mt-4 text-sm font-semibold text-festive-green">
        <span aria-hidden>{type.emoji}</span> {type.label}
      </p>
      <Dialog.Title className="text-3xl font-bold">{door.title}</Dialog.Title>
      <Dialog.Description className="mt-3 text-lg leading-relaxed text-foreground/85">{door.content}</Dialog.Description>
      {door.type === "game" && (
        <Link href={ROUTES.games} className={greenPill("lg", "mt-5")}>
          Go to Games <ArrowRightIcon aria-hidden className="size-5" />
        </Link>
      )}
      {saveFailed && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-800 dark:bg-red-950/40 dark:text-red-200">
          We couldn&apos;t save this door to your progress. Please try again.
        </p>
      )}
      {!signedIn && (
        <p className="mt-5 rounded-xl bg-festive-green/10 px-4 py-3 text-sm">
          <Link href={signInHref} className="font-semibold text-festive-green hover:underline">
            Sign in
          </Link>{" "}
          to save your progress and keep track of every door you open.
        </p>
      )}
    </>
  );
}

function LockedDoor({ day, daysToGo }: Extract<DoorView, { kind: "locked" }>) {
  return (
    <>
      <p className="mx-auto grid size-16 place-items-center rounded-2xl bg-muted text-foreground/70 shadow-inner">
        <LockIcon aria-hidden className="size-7" />
      </p>
      <Dialog.Title className="mt-4 text-3xl font-bold">Door {day} is still locked</Dialog.Title>
      <Dialog.Description className="mt-3 text-lg text-foreground/85">
        It opens on {day} December.{" "}
        {daysToGo !== null && (daysToGo === 1 ? "Just one more sleep!" : `Only ${daysToGo} days to go!`)}
      </Dialog.Description>
    </>
  );
}
