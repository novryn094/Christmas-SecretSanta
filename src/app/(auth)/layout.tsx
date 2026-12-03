import { HomeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { SantaHat } from "@/components/christmas/santa-hat";
import { Snowflakes } from "@/components/christmas/snowflakes";
import { Logo } from "@/components/layout/logo";
import { ROUTES } from "@/lib/constants";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-1 flex-col overflow-hidden">
      <Snowflakes />
      <Image
        src="/images/auth/village-right.webp"
        alt=""
        width={84}
        height={384}
        className="fade-soft pointer-events-none absolute right-0 bottom-0 hidden w-24 xl:block"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-8">
        <Logo className="text-xl sm:text-2xl" />
        <Link
          href={ROUTES.home}
          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/60 sm:text-base dark:hover:bg-white/10"
        >
          <HomeIcon aria-hidden className="size-5" />
          Back to Home
        </Link>
      </header>

      <main className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-start gap-6 px-4 pb-10 sm:px-8 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-10">
        <section className="flex flex-col items-center text-center lg:pt-4">
          <h1 className="font-bold">
            <span className="block text-3xl sm:text-4xl lg:text-5xl">Welcome to</span>
            <span className="mt-1 block text-5xl leading-tight sm:text-6xl lg:text-7xl">
              Secret
              <span className="relative inline-block text-festive-green">
                <SantaHat className="absolute top-[0.02em] left-[0.02em] z-10 w-[0.42em] -rotate-12" />
                Santa
              </span>
              !
            </span>
          </h1>
          <p className="mt-3 max-w-md text-base text-foreground/85 sm:text-lg">
            Join our Christmas community and make this holiday season even more special!
          </p>

          <div className="relative mt-4 hidden w-full max-w-2xl lg:block">
            <Image
              src="/images/auth/santa-snowman.webp"
              alt="Santa giving a thumbs up next to a snowman holding a sign that says Let's celebrate Christmas together!"
              width={792}
              height={688}
              priority
              sizes="(min-width: 1024px) 45vw, 0px"
              className="w-full [mask-image:radial-gradient(ellipse_62%_64%_at_50%_44%,black_58%,transparent_100%)]"
            />
          </div>
        </section>

        {children}
      </main>
    </div>
  );
}
