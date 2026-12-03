"use client";

import { ArrowLeftIcon, KeyRoundIcon, LockIcon, MailIcon, SendIcon } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";

import {
  requestPasswordReset,
  updatePassword,
  type AuthFormState,
} from "@/features/authentication/actions";
import {
  FormAlert,
  PasswordField,
  SubmitButton,
  TextField,
} from "@/features/authentication/components/form-fields";
import { useFocusFirstError } from "@/hooks/use-focus-first-error";
import { ROUTES } from "@/lib/constants";

const initialState: AuthFormState = { status: "idle" };

function BackToSignIn() {
  return (
    <p className="mt-7 text-center text-sm sm:text-base">
      <Link href={ROUTES.signIn} className="inline-flex items-center gap-1 font-semibold text-festive-green hover:underline">
        <ArrowLeftIcon aria-hidden className="size-4" /> Back to Sign In
      </Link>
    </p>
  );
}

/** Step 1: ask for the email address and send a reset link. */
export function ForgotPasswordForm({ notice }: { notice?: string }) {
  const [state, formAction, pending] = useActionState(requestPasswordReset, initialState);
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
        <SubmitButton pending={pending} icon={SendIcon} pendingLabel="Sending…">
          {state.status === "success" ? "Send again" : "Send reset link"}
        </SubmitButton>
      </form>
      <BackToSignIn />
    </>
  );
}

/** Step 2: reached from the email link, choose a new password. */
export function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(updatePassword, initialState);
  const errors = state.fieldErrors ?? {};
  const formRef = useFocusFirstError(state.submittedAt);

  return (
    <>
      <form ref={formRef} action={formAction} noValidate className="flex flex-col gap-4">
        {state.status === "error" && state.message ? <FormAlert status="error" message={state.message} /> : null}
        <PasswordField
          label="New password"
          icon={LockIcon}
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          hint="At least 8 characters"
          error={errors.password}
        />
        <PasswordField
          label="Confirm new password"
          icon={LockIcon}
          name="confirmPassword"
          autoComplete="new-password"
          required
          error={errors.confirmPassword}
        />
        <SubmitButton pending={pending} icon={KeyRoundIcon} pendingLabel="Saving…">
          Save new password
        </SubmitButton>
      </form>
      <BackToSignIn />
    </>
  );
}
