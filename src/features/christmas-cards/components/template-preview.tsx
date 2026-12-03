"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowRightIcon, EyeIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { greenPill } from "@/components/christmas/pill";

type Props = {
  name: string;
  categoryName: string;
  imageUrl: string | null;
  message: string;
  useHref: string;
};

/** "Preview" button and the dialog it opens: the template large, with its starter message. */
export function TemplatePreview({ name, categoryName, imageUrl, message, useHref }: Props) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={`Preview ${name}`}
        className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-2.5 text-xs max-sm:w-8 max-sm:px-0 sm:flex-1 font-semibold shadow-sm ring-1 ring-black/10 transition-colors outline-none hover:bg-festive-green/10 focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-sm dark:bg-white/10"
      >
        <EyeIcon aria-hidden className="size-3.5" /> <span className="max-sm:sr-only">Preview</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[36rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-background p-4 shadow-2xl ring-1 ring-black/10 transition-[scale,opacity] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 sm:p-5 dark:ring-white/10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-festive-pink">
            {imageUrl && <Image src={imageUrl} alt={`${name} card design`} fill sizes="36rem" className="object-cover" />}
          </div>
          <div className="mt-4 flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-festive-green">{categoryName}</p>
              <Dialog.Title className="text-3xl font-bold">{name}</Dialog.Title>
              <Dialog.Description className="mt-2 font-script text-2xl leading-snug text-foreground/85">
                “{message}”
              </Dialog.Description>
              <p className="mt-1 text-xs text-foreground/60">You can change the message and add a photo in the editor.</p>
            </div>
            <Dialog.Close
              aria-label="Close preview"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/10 outline-none hover:bg-festive-green/10 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10"
            >
              <XIcon aria-hidden className="size-4" />
            </Dialog.Close>
          </div>
          <Link href={useHref} className={greenPill("lg", "mt-4 w-full")}>
            Use This Template <ArrowRightIcon aria-hidden className="size-5" />
          </Link>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
