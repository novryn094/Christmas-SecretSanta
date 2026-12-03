import { HeartIcon } from "lucide-react";
import Link from "next/link";

import { CurrentYear } from "@/components/layout/current-year";
import { Logo } from "@/components/layout/logo";
import { SocialIcon } from "@/components/layout/social-icon";
import { FOOTER_NAV, SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="bg-white/50 backdrop-blur-sm dark:bg-black/20">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pt-8 pb-4 sm:px-6 md:grid-cols-[1fr_auto_1fr]">
        <Logo className="justify-self-center text-xl md:justify-self-start" />

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm font-medium">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-festive-green">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex justify-center gap-3 md:justify-self-end">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.network}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${SITE_NAME} on ${social.label}`}
                className="grid size-8 place-items-center rounded-full bg-foreground text-background transition-transform hover:-translate-y-0.5"
              >
                <SocialIcon network={social.network} className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="pb-6 text-center text-xs text-foreground/70">
        © <CurrentYear /> {SITE_NAME}. Spread the Christmas joy!{" "}
        <HeartIcon aria-hidden className="inline size-3.5 fill-festive-red text-festive-red" />
      </p>
    </footer>
  );
}
