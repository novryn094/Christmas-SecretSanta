import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { Snowflakes } from "@/components/christmas/snowflakes";
import { LogoMark } from "@/components/layout/logo";

export function ExploreHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Snowflakes className="-z-10" />

      {/* Village, snowman and signpost scene filling the right of the hero. */}
      <Image
        src="/images/explore/hero-village.webp"
        alt="A snowy Christmas village with a big tree, a snowman holding a lantern and a signpost pointing to Activities, Games, Gifts and More"
        width={1036}
        height={400}
        priority
        sizes="(min-width: 1024px) 70vw, 100vw"
        className="-z-10 w-full [mask-image:linear-gradient(to_bottom,black_75%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%] xl:w-[68%] lg:object-cover lg:object-left lg:[mask-image:linear-gradient(to_right,transparent,black_22%),linear-gradient(to_bottom,black_78%,transparent)] lg:[mask-composite:intersect]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:pt-10 lg:pb-20">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-black/5 dark:bg-white/10">
          <LogoMark className="h-4" />
          Discover the Magic
        </p>
        <h1 className="mt-5 text-6xl leading-[0.95] font-bold sm:text-7xl lg:text-8xl">
          Explore
          <br />
          Christmas
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
          Discover the wonderful world of Christmas! Explore festive activities, magical
          experiences and create unforgettable memories.
        </p>
        <Link href="#categories" className={greenPill("lg", "mt-7")}>
          Start Exploring <ArrowRightIcon className="size-5" />
        </Link>
      </div>
    </section>
  );
}
