"use client";

import { CalendarDaysIcon, ClockIcon, GiftIcon, StarIcon, type LucideIcon } from "lucide-react";
import { useSyncExternalStore } from "react";

export type Remaining = { days: number; hours: number; minutes: number; seconds: number } | "christmas";

/** Time left until midnight on 25 December in the visitor's own time zone. */
function timeUntilChristmas(now: Date): Remaining {
  if (now.getMonth() === 11 && now.getDate() === 25) return "christmas";
  const year = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
  const totalSeconds = Math.max(0, Math.floor((new Date(year, 11, 25).getTime() - now.getTime()) / 1000));
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}

// One shared ticking clock: the snapshot changes once per second.
let snapshot = 0;
function subscribe(onChange: () => void) {
  const id = window.setInterval(() => {
    snapshot = Math.floor(Date.now() / 1000);
    onChange();
  }, 1000);
  return () => window.clearInterval(id);
}
const getSnapshot = () => snapshot || Math.floor(Date.now() / 1000);
const getServerSnapshot = () => 0;

function useNowSeconds() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Time left until Christmas, ticking each second. Null until it runs in the browser. */
export function useChristmasCountdown(): Remaining | null {
  const nowSeconds = useNowSeconds();
  return nowSeconds ? timeUntilChristmas(new Date(nowSeconds * 1000)) : null;
}

const UNITS: { key: "days" | "hours" | "minutes" | "seconds"; label: string; icon: LucideIcon; color: string }[] = [
  { key: "days", label: "Days", icon: CalendarDaysIcon, color: "text-festive-green" },
  { key: "hours", label: "Hours", icon: ClockIcon, color: "text-festive-green" },
  { key: "minutes", label: "Minutes", icon: GiftIcon, color: "text-festive-red" },
  { key: "seconds", label: "Seconds", icon: StarIcon, color: "text-festive-gold fill-festive-gold" },
];

/** Live Days / Hours / Minutes / Seconds tiles. Renders dashes until it runs in the browser. */
export function ChristmasCountdown() {
  const remaining = useChristmasCountdown();

  if (remaining === "christmas") {
    return (
      <p className="py-6 text-center font-heading text-3xl font-semibold text-festive-red sm:text-4xl">
        Merry Christmas! 🎄
      </p>
    );
  }

  return (
    <dl
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      aria-live="off"
      aria-label={
        remaining
          ? `${remaining.days} days, ${remaining.hours} hours and ${remaining.minutes} minutes until Christmas`
          : "Time until Christmas"
      }
    >
      {UNITS.map(({ key, label, icon: Icon, color }) => (
        <div
          key={key}
          className="flex flex-col items-center rounded-2xl bg-white/80 px-3 py-3 shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10"
        >
          <div className="flex items-center gap-2">
            <Icon aria-hidden className={`size-6 ${color}`} strokeWidth={2.2} />
            <dd className="min-w-[2ch] text-3xl font-bold tabular-nums sm:text-4xl">
              {remaining ? String(remaining[key]).padStart(2, "0") : "--"}
            </dd>
          </div>
          <dt className="mt-0.5 text-sm font-medium text-muted-foreground">{label}</dt>
        </div>
      ))}
    </dl>
  );
}
