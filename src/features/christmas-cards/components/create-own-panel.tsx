import { ArrowRightIcon, CircleCheckIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";
import { LogoMark } from "@/components/layout/logo";

import { createCardHref } from "../search-params";

const STEPS = ["Choose a template", "Add your message", "Personalize with photos", "Download or share"];

export function CreateOwnPanel() {
  return (
    <aside
      aria-labelledby="create-own-title"
      className="self-start rounded-2xl bg-gradient-to-b from-emerald-50 to-white/90 p-5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white lg:sticky lg:top-20 dark:from-card dark:to-card dark:ring-white/10"
    >
      <h2 id="create-own-title" className="flex items-center gap-2 font-sans text-lg font-bold">
        <LogoMark className="h-7" /> Create Your Own Card
      </h2>
      <p className="mt-2 text-sm text-foreground/80">Design a unique Christmas card with your message.</p>
      <Image
        src="/images/cards/create-own.webp"
        alt=""
        width={232}
        height={140}
        className="mx-auto mt-4 w-full max-w-60 rounded-xl"
      />
      <ul className="mt-4 space-y-2.5">
        {STEPS.map((step) => (
          <li key={step} className="flex items-center gap-2.5 text-sm">
            <CircleCheckIcon aria-hidden className="size-5 shrink-0 fill-festive-green text-white" />
            {step}
          </li>
        ))}
      </ul>
      <Link href={createCardHref()} className={greenPill("lg", "mt-5 w-full")}>
        Start Creating <ArrowRightIcon aria-hidden className="size-5" />
      </Link>
    </aside>
  );
}
