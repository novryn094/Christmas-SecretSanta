import { MailIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { FavouriteHeart } from "@/components/christmas/favourite-heart";
import { greenPill } from "@/components/christmas/pill";

import { setTemplateFavourite } from "../actions";
import type { CardTemplate } from "../queries";
import { createCardHref } from "../search-params";
import { TemplatePreview } from "./template-preview";

type Props = {
  template: CardTemplate;
  favourite: boolean;
  signedIn: boolean;
  returnTo: string;
  priority?: boolean;
};

export function TemplateCard({ template, favourite, signedIn, returnTo, priority }: Props) {
  const useHref = createCardHref(template.slug);

  return (
    <article className="relative flex h-full flex-col rounded-2xl bg-white/90 p-2 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-white transition-transform hover:-translate-y-0.5 dark:bg-card dark:ring-white/10">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-festive-pink">
        {template.imageUrl ? (
          <Image
            src={template.imageUrl}
            alt={`${template.name} card design`}
            fill
            priority={priority}
            sizes="(min-width: 1536px) 15vw, (min-width: 1280px) 20vw, (min-width: 768px) 30vw, 46vw"
            className="object-cover"
          />
        ) : (
          <div className="grid size-full place-items-center">
            <MailIcon aria-hidden className="size-10 text-festive-red/70" />
          </div>
        )}
        <FavouriteHeart
          itemId={template.id}
          itemName={template.name}
          saved={favourite}
          signedIn={signedIn}
          returnTo={returnTo}
          action={setTemplateFavourite}
        />
      </div>
      <h3 className="mt-2 px-1 font-sans text-sm font-semibold">{template.name}</h3>
      <div className="mt-auto flex gap-1.5 px-0.5 pt-2 pb-0.5">
        <TemplatePreview
          name={template.name}
          categoryName={template.categoryName}
          imageUrl={template.imageUrl}
          message={template.message}
          useHref={useHref}
        />
        <Link href={useHref} aria-label={`Use the ${template.name} template`} className={greenPill("sm", "h-8 min-w-0 flex-1 px-2.5 whitespace-nowrap sm:text-sm")}>
          Use Template
        </Link>
      </div>
    </article>
  );
}
