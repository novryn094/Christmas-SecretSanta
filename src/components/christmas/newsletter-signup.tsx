"use client";

import { useActionState } from "react";

import { LogoMark } from "@/components/layout/logo";
import { greenPill } from "@/components/christmas/pill";
import { subscribeToNewsletter, type NewsletterState } from "@/features/newsletter/actions";
import { cn } from "@/lib/utils";

const initialState: NewsletterState = { status: "idle", message: "" };

export function NewsletterSignup() {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initialState);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl bg-white/90 p-5 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.2)] ring-1 ring-white sm:p-6 md:flex-row md:items-center dark:bg-card/90 dark:ring-white/10">
      <div className="flex items-center gap-3 md:flex-1">
        <LogoMark className="h-11 shrink-0" />
        <div>
          <h2 className="font-sans text-lg font-bold tracking-normal sm:text-xl">
            Join our Christmas community!
          </h2>
          <p className="text-xs text-foreground/75 sm:text-sm">
            Get the latest updates, special events and more festive surprises.
          </p>
        </div>
      </div>

      <form action={formAction} className="md:w-80" noValidate>
        <div className="flex items-center gap-1 rounded-full bg-muted/70 p-1 ring-1 ring-black/5 focus-within:ring-2 focus-within:ring-ring/50 dark:bg-white/5">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            key={state.submittedAt}
            defaultValue={state.status === "error" ? state.email : ""}
            id="newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email address"
            aria-invalid={state.status === "error" || undefined}
            aria-describedby="newsletter-message"
            className="h-9 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
          />
          <button type="submit" disabled={pending} className={greenPill("md", "rounded-full")}>
            {pending ? "Joining…" : "Subscribe"}
          </button>
        </div>
        <p
          id="newsletter-message"
          role="status"
          className={cn(
            "mt-1.5 min-h-5 px-3 text-xs",
            state.status === "error" ? "text-destructive" : "text-festive-green",
          )}
        >
          {state.message}
        </p>
      </form>
    </div>
  );
}
