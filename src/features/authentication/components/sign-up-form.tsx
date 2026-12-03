"use client";

import { ArrowRightIcon, LockIcon, MailIcon, UserIcon, UserPlusIcon } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";

import { signUp, type AuthFormState } from "@/features/authentication/actions";
import {
  FormAlert,
  PasswordField,
  SubmitButton,
  TextField,
} from "@/features/authentication/components/form-fields";
import { SocialSignIn } from "@/features/authentication/components/social-sign-in";
import { useFocusFirstError } from "@/hooks/use-focus-first-error";
import { ROUTES } from "@/lib/constants";

const initialState: AuthFormState = { status: "idle" };

export function SignUpForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(signUp, initialState);
  const errors = state.fieldErrors ?? {};
  const formRef = useFocusFirstError(state.submittedAt);

  if (state.status === "success" && state.message) {
    return (
      <div className="flex flex-col gap-5 text-center">
        <p className="text-5xl" aria-hidden>
          📬
        </p>
        <FormAlert status="success" message={state.message} />
        <p className="text-sm text-muted-foreground">
          Wrong address or no email after a few minutes?{" "}
          <Link href={ROUTES.signUp} className="font-semibold text-festive-green hover:underline">
            Try again
          </Link>
        </p>
      </div>
    );
  }

  return (
    <>
      <form ref={formRef} action={formAction} noValidate className="flex flex-col gap-4">
        {state.status === "error" && state.message ? <FormAlert status="error" message={state.message} /> : null}

        <input type="hidden" name="next" value={next ?? ""} />
        <TextField
          key={`name-${state.submittedAt ?? 0}`}
          label="Your name"
          icon={UserIcon}
          name="displayName"
          autoComplete="name"
          required
          maxLength={60}
          defaultValue={state.values?.displayName}
          error={errors.displayName}
        />
        <TextField
          key={`email-${state.submittedAt ?? 0}`}
          label="Email address"
          icon={MailIcon}
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.values?.email}
          error={errors.email}
        />
        <PasswordField
          label="Password"
          icon={LockIcon}
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          hint="At least 8 characters"
          error={errors.password}
        />

        <p className="px-1 text-xs text-muted-foreground sm:text-sm">
          By creating an account you agree to our{" "}
          <Link href={ROUTES.terms} className="font-medium text-festive-green hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href={ROUTES.privacy} className="font-medium text-festive-green hover:underline">
            Privacy policy
          </Link>
          .
        </p>

        <SubmitButton pending={pending} icon={UserPlusIcon} pendingLabel="Creating your account…">
          Create Account
        </SubmitButton>
      </form>

      <SocialSignIn next={next} />

      <p className="mt-7 text-center text-sm sm:text-base">
        Already have an account?{" "}
        <Link href={ROUTES.signIn} className="inline-flex items-center gap-1 font-semibold text-festive-green hover:underline">
          Sign In <ArrowRightIcon aria-hidden className="size-4" />
        </Link>
      </p>
    </>
  );
}
