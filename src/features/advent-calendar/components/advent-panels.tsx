import { ArrowRightIcon, StarIcon, TrophyIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { ADVENT_DAYS } from "../options";

export const panelClass =
  "rounded-2xl bg-white/85 p-5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white backdrop-blur-sm dark:bg-card dark:ring-white/10";
const headingClass = "flex items-center gap-2 text-xl font-bold";
const starIcon = <StarIcon aria-hidden className="size-6 shrink-0 fill-festive-gold text-festive-gold" />;

const STEPS = [
  "Open a door each day from December 1st to 25th.",
  "Discover magical surprises: facts, recipes, crafts, stories and games!",
  "Share the joy with friends and family.",
];

export function HowItWorksPanel() {
  return (
    <section aria-labelledby="how-it-works-title" className={cn(panelClass, "relative")}>
      <h2 id="how-it-works-title" className={headingClass}>
        {starIcon} How It Works
      </h2>
      <ol className="mt-4 space-y-3.5">
        {STEPS.map((step, i) => (
          <li key={step} className="flex gap-3 pr-2 text-sm leading-snug">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-festive-green text-xs font-bold text-white">
              {i + 1}
            </span>
            <span className={i === STEPS.length - 1 ? "max-w-[9.5rem]" : undefined}>{step}</span>
          </li>
        ))}
      </ol>
      <Image src="/images/advent/how-gift.webp" alt="" width={112} height={72} className="absolute right-3 bottom-3 w-24" />
    </section>
  );
}

const signInHref = `${ROUTES.signIn}?next=${encodeURIComponent(ROUTES.advent)}`;

export function ProgressPanel({ opened, message, signedIn }: { opened: number; message: string; signedIn: boolean }) {
  return (
    <section aria-labelledby="advent-progress-title" className={panelClass}>
      <h2 id="advent-progress-title" className={headingClass}>
        <TrophyIcon aria-hidden className="size-6 shrink-0 fill-festive-gold/70 text-amber-600" /> Your Progress
      </h2>
      <div className="mt-3 flex items-center gap-3">
        <div
          role="progressbar"
          aria-label="Doors opened"
          aria-valuemin={0}
          aria-valuemax={ADVENT_DAYS}
          aria-valuenow={opened}
          className="h-3 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"
        >
          <div className="h-full rounded-full bg-festive-green transition-[width]" style={{ width: `${(opened / ADVENT_DAYS) * 100}%` }} />
        </div>
        <span className="text-sm font-semibold tabular-nums">
          {opened} / {ADVENT_DAYS}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-3 text-sm">
        <Image src="/images/advent/progress-tree.webp" alt="" width={40} height={50} className="w-9 shrink-0" />
        {signedIn ? (
          <p>{message}</p>
        ) : (
          <p>
            <Link href={signInHref} className="font-semibold text-festive-green hover:underline">
              Sign in
            </Link>{" "}
            to save your progress as you open doors.
          </p>
        )}
      </div>
    </section>
  );
}

export function DailyRewardPanel({ message, action }: { message: string; action: { label: string; onClick: () => void } | null }) {
  return (
    <section aria-labelledby="daily-reward-title" className={panelClass}>
      <h2 id="daily-reward-title" className={headingClass}>
        {starIcon} Daily Reward
      </h2>
      <div className="mt-2 flex items-center gap-3 text-sm">
        <Image src="/images/advent/reward-gift.webp" alt="" width={52} height={48} className="w-11 shrink-0" />
        <p>{message}</p>
      </div>
      {action && (
        <button type="button" onClick={action.onClick} className={greenPill("md", "mt-3 flex w-full")}>
          {action.label} <ArrowRightIcon aria-hidden className="size-4" />
        </button>
      )}
    </section>
  );
}

export function PanelSkeleton() {
  return <div aria-hidden className="h-36 animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />;
}
