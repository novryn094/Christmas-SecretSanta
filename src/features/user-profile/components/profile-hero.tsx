import { MailIcon, MapPinIcon, StarIcon, TrophyIcon } from "lucide-react";
import Image from "next/image";

import type { ProfileData } from "../queries";
import { levelFor } from "../options";
import { ProfileEditor } from "./profile-editor";

const number = new Intl.NumberFormat("en-GB");
const ordinal = new Intl.PluralRules("en-GB", { type: "ordinal" });
const SUFFIX: Record<string, string> = { one: "st", two: "nd", few: "rd", other: "th" };
export const placeLabel = (place: number) => `${number.format(place)}${SUFFIX[ordinal.select(place)]}`;

const chip = "inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-black/5 dark:bg-white/10";

export function ProfileHero({ data }: { data: ProfileData }) {
  const { profile, points, place } = data;
  const { level } = levelFor(points);
  const firstName = profile.displayName.split(/\s+/)[0];

  return (
    <section
      aria-labelledby="profile-name"
      className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-sky-50 via-white to-rose-100 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.3)] ring-1 ring-white dark:from-slate-900 dark:via-slate-900 dark:to-rose-950/60 dark:ring-white/10"
    >
      <Image
        src="/images/profile/hero-santa.webp"
        alt=""
        width={506}
        height={266}
        priority
        sizes="(min-width: 768px) 46vw, 100vw"
        className="absolute inset-y-0 right-0 -z-10 hidden h-full w-[40%] object-cover object-left mask-l-from-70% md:block xl:w-[46%] 2xl:w-[42%]"
      />

      <div className="flex flex-col items-center gap-5 p-5 sm:flex-row sm:items-start sm:p-6 md:pr-[40%] xl:pr-[48%] 2xl:pr-[44%]">
        <div className="flex shrink-0 flex-col items-center">
          <ProfileEditor profile={profile} />
        </div>

        <div className="min-w-0 text-center sm:pt-3 sm:text-left">
          <p className="font-script text-2xl font-bold text-festive-red 2xl:hidden">Welcome back, {firstName}!</p>
          <h1 id="profile-name" className="text-4xl font-bold break-words sm:text-5xl">
            {profile.displayName}
          </h1>
          <ul className="mt-3 space-y-1.5 text-[0.95rem]">
            {profile.email && (
              <li className="flex items-center justify-center gap-2 sm:justify-start">
                <MailIcon aria-hidden className="size-4.5 shrink-0 text-festive-red" />
                <span className="sr-only">Email: </span>
                <span className="truncate">{profile.email}</span>
              </li>
            )}
            {profile.location && (
              <li className="flex items-center justify-center gap-2 sm:justify-start">
                <MapPinIcon aria-hidden className="size-4.5 shrink-0 text-festive-red" />
                <span className="sr-only">Location: </span>
                {profile.location}
              </li>
            )}
          </ul>
          {profile.bio && <p className="mt-2 max-w-md text-sm text-foreground/80">{profile.bio}</p>}
          <ul aria-label="Your stats" className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            <li className={chip}>
              <StarIcon aria-hidden className="size-5 fill-festive-green text-festive-green" /> Level {level}
            </li>
            <li className={chip}>
              <StarIcon aria-hidden className="size-5 fill-festive-gold text-amber-500" /> {number.format(points)} Points
            </li>
            <li className={chip}>
              <TrophyIcon aria-hidden className="size-5 fill-festive-gold/70 text-amber-600" />
              {place ? `${placeLabel(place)} Rank` : "Not ranked yet"}
            </li>
          </ul>
        </div>
      </div>

      <div className="absolute top-5 left-[35%] hidden -rotate-4 text-center 2xl:block">
        <p className="font-script text-[2.6rem] leading-tight font-bold text-festive-red">Welcome back, {firstName}!</p>
        <p className="mt-1 text-lg font-medium">Keep spreading the Christmas cheer!</p>
        <svg aria-hidden viewBox="0 0 200 12" className="mx-auto mt-1 w-48 text-festive-red">
          <path d="M2 9 C 60 2, 120 2, 198 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
