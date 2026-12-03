import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { getCardTemplate } from "@/features/christmas-cards/queries";
import type { CardSearchParams } from "@/features/christmas-cards/search-params";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = { title: "Create a Card" };

const STEPS = [
  "Pick a template (or start from a blank card)",
  "Write your message and choose fonts and colours",
  "Add a photo if you like",
  "Preview, then save, download or share (sign-in needed to save)",
];

/** Holding page for the card editor, which is built from its own design. */
export default function CreateCardPage({ searchParams }: { searchParams: CardSearchParams }) {
  return (
    <>
      <div className="mx-auto max-w-3xl px-4 pt-8">
        <Link href={`${ROUTES.cards}#templates`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-festive-green hover:underline">
          <ArrowLeftIcon aria-hidden className="size-4" /> Back to templates
        </Link>
      </div>
      <Suspense fallback={null}>
        <ChosenTemplate searchParams={searchParams} />
      </Suspense>
      <PagePlaceholder title="Card Editor" description="Make the card your own." steps={STEPS} />
    </>
  );
}

async function ChosenTemplate({ searchParams }: { searchParams: CardSearchParams }) {
  const slug = (await searchParams).template;
  const template = typeof slug === "string" ? await getCardTemplate(slug) : null;
  if (!template) return null;

  return (
    <div className="mx-auto mt-6 flex max-w-3xl items-center gap-4 px-4">
      {template.imageUrl && (
        <Image src={template.imageUrl} alt="" width={214} height={166} className="w-36 rounded-xl shadow-md" />
      )}
      <div>
        <p className="text-sm font-semibold text-festive-green">Your template</p>
        <p className="text-2xl font-bold">{template.name}</p>
        <p className="font-script text-xl text-foreground/80">“{template.message}”</p>
      </div>
    </div>
  );
}
