import { ArrowRightIcon, Gamepad2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { Snowflakes } from "@/components/christmas/snowflakes";

export function GamesHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Snowflakes className="-z-10" />

      <Image
        src="/images/games/hero-santa.webp"
        alt="Santa playing with a game controller beside a snowman, a gingerbread house and snowy trees, with the words Let's Play!"
        width={896}
        height={322}
        priority
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="-z-10 w-full [mask-image:linear-gradient(to_bottom,black_75%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[56%] lg:object-cover lg:object-[70%_center] lg:[mask-image:linear-gradient(to_right,transparent,black_22%),linear-gradient(to_bottom,black_80%,transparent)] lg:[mask-composite:intersect] xl:w-[60%]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 lg:pt-8 lg:pb-12">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-black/5 dark:bg-white/10">
          <Gamepad2Icon aria-hidden className="size-4 text-festive-green" />
          Christmas Games
        </p>
        <h1 className="mt-4 text-5xl leading-none font-bold sm:text-7xl lg:text-[5.5rem]">Christmas Games</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
          Play, enjoy and spread the holiday cheer with our fun and festive games!
        </p>
        <Link href="#games" className={greenPill("lg", "mt-6")}>
          Start Playing <ArrowRightIcon aria-hidden className="size-5" />
        </Link>
      </div>
    </section>
  );
}
