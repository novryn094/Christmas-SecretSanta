import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ChristmasCountdown } from "@/components/christmas/christmas-countdown";
import { greenPill } from "@/components/christmas/pill";
import { SantaHat } from "@/components/christmas/santa-hat";
import { Snowflakes } from "@/components/christmas/snowflakes";
import { ROUTES } from "@/lib/constants";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <Snowflakes />

      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pt-8 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pt-12">
        <div className="relative z-10 py-4 md:py-10">
          <h1 className="relative text-[2.6rem] leading-[1.05] font-bold sm:text-5xl lg:text-6xl xl:text-7xl">
            <SantaHat className="absolute -top-[0.42em] -left-[0.12em] w-[0.95em] -rotate-12" />
            Hey, it&rsquo;s
            <br />
            Christmas time!
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
            Discover the magic of Christmas &mdash; gifts, games, and unforgettable experiences
            await you!
          </p>
          <Link href={ROUTES.explore} className={greenPill("lg", "mt-8")}>
            Explore Now <ArrowRightIcon className="size-5" />
          </Link>
        </div>

        <div className="relative -mx-4 sm:mx-0">
          <div
            aria-hidden
            className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,oklch(0.92_0.06_20/0.9),transparent_70%)]"
          />
          <Image
            src="/images/home/hero-santa.webp"
            alt="Santa ringing a golden bell and carrying a sack of presents beside a Christmas tree"
            width={494}
            height={317}
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="fade-hero relative w-full"
          />
        </div>
      </div>

      {/* Countdown card overlapping the bottom of the hero, as in the design. */}
      <div className="relative mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <Image
          src="/images/home/trees-left.webp"
          alt=""
          width={170}
          height={150}
          className="fade-soft pointer-events-none absolute -bottom-2 -left-6 hidden w-44 lg:block"
        />

        <div className="relative mx-auto max-w-3xl md:-mt-10">
          <div className="absolute -top-6 left-1/2 z-10 flex -translate-x-1/2 -rotate-2 items-center">
            <Image src="/images/home/holly.webp" alt="" width={42} height={38} className="-mr-3 w-10" />
            <p className="rounded-md bg-festive-green px-6 py-2 font-heading text-lg font-semibold whitespace-nowrap text-white shadow-md sm:px-10 sm:text-2xl">
              Christmas is Coming!
            </p>
            <Image src="/images/home/holly.webp" alt="" width={42} height={38} className="-ml-3 w-10 -scale-x-100" />
          </div>

          <div className="rounded-3xl bg-white/60 px-4 pt-10 pb-5 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.2)] ring-1 ring-white backdrop-blur-sm sm:px-6 dark:bg-card/60 dark:ring-white/10">
            <ChristmasCountdown />
          </div>

          <p className="absolute top-1/2 -right-56 hidden w-48 -translate-y-1/2 -rotate-8 text-center font-script text-2xl leading-tight xl:block">
            Let the Christmas
            <br />
            magic begin!
            <svg viewBox="0 0 160 14" aria-hidden className="mx-auto mt-1 w-36 text-foreground/70">
              <path d="M2 10c40-8 100-9 156-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </p>
        </div>
      </div>
    </section>
  );
}
