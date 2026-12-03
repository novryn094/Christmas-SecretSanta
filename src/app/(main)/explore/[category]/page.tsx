import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { greenPill } from "@/components/christmas/pill";
import { EXPLORE_CATEGORIES, getExploreCategory } from "@/features/explore/data";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return EXPLORE_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getExploreCategory((await params).category);
  return category ? { title: category.title, description: category.description } : {};
}

// Unknown slugs must 404 before anything streams, so this page reads params up front.
// Every real category is prerendered by generateStaticParams, so nothing actually waits.
export const instant = false;

export default async function ExploreCategoryPage({ params }: Props) {
  const category = getExploreCategory((await params).category);
  if (!category) notFound();

  const others = EXPLORE_CATEGORIES.filter((other) => other.slug !== category.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <Link
        href={`${ROUTES.explore}#categories`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-festive-green hover:underline"
      >
        <ArrowLeftIcon aria-hidden className="size-4" /> Back to Explore
      </Link>

      <header
        className={cn(
          "mt-5 flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-b px-6 py-8 text-center shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white sm:flex-row sm:text-left dark:from-card dark:to-card dark:ring-white/10",
          category.tint,
        )}
      >
        <Image src={category.icon} alt="" width={100} height={96} priority className="fade-soft h-28 w-auto shrink-0" />
        <div>
          <p className="font-script text-2xl text-festive-red">{category.tagline}</p>
          <h1 className="text-4xl font-bold sm:text-5xl">{category.title}</h1>
          <p className="mt-2 max-w-xl text-foreground/85 sm:text-lg">{category.description}</p>
        </div>
      </header>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {category.ideas.map((idea) => (
          <li
            key={idea.title}
            className="flex flex-col items-start gap-2 rounded-2xl bg-white/85 p-5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-black/5 dark:bg-card dark:ring-white/10"
          >
            <h2 className="text-xl font-bold">{idea.title}</h2>
            <p className="text-sm text-foreground/85">{idea.text}</p>
            <Link href={idea.href} className={greenPill("md", "mt-auto")}>
              {idea.cta} <ArrowRightIcon aria-hidden className="size-4" />
            </Link>
          </li>
        ))}
      </ul>

      <nav aria-label="More to explore" className="mt-12">
        <h2 className="text-2xl font-bold">More to explore</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`${ROUTES.explore}/${other.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/85 py-1 pr-4 pl-1 text-sm font-semibold shadow-sm ring-1 ring-black/5 hover:ring-festive-green dark:bg-card dark:ring-white/10"
              >
                <Image src={other.icon} alt="" width={100} height={96} className="fade-soft size-8 object-contain" />
                {other.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
