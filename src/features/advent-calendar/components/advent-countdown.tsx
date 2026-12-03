"use client";

import { StarIcon } from "lucide-react";

import { useChristmasCountdown } from "@/components/christmas/christmas-countdown";
import { cn } from "@/lib/utils";

const UNITS = [
  ["days", "Days"],
  ["hours", "Hours"],
  ["minutes", "Minutes"],
  ["seconds", "Seconds"],
] as const;

/** "Christmas is Coming!" card with a live countdown in the visitor's own time zone. */
export function AdventCountdown({ className }: { className?: string }) {
  const remaining = useChristmasCountdown();

  return (
    <section
      aria-labelledby="advent-countdown-title"
      className={cn(
        "rounded-2xl border-t-8 border-white bg-white/90 px-3 pt-2 pb-3 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.3)] ring-1 ring-black/5 backdrop-blur-sm dark:border-white/20 dark:bg-card/95 dark:ring-white/10",
        className,
      )}
    >
      <h2 id="advent-countdown-title" className="flex items-center justify-center gap-2 font-script text-3xl font-bold xl:text-2xl 2xl:text-4xl">
        <StarIcon aria-hidden className="size-5 fill-festive-gold text-festive-gold" />
        Christmas is Coming!
        <StarIcon aria-hidden className="size-5 fill-festive-gold text-festive-gold" />
      </h2>
      {remaining === "christmas" ? (
        <p className="py-3 text-center font-heading text-2xl font-semibold text-festive-red">Merry Christmas! 🎄</p>
      ) : (
        <dl
          className="mt-1 grid grid-cols-4 divide-x divide-black/10 dark:divide-white/15"
          aria-label={
            remaining
              ? `${remaining.days} days, ${remaining.hours} hours and ${remaining.minutes} minutes until Christmas`
              : "Time until Christmas"
          }
        >
          {UNITS.map(([key, label]) => (
            <div key={key} className="flex flex-col-reverse items-center px-1">
              <dt className="text-xs font-medium text-foreground/75 sm:text-sm">{label}</dt>
              <dd className="text-3xl font-bold text-festive-green tabular-nums 2xl:text-4xl">
                {remaining ? String(remaining[key]).padStart(2, "0") : "--"}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
