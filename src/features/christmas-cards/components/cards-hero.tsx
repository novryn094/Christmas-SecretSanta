import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { Snowflakes } from "@/components/christmas/snowflakes";
import { LogoMark } from "@/components/layout/logo";

import { createCardHref } from "../search-params";

export function CardsHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Snowflakes className="-z-10" />

      <Image
        src="/images/cards/hero-santa.webp"
        alt="Santa holding up a Merry Christmas card next to a snowman, Christmas trees and presents in the snow"
        width={906}
        height={340}
        priority
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="-z-10 w-full [mask-image:linear-gradient(to_bottom,black_75%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[56%] lg:object-cover lg:object-[75%_center] lg:[mask-image:linear-gradient(to_right,transparent,black_22%),linear-gradient(to_bottom,black_80%,transparent)] lg:[mask-composite:intersect] xl:w-[60%]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 lg:pt-8 lg:pb-14">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-black/5 dark:bg-white/10">
          <LogoMark className="h-4" />
          Christmas Cards
        </p>
        <h1 className="mt-4 text-5xl leading-none font-bold sm:text-7xl lg:text-[5.5rem]">Christmas Cards</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
          Create and share your personalized Christmas greetings with beautiful templates and heartfelt messages.
        </p>
        <Link href={createCardHref()} className={greenPill("lg", "mt-6")}>
          Create Your Card <ArrowRightIcon aria-hidden className="size-5" />
        </Link>
      </div>
    </section>
  );
}
