"use client";

import { CheckIcon, LockIcon } from "lucide-react";
import Image from "next/image";
import { useState, useTransition, type ReactNode } from "react";

import { Snowflakes } from "@/components/christmas/snowflakes";
import { cn } from "@/lib/utils";

import { recordDoorOpened } from "../actions";
import { ADVENT_DAYS, DOOR_BOXES } from "../options";
import type { AdventCalendarData } from "../queries";
import { useLocalDate, type LocalDate } from "../use-local-date";
import { AdventCountdown } from "./advent-countdown";
import { DailyRewardPanel, HowItWorksPanel, PanelSkeleton, ProgressPanel } from "./advent-panels";
import { DoorDialog, type DoorView } from "./door-dialog";

type Season = "before" | "advent" | "after";

function seasonOf(local: LocalDate | null): Season {
  if (!local || local.month === 11) return local && local.date > ADVENT_DAYS ? "after" : "advent";
  return "before"; // January to November: the next advent is still to come
}

type Props = {
  /** Null while the calendar loads: the house shows without its doors. */
  calendar: AdventCalendarData | null;
  /** Page title, intro and button, shown top left beside the house on wide screens. */
  children: ReactNode;
};

/** The advent house with its 25 doors, the countdown and the side panels. */
export function AdventBoard({ calendar, children }: Props) {
  const local = useLocalDate();
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [justOpened, setJustOpened] = useState<number[]>([]);
  const [failedDay, setFailedDay] = useState<number | null>(null);
  const [, startTransition] = useTransition();

  const season = seasonOf(local);
  const today = local && season === "advent" ? local.date : null;
  const contents = new Map(calendar?.doors.map((door) => [door.day, door]));
  const opened = new Set([...(calendar?.openedDays ?? []), ...justOpened]);
  // Doors open by the database's clock (the earliest time zone) and by the visitor's own date.
  const isUnlocked = (day: number) => contents.has(day) && (!local || (local.month === 11 && local.date >= day));

  function openDoor(day: number) {
    setActiveDay(day);
    setDialogOpen(true);
    setFailedDay(null);
    if (!calendar?.signedIn || !isUnlocked(day) || opened.has(day)) return;
    setJustOpened((days) => [...days, day]);
    startTransition(async () => {
      const result = await recordDoorOpened(day);
      if (result.ok) return;
      setJustOpened((days) => days.filter((d) => d !== day));
      setFailedDay(day);
    });
  }

  let view: DoorView | null = null;
  if (activeDay !== null && calendar) {
    const door = contents.get(activeDay);
    view =
      door && isUnlocked(activeDay)
        ? { kind: "open", door, signedIn: calendar.signedIn, saveFailed: failedDay === activeDay }
        : { kind: "locked", day: activeDay, daysToGo: today ? activeDay - today : null };
  }

  const todayOpened = today !== null && opened.has(today);
  const progressMessage =
    season === "before"
      ? "The first door opens on 1 December."
      : season === "after"
        ? `You opened ${opened.size} of ${ADVENT_DAYS} doors this year. Merry Christmas!`
        : today === ADVENT_DAYS && todayOpened
          ? "You made it to Christmas Day. Merry Christmas!"
          : todayOpened
            ? "Come back tomorrow for another surprise!"
            : "Today's door is waiting for you!";
  const reward =
    season === "before"
      ? { message: "Come back on 1 December to open the very first door.", action: null }
      : season === "after"
        ? { message: "Advent is over for this year. See you next December!", action: null }
        : todayOpened
          ? { message: "You've opened today's door. Come back tomorrow for the next one!", action: { label: "View Today's Door", onClick: () => openDoor(today) } }
          : {
              message: "Open today's door to claim your special reward!",
              action: today && isUnlocked(today) ? { label: "Open Door", onClick: () => openDoor(today) } : null,
            };

  return (
    <section id="calendar" aria-label="Advent calendar" className="relative isolate scroll-mt-16 overflow-x-clip">
      <Snowflakes className="-z-10" />
      <div className="mx-auto grid max-w-[96rem] gap-6 px-4 pt-6 pb-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-5 lg:pt-8">
        <div className="relative min-w-0">
          <div className="relative z-10 xl:absolute xl:top-0 xl:left-0 xl:max-w-[22rem] 2xl:max-w-md">{children}</div>

          <div id="doors" className="relative mt-6 scroll-mt-20 xl:mt-10 xl:ml-[18%]">
            <AdventCountdown className="mx-auto mb-2 max-w-md xl:absolute xl:top-[7%] xl:left-[28.7%] xl:z-10 xl:mb-0 xl:w-[38.6%] xl:max-w-none" />
            <div className="relative aspect-[1045/950]">
              <Image
                src="/images/advent/calendar-house.webp"
                alt="A snowy wooden advent house with 25 numbered doors, a wreath and lanterns, and Santa holding a gift beside it"
                fill
                priority
                sizes="(min-width: 1536px) 62rem, (min-width: 1024px) 66vw, 100vw"
                className="object-contain"
              />
              <Image
                src="/images/advent/signpost.webp"
                alt="A wooden sign: A new surprise awaits you behind each door!"
                width={320}
                height={635}
                className="absolute hidden xl:block"
                style={{ left: "-22%", top: "38.95%", width: "30.62%" }}
              />
              {calendar && (
                <ol aria-label="Advent doors">
                  {DOOR_BOXES.map((box) => {
                    const unlocked = isUnlocked(box.day);
                    const isOpened = opened.has(box.day);
                    const isToday = box.day === today;
                    const status = isOpened ? "opened" : unlocked ? (isToday ? "today, ready to open" : "ready to open") : "locked";
                    return (
                      <li
                        key={box.day}
                        className="absolute"
                        style={{ left: `${box.left}%`, top: `${box.top}%`, width: `${box.width}%`, height: `${box.height}%` }}
                      >
                        <button
                          type="button"
                          onClick={() => openDoor(box.day)}
                          aria-label={`Door ${box.day}, ${status}`}
                          className={cn(
                            "group relative size-full rounded-[18%/22%] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-festive-gold",
                          )}
                        >
                          {isToday && !isOpened && (
                            <span
                              aria-hidden
                              className="pointer-events-none absolute -inset-1 rounded-[inherit] shadow-[0_0_22px_6px] shadow-yellow-200 ring-4 ring-white motion-safe:animate-pulse"
                            />
                          )}
                          {!unlocked && (
                            <span className="absolute inset-0 grid place-items-center rounded-[inherit] bg-black/35 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                              <LockIcon aria-hidden className="size-1/3" />
                            </span>
                          )}
                          {isOpened && (
                            <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-festive-green text-white shadow ring-2 ring-white sm:size-6">
                              <CheckIcon aria-hidden className="size-3 sm:size-3.5" strokeWidth={3} />
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          </div>
        </div>

        <aside aria-label="About the calendar" className="space-y-4 lg:self-end">
          <HowItWorksPanel />
          {calendar ? (
            <>
              <ProgressPanel opened={opened.size} message={progressMessage} signedIn={calendar.signedIn} />
              <DailyRewardPanel message={reward.message} action={reward.action} />
            </>
          ) : (
            <>
              <PanelSkeleton />
              <PanelSkeleton />
            </>
          )}
          {calendar?.source === "sample" && (
            <p className="rounded-xl bg-amber-50 px-4 py-2 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-900">
              Showing the starter doors because Supabase isn&apos;t connected yet.
            </p>
          )}
        </aside>
      </div>
      <DoorDialog open={dialogOpen} view={view} onClose={() => setDialogOpen(false)} />
    </section>
  );
}
