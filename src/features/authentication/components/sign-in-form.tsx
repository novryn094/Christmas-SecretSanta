"use client";

import { ArrowRightIcon, LockIcon, LogInIcon, MailIcon } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";

import { signIn, type AuthFormState } from "@/features/authentication/actions";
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

export function SignInForm({ next, notice }: { next?: string; notice?: string }) {
  const [state, formAction, pending] = useActionState(signIn, initialState);
  const errors = state.fieldErrors ?? {};
  const formRef = useFocusFirstError(state.submittedAt);

  return (
    <>
      <form ref={formRef} action={formAction} noValidate className="flex flex-col gap-4">
        {state.message ? (
          <FormAlert status={state.status === "success" ? "success" : "error"} message={state.message} />
        ) : notice ? (
          <FormAlert status="error" message={notice} />
        ) : null}

        <input type="hidden" name="next" value={next ?? ""} />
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
          autoComplete="current-password"
          required
          error={errors.password}
        />

        <div className="flex items-center justify-between gap-3 px-1 text-sm sm:text-base">
          <label className="flex cursor-pointer items-center gap-2.5 font-medium">
            <input
              type="checkbox"
              name="remember"
              defaultChecked
              className="size-5 cursor-pointer rounded accent-festive-green"
            />
            Remember me
          </label>
          <Link href={ROUTES.forgotPassword} className="text-sm font-semibold text-festive-green hover:underline">
            Forgot password?
          </Link>
        </div>

        <SubmitButton pending={pending} icon={LogInIcon} pendingLabel="Signing in…">
          Sign In
        </SubmitButton>
      </form>

      <SocialSignIn next={next} />

      <p className="mt-7 text-center text-sm sm:text-base">
        Don&rsquo;t have an account?{" "}
        <Link href={ROUTES.signUp} className="inline-flex items-center gap-1 font-semibold text-festive-green hover:underline">
          Sign Up <ArrowRightIcon aria-hidden className="size-4" />
        </Link>
      </p>
    </>
  );
}
