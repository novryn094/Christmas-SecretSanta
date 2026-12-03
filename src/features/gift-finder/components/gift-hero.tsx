import { ArrowRightIcon, GiftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { Snowflakes } from "@/components/christmas/snowflakes";

export function GiftHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Snowflakes className="-z-10" />

      <Image
        src="/images/gifts/hero-santa.webp"
        alt="Santa holding a wrapped present beside a snowman, Christmas trees and a pile of gifts in the snow"
        width={976}
        height={340}
        priority
        sizes="(min-width: 1024px) 62vw, 100vw"
        className="-z-10 w-full [mask-image:linear-gradient(to_bottom,black_75%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[60%] lg:object-cover lg:object-[70%_center] lg:[mask-image:linear-gradient(to_right,transparent,black_25%),linear-gradient(to_bottom,black_80%,transparent)] lg:[mask-composite:intersect] xl:w-[64%]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 lg:pt-8 lg:pb-14">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-black/5 dark:bg-white/10">
          <GiftIcon aria-hidden className="size-4 text-festive-red" />
          Find the Perfect Gift
        </p>
        <h1 className="mt-4 text-6xl leading-none font-bold sm:text-7xl lg:text-8xl">Gift Finder</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
          Discover the ideal Christmas gift for your loved ones. Search, filter and find something truly special!
        </p>
        <Link href="#gift-finder" className={greenPill("lg", "mt-6")}>
          Explore More <ArrowRightIcon aria-hidden className="size-5" />
        </Link>
      </div>
    </section>
  );
}
