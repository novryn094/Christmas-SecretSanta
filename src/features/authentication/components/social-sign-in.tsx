"use client";

import { useActionState } from "react";

import { signInWithProvider, type AuthFormState } from "@/features/authentication/actions";
import { FormAlert } from "@/features/authentication/components/form-fields";
import type { OAuthProvider } from "@/lib/validations/auth";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5">
      <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23" />
      <path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.3 1.7l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.3 9.1 5.4 12 5.4" />
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="currentColor">
      <path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8a4.6 4.6 0 0 0-3.6-2c-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9a4.9 4.9 0 0 0-4.1 2.5c-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.5-4.1M14 5.2A4.3 4.3 0 0 0 15 2a4.4 4.4 0 0 0-2.9 1.5 4.1 4.1 0 0 0-1 3.1A3.6 3.6 0 0 0 14 5.2" />
    </svg>
  );
}

function MicrosoftLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5">
      <path fill="#F25022" d="M2 2h9.5v9.5H2z" />
      <path fill="#7FBA00" d="M12.5 2H22v9.5h-9.5z" />
      <path fill="#00A4EF" d="M2 12.5h9.5V22H2z" />
      <path fill="#FFB900" d="M12.5 12.5H22V22h-9.5z" />
    </svg>
  );
}

const PROVIDERS: { id: OAuthProvider; label: string; logo: React.ReactNode }[] = [
  { id: "google", label: "Google", logo: <GoogleLogo /> },
  { id: "apple", label: "Apple", logo: <AppleLogo /> },
  { id: "azure", label: "Microsoft", logo: <MicrosoftLogo /> },
];

const initialState: AuthFormState = { status: "idle" };

export function SocialSignIn({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(signInWithProvider, initialState);

  return (
    <div className="mt-7">
      <div className="flex items-center gap-4 text-sm text-foreground/75">
        <span aria-hidden className="h-px flex-1 bg-border" />
        or continue with
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>

      <form action={formAction} className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        <input type="hidden" name="next" value={next ?? ""} />
        {PROVIDERS.map((provider) => (
          <button
            key={provider.id}
            type="submit"
            name="provider"
            value={provider.id}
            disabled={pending}
            aria-label={`Continue with ${provider.label}`}
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-input bg-white text-sm font-medium shadow-sm transition-colors hover:bg-muted disabled:opacity-60 sm:h-13 sm:text-base dark:bg-white/5"
          >
            {provider.logo}
            <span className="hidden min-[400px]:inline">{provider.label}</span>
          </button>
        ))}
      </form>

      {state.status === "error" && state.message ? (
        <div className="mt-3">
          <FormAlert status="error" message={state.message} />
        </div>
      ) : null}
    </div>
  );
}
