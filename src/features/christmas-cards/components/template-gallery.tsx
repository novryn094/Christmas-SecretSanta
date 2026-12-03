import { MailIcon } from "lucide-react";
import Link from "next/link";

import { getCurrentUser } from "@/features/authentication/queries";
import { ROUTES } from "@/lib/constants";

import { getTemplateGallery } from "../queries";
import {
  cardGalleryHref,
  parseCardFilters,
  type CardSearchParams,
} from "../search-params";
import { TemplateCard } from "./template-card";
import { TemplateToolbar } from "./template-toolbar";

const grid =
  "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5";

/** Category chips, search and the template grid. Reads the URL and the session, so render it inside Suspense. */
export async function TemplateGallery({
  searchParams,
}: {
  searchParams: CardSearchParams;
}) {
  const filters = parseCardFilters(await searchParams);
  const [gallery, user] = await Promise.all([
    getTemplateGallery(filters),
    getCurrentUser(),
  ]);
  const returnTo = cardGalleryHref(filters);

  return (
    <>
      {/* Spans the gallery and the Create Your Own panel. Keyed so the search box and More menu reset when the URL changes. */}
      <div className="min-w-0 lg:col-span-2">
        <TemplateToolbar key={returnTo} filters={filters} />

        {gallery.source === "sample" && (
          <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-900">
            Showing the starter templates because Supabase isn&apos;t connected
            yet.
          </p>
        )}
      </div>

      <div className="min-w-0">
        <p role="status" className="sr-only">
          {gallery.templates.length === 1
            ? "1 template"
            : `${gallery.templates.length} templates`}
        </p>

        {gallery.templates.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/85 px-6 py-14 text-center ring-1 ring-white dark:bg-card dark:ring-white/10">
            <MailIcon aria-hidden className="size-10 text-festive-red" />
            <h3 className="text-2xl font-bold">No templates found</h3>
            <p className="text-foreground/75">
              Try another search or pick a different category.
            </p>
            <Link
              href={`${ROUTES.cards}#templates`}
              scroll={false}
              className="font-semibold text-festive-green hover:underline"
            >
              Show all templates
            </Link>
          </div>
        ) : (
          <ul className={grid}>
            {gallery.templates.map((template, i) => (
              <li key={template.id} className="min-w-0">
                <TemplateCard
                  template={template}
                  favourite={gallery.favouriteIds.has(template.id)}
                  signedIn={Boolean(user)}
                  returnTo={returnTo}
                  priority={i < 2}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export function TemplateGallerySkeleton() {
  return (
    <>
      <div aria-hidden className="h-14 animate-pulse rounded-2xl bg-white/60 lg:col-span-2 dark:bg-white/10" />
      <div aria-hidden className={grid}>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="aspect-[4/4.3] animate-pulse rounded-2xl bg-white/60 dark:bg-white/10" />
        ))}
      </div>
    </>
  );
}
