import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { ROUTES } from "@/lib/constants";

export function GiftBanner() {
  return (
    <section aria-labelledby="gift-banner-title" className="mx-auto max-w-7xl px-4 pt-12 pb-4 sm:px-6">
      <div className="grid items-center gap-4 overflow-hidden rounded-3xl bg-white/70 px-6 py-6 text-center shadow-[0_8px_24px_-12px_rgb(0_0_0/0.2)] ring-1 ring-white md:grid-cols-[auto_1fr_auto] md:py-3 md:pl-0 dark:bg-card dark:ring-white/10">
        <Image
          src="/images/gifts/banner-gifts.webp"
          alt=""
          width={330}
          height={102}
          className="fade-x mx-auto hidden w-64 md:block lg:w-80"
        />
        <div>
          <h2 id="gift-banner-title" className="text-2xl font-bold sm:text-3xl">
            Make Christmas Extra Special
          </h2>
          <p className="mt-1 text-foreground/80">
            Find the perfect gift and create unforgettable memories this Christmas.
          </p>
        </div>
        <Link href={ROUTES.explore} className={greenPill("lg", "mx-auto")}>
          Explore More <ArrowRightIcon aria-hidden className="size-5" />
        </Link>
      </div>
    </section>
  );
}
