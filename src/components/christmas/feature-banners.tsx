import {
  ArrowRightIcon,
  CalendarDaysIcon,
  GiftIcon,
  HeartIcon,
  MailIcon,
  ShieldCheckIcon,
  TrophyIcon,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Banner = {
  href: string;
  title: string;
  text: string;
  cta: string;
  icon: LucideIcon;
  iconClass: string;
  image: string;
  size: readonly [number, number];
  tint: string;
};

const BANNERS: Banner[] = [
  {
    href: ROUTES.gifts,
    title: "Christmas Gift Finder",
    text: "Discover thoughtful gifts for everyone on your list.",
    cta: "Find Gifts",
    icon: GiftIcon,
    iconClass: "text-festive-green",
    image: "/images/home/banner-gifts.webp",
    size: [214, 152],
    tint: "from-emerald-50 via-white/80 to-rose-50",
  },
  {
    href: ROUTES.cards,
    title: "Create Christmas Cards",
    text: "Design beautiful cards and share the holiday cheer.",
    cta: "Create Card",
    icon: MailIcon,
    iconClass: "text-festive-red",
    image: "/images/home/banner-cards.webp",
    size: [216, 152],
    tint: "from-rose-50 via-white/80 to-pink-100",
  },
  {
    href: ROUTES.games,
    title: "Christmas Games",
    text: "Test your skills with fun Christmas games.",
    cta: "Play Games",
    icon: TrophyIcon,
    iconClass: "text-festive-gold",
    image: "/images/home/banner-games.webp",
    size: [236, 158],
    tint: "from-violet-50 via-white/80 to-sky-100",
  },
  {
    href: ROUTES.advent,
    title: "Advent Calendar",
    text: "25 days of surprises and festive joy.",
    cta: "Open Calendar",
    icon: CalendarDaysIcon,
    iconClass: "text-festive-green",
    image: "/images/home/banner-advent.webp",
    size: [272, 158],
    tint: "from-sky-50 via-white/80 to-sky-100",
  },
  {
    href: ROUTES.secretSanta,
    title: "Secret Santa",
    text: "Organize your gift exchange with friends.",
    cta: "Get Started",
    icon: ShieldCheckIcon,
    iconClass: "text-festive-green",
    image: "/images/home/banner-secret-santa.webp",
    size: [291, 152],
    tint: "from-rose-50 via-white/80 to-rose-100",
  },
  {
    href: ROUTES.explore,
    title: "Christmas Memories",
    text: "Share your favorite Christmas moments.",
    cta: "Share Memories",
    icon: HeartIcon,
    iconClass: "text-festive-red fill-festive-red",
    image: "/images/home/banner-memories.webp",
    size: [236, 152],
    tint: "from-orange-50 via-white/80 to-rose-50",
  },
];

export function FeatureBanners() {
  return (
    <section id="features" aria-label="Features" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-12 sm:px-6">
      <ul className="grid gap-4 md:grid-cols-2">
        {BANNERS.map(({ icon: Icon, ...banner }) => (
          <li
            key={banner.title}
            className={cn(
              "relative isolate flex min-h-40 overflow-hidden rounded-2xl bg-gradient-to-r shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white dark:from-card dark:via-card dark:to-card dark:ring-white/10",
              banner.tint,
            )}
          >
            <div className="relative z-10 flex max-w-[58%] flex-col justify-center gap-2 py-5 pl-5 sm:max-w-[58%] sm:pl-6">
              <h3 className="flex items-center gap-2 text-lg font-bold sm:text-xl xl:text-2xl">
                <Icon aria-hidden className={cn("size-6 shrink-0", banner.iconClass)} strokeWidth={2.2} />
                {banner.title}
              </h3>
              <p className="text-sm leading-snug text-foreground/85 sm:text-base">{banner.text}</p>
              <Link href={banner.href} className={greenPill("sm", "mt-2 self-start")}>
                {banner.cta}
                <ArrowRightIcon className="size-3.5" />
              </Link>
            </div>
            <Image
              src={banner.image}
              alt=""
              width={banner.size[0]}
              height={banner.size[1]}
              sizes="(min-width: 768px) 25vw, 50vw"
              className="fade-x absolute inset-y-0 right-0 -z-0 h-full w-auto max-w-[52%] object-cover object-left"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
