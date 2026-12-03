"use client";

import { ArrowRightIcon, ChevronDownIcon, HistoryIcon, StarIcon, TrophyIcon, UsersIcon } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

import { cn } from "@/lib/utils";

import { ACTIVITY_PERIODS, type ActivityKind, type ActivityPeriod } from "../options";
import type { ActivityCounts, ProfileActivity } from "../queries";
import { Panel, viewAllClass } from "./panel";

const STATS: { key: keyof ActivityCounts; label: string; image: string }[] = [
  { key: "games", label: "Games Played", image: "/images/profile/icon-games.webp" },
  { key: "gifts", label: "Gifts Found", image: "/images/profile/icon-gifts.webp" },
  { key: "cards", label: "Cards Created", image: "/images/profile/icon-cards.webp" },
  { key: "doors", label: "Advent Doors", image: "/images/profile/icon-advent.webp" },
];

export function ActivityOverview({ counts }: { counts: Record<ActivityPeriod, ActivityCounts> }) {
  const [period, setPeriod] = useState<ActivityPeriod>("month");
  const selectId = useId();

  return (
    <Panel
      id="activity-overview-title"
      icon={<StarIcon aria-hidden className="size-7 fill-festive-gold text-amber-500" />}
      title="Your Activity Overview"
      action={
        <div className="relative">
          <label htmlFor={selectId} className="sr-only">
            Show activity for
          </label>
          <select
            id={selectId}
            value={period}
            onChange={(event) => setPeriod(event.target.value as ActivityPeriod)}
            className="h-9 cursor-pointer appearance-none rounded-full bg-transparent pr-8 pl-3 text-sm font-medium outline-none hover:bg-black/5 focus-visible:ring-3 focus-visible:ring-ring/50 dark:hover:bg-white/10"
          >
            {Object.entries(ACTIVITY_PERIODS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDownIcon aria-hidden className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2" />
        </div>
      }
    >
      <dl aria-live="polite" className="mt-4 grid grid-cols-2 gap-y-5 sm:grid-cols-4 sm:divide-x sm:divide-black/10 dark:sm:divide-white/10">
        {STATS.map((stat) => (
          <div key={stat.key} className="flex flex-col items-center px-2 text-center">
            <dt className="order-2 text-sm text-foreground/80">{stat.label}</dt>
            <dd className="order-1 flex flex-col items-center gap-1 text-3xl font-bold tabular-nums">
              <Image src={stat.image} alt="" width={50} height={48} className="h-11 w-auto" />
              {counts[period][stat.key]}
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

const KIND_ICON: Record<ActivityKind, React.ReactNode> = {
  game: <Image src="/images/profile/icon-games.webp" alt="" width={50} height={48} className="h-6 w-auto" />,
  gift: <Image src="/images/profile/icon-gifts.webp" alt="" width={50} height={48} className="h-6 w-auto" />,
  card: <Image src="/images/profile/icon-cards.webp" alt="" width={50} height={48} className="h-6 w-auto" />,
  door: <Image src="/images/profile/icon-advent.webp" alt="" width={50} height={48} className="h-6 w-auto" />,
  group: <UsersIcon className="size-5.5 fill-blue-500/30 text-blue-600" />,
  achievement: <TrophyIcon className="size-5.5 fill-festive-gold/70 text-amber-600" />,
};

const SHOWN = 5;
const relative = new Intl.RelativeTimeFormat("en-GB", { numeric: "auto" });
const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** "2 hours ago", measured from the server's clock so the server and browser agree. */
function timeAgo(at: string, now: number) {
  const minutes = Math.max(0, Math.round((now - Date.parse(at)) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return relative.format(-minutes, "minute");
  if (minutes < 24 * 60) return relative.format(-Math.floor(minutes / 60), "hour");
  if (minutes < 7 * 24 * 60) return relative.format(-Math.floor(minutes / (24 * 60)), "day");
  return date.format(Date.parse(at));
}

export function RecentActivity({ items, now }: { items: ProfileActivity[]; now: number }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const shown = expanded ? items : items.slice(0, SHOWN);

  return (
    <Panel
      id="recent-activity-title"
      icon={<HistoryIcon aria-hidden className="size-7 text-festive-red" />}
      title="My Recent Activity"
      action={
        items.length > SHOWN && (
          <button type="button" aria-expanded={expanded} aria-controls={listId} onClick={() => setExpanded((v) => !v)} className={viewAllClass}>
            {expanded ? "Show Less" : "View All"}
            <ArrowRightIcon aria-hidden className={cn("size-4 transition-transform", expanded && "-rotate-90")} />
          </button>
        )
      }
    >
      {items.length === 0 ? (
        <p className="py-6 text-center text-sm text-foreground/75">
          Nothing here yet. Play a game, save a gift or open an advent door to get started!
        </p>
      ) : (
        <ul id={listId} className="divide-y divide-black/5 dark:divide-white/10">
          {shown.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-2.5">
              <span aria-hidden className="grid w-7 shrink-0 place-items-center">
                {KIND_ICON[item.kind]}
              </span>
              <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
              <time dateTime={item.at} className="shrink-0 text-sm text-foreground/70">
                {timeAgo(item.at, now)}
              </time>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
