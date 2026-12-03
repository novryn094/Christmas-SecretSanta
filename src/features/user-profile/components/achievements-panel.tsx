"use client";

import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  DoorOpenIcon,
  Gamepad2Icon,
  LockIcon,
  MailIcon,
  StarIcon,
  TrophyIcon,
  UsersIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import { ACHIEVEMENT_ART } from "../options";
import type { ProfileAchievement } from "../queries";
import { Panel, viewAllClass } from "./panel";

const ICONS: Record<string, LucideIcon> = {
  "door-open": DoorOpenIcon,
  "calendar-days": CalendarDaysIcon,
  trophy: TrophyIcon,
  mail: MailIcon,
  "gamepad-2": Gamepad2Icon,
  star: StarIcon,
  users: UsersIcon,
};

const SHOWN = 4;
const earnedDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Badge({ achievement, className }: { achievement: ProfileAchievement; className?: string }) {
  const art = ACHIEVEMENT_ART[achievement.slug];
  const Icon = ICONS[achievement.icon ?? ""] ?? StarIcon;
  const locked = !achievement.earnedAt;
  return (
    <span aria-hidden className={cn("relative grid size-18 shrink-0 place-items-center", className)}>
      {art ? (
        <Image src={art} alt="" width={84} height={80} className={cn("size-full object-contain", locked && "opacity-45 grayscale")} />
      ) : (
        <span
          className={cn(
            "grid size-15 place-items-center rounded-full bg-linear-to-br from-amber-200 to-amber-500 text-white shadow-md ring-4 ring-amber-100",
            locked && "opacity-45 grayscale",
          )}
        >
          <Icon className="size-7 drop-shadow" strokeWidth={2.4} />
        </span>
      )}
      {locked && (
        <span className="absolute right-0.5 bottom-0.5 grid size-6 place-items-center rounded-full bg-neutral-700 text-white ring-2 ring-white">
          <LockIcon className="size-3.5" />
        </span>
      )}
    </span>
  );
}

export function AchievementsPanel({ achievements }: { achievements: ProfileAchievement[] }) {
  const earned = achievements.filter((a) => a.earnedAt).length;

  return (
    <Panel
      id="achievements-title"
      icon={<TrophyIcon aria-hidden className="size-7 fill-festive-gold/70 text-amber-600" />}
      title="Your Achievements"
      action={
        <Dialog.Root>
          <Dialog.Trigger className={viewAllClass}>
            View All <ArrowRightIcon aria-hidden className="size-4" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
            <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[34rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-background p-6 shadow-2xl ring-1 ring-black/10 transition-[scale,opacity] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 dark:ring-white/10">
              <Dialog.Close
                aria-label="Close"
                className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/10 outline-none hover:bg-festive-green/10 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10"
              >
                <XIcon aria-hidden className="size-4" />
              </Dialog.Close>
              <Dialog.Title className="text-2xl font-bold">Your Achievements</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-foreground/75">
                You&apos;ve earned {earned} of {achievements.length}. Each one adds points towards your next level.
              </Dialog.Description>
              <ul className="mt-4 divide-y divide-black/5 dark:divide-white/10">
                {achievements.map((a) => (
                  <li key={a.slug} className="flex items-center gap-4 py-3">
                    <Badge achievement={a} className="size-14" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">
                        {a.name} <span className="text-sm font-medium text-amber-700 dark:text-amber-400">+{a.points} points</span>
                      </p>
                      <p className="text-sm text-foreground/80">{a.description}</p>
                      <p className="mt-0.5 text-xs font-medium text-foreground/65">
                        {a.earnedAt ? `Earned ${earnedDate.format(Date.parse(a.earnedAt))}` : "Not earned yet"}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      }
    >
      <ul className="mt-4 grid grid-cols-2 gap-y-4 sm:grid-cols-4 sm:divide-x sm:divide-black/10 dark:sm:divide-white/10">
        {achievements.slice(0, SHOWN).map((a) => (
          <li key={a.slug} className="flex flex-col items-center gap-1.5 px-2 text-center">
            <Badge achievement={a} />
            <span className="text-sm leading-tight font-medium">
              {a.name}
              <span className="sr-only">{a.earnedAt ? ", earned" : ", not earned yet"}</span>
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
