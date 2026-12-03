import { Suspense } from "react";

import { HeaderAccount, HeaderAccountFallback } from "@/components/layout/header-account";
import { Logo } from "@/components/layout/logo";
import { DesktopNav, MobileNav } from "@/components/layout/main-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-festive-pink/75 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <DesktopNav />
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <Suspense fallback={<HeaderAccountFallback />}>
              <HeaderAccount />
            </Suspense>
          </div>
          <MobileNav>
            <div className="flex items-center justify-end gap-2">
              <Suspense fallback={<HeaderAccountFallback />}>
                <HeaderAccount />
              </Suspense>
            </div>
          </MobileNav>
        </div>
      </div>
    </header>
  );
}
