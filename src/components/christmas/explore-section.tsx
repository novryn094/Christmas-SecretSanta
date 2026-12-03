import { ArrowRightIcon, SnowflakeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ITEMS = [
  {
    href: ROUTES.gifts,
    title: "Christmas Gifts",
    text: "Find the perfect gift",
    image: "/images/home/explore-gifts.webp",
    size: [180, 108],
    tint: "from-rose-100/90 to-white/80",
  },
  {
    href: ROUTES.cards,
    title: "Greeting Cards",
    text: "Share your wishes",
    image: "/images/home/explore-cards.webp",
    size: [190, 100],
    tint: "from-orange-100/80 to-white/80",
  },
  {
    href: ROUTES.games,
    title: "Christmas Games",
    text: "Play and enjoy",
    image: "/images/home/explore-games.webp",
    size: [185, 100],
    tint: "from-sky-100/90 to-white/80",
  },
  {
    href: ROUTES.advent,
    title: "Advent Calendar",
    text: "Open a new surprise daily",
    image: "/images/home/explore-advent.webp",
    size: [180, 108],
    tint: "from-amber-100/80 to-white/80",
  },
] as const;

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-3">
        <span aria-hidden className="hidden h-px w-12 bg-foreground/30 sm:block" />
        <SnowflakeIcon aria-hidden className="size-4 text-festive-red/70" />
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        <SnowflakeIcon aria-hidden className="size-4 text-festive-red/70" />
        <span aria-hidden className="hidden h-px w-12 bg-foreground/30 sm:block" />
      </div>
      {subtitle ? <p className="mt-1 text-sm text-foreground/80">{subtitle}</p> : null}
    </div>
  );
}

export function ExploreSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <SectionTitle title="Explore Christmas" subtitle="A world of festive fun awaits you" />

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={cn(
                "group flex h-full flex-col items-center rounded-2xl bg-gradient-to-b px-3 pt-3 pb-4 text-center shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white transition-transform hover:-translate-y-1 dark:from-card dark:to-card dark:ring-white/10",
                item.tint,
              )}
            >
              <Image
                src={item.image}
                alt=""
                width={item.size[0]}
                height={item.size[1]}
                className="fade-soft h-24 w-auto object-contain sm:h-28"
              />
              <h3 className="mt-2 font-sans text-base font-bold tracking-normal">{item.title}</h3>
              <p className="text-xs text-foreground/75 sm:text-sm">{item.text}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-festive-green">
                Learn More
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
