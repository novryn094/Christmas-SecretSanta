import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { ROUTES } from "@/lib/constants";

export function GamesBanner() {
  return (
    <section aria-labelledby="games-banner-title" className="mx-auto max-w-[96rem] px-4 pt-12 pb-4 sm:px-6">
      <div className="grid items-center gap-4 overflow-hidden rounded-3xl bg-white/70 px-6 py-6 text-center shadow-[0_8px_24px_-12px_rgb(0_0_0/0.2)] ring-1 ring-white md:grid-cols-[auto_1fr_auto_auto] md:py-2 md:pl-0 dark:bg-card dark:ring-white/10">
        <Image src="/images/games/banner-gifts.webp" alt="" width={400} height={106} className="fade-x hidden w-64 md:block lg:w-96" />
        <div>
          <h2 id="games-banner-title" className="text-2xl font-bold sm:text-3xl">
            More Christmas Fun Awaits!
          </h2>
          <p className="mt-1 text-foreground/80">Explore more games and make this Christmas even more special.</p>
        </div>
        <Link href={`${ROUTES.games}#games`} className={greenPill("lg", "mx-auto")}>
          Explore All Games <ArrowRightIcon aria-hidden className="size-5" />
        </Link>
        <Image src="/images/games/banner-gingerbread.webp" alt="" width={150} height={106} className="fade-soft hidden w-32 md:block" />
      </div>
    </section>
  );
}
