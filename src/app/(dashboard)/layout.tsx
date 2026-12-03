import Image from "next/image";
import { Suspense } from "react";

import { Snowflakes } from "@/components/christmas/snowflakes";
import { DashboardNav } from "@/components/layout/dashboard-nav";
import { RequireSignedIn } from "@/components/layout/require-signed-in";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="relative isolate flex-1">
        <Snowflakes className="-z-10" />
        <div className="mx-auto grid w-full max-w-[96rem] grid-cols-[minmax(0,1fr)] gap-5 px-4 pt-4 pb-10 sm:px-6 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:pt-6">
          <aside className="min-w-0 lg:space-y-4">
            <div className="lg:rounded-2xl lg:bg-white/80 lg:p-1.5 lg:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] lg:ring-1 lg:ring-white lg:backdrop-blur-sm lg:dark:bg-card lg:dark:ring-white/10">
              <DashboardNav />
            </div>
            <Image
              src="/images/profile/sidebar-reindeer.webp"
              alt="A smiling reindeer above a snowy sign: Have a Merry Christmas!"
              width={228}
              height={370}
              loading="eager"
              className="hidden w-full rounded-2xl shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white lg:block"
            />
          </aside>
          <main className="min-w-0">
            <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />}>
              <RequireSignedIn>{children}</RequireSignedIn>
            </Suspense>
          </main>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
