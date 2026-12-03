"use server";

import type { AuthError } from "@supabase/supabase-js";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import type { z } from "zod";

import { ROUTES } from "@/lib/constants";
import { getSiteUrl, getSupabaseEnv } from "@/lib/env";
import { safeNextPath } from "@/lib/redirects";
import { createClient } from "@/lib/supabase/server";
import { SESSION_ONLY_COOKIE } from "@/lib/supabase/session-preference";
import {
  forgotPasswordSchema,
  oauthProviderSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
  type OAuthProvider,
} from "@/lib/validations/auth";

export type AuthFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<string, string>>;
  /** Non-secret values to refill the form after an error. */
  values?: { email?: string; displayName?: string };
  submittedAt?: number;
};

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function fieldErrorsFrom(error: z.ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    fieldErrors[key] ??= issue.message;
  }
  return fieldErrors;
}

/** Where auth emails and OAuth providers should send people back to. */
async function siteOrigin() {
  const headerList = await headers();
  return headerList.get("origin") ?? getSiteUrl();
}

function friendlyAuthError(error: AuthError): string {
  switch (error.code) {
    case "invalid_credentials":
      return "That email and password don't match. Please try again.";
    case "email_not_confirmed":
      return "Please confirm your email address first. Check your inbox for our link.";
    case "user_already_exists":
    case "email_exists":
      return "There's already an account with that email. Try signing in instead.";
    case "weak_password":
      return "Please choose a stronger password.";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "Too many attempts. Please wait a minute and try again.";
    case "email_address_not_authorized":
      return "We can't send emails to that address yet. Please try again later, or contact us.";
    case "signup_disabled":
      return "New sign-ups are paused right now. Please try again later.";
    case "provider_disabled":
    case "validation_failed":
      return "That sign-in option isn't available yet.";
    default:
      return "Something went wrong. Please try again in a moment.";
  }
}

const PROVIDER_NAMES: Record<OAuthProvider, string> = { google: "Google", apple: "Apple", azure: "Microsoft" };

/**
 * Asks Supabase whether a social sign-in is switched on. Without this check, a
 * disabled provider sends people to a bare Supabase error page.
 */
async function isProviderEnabled(provider: OAuthProvider) {
  const { url, key } = getSupabaseEnv();
  const response = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
  if (!response.ok) return true; // Can't tell, so let Supabase decide.
  const settings = (await response.json()) as { external?: Partial<Record<string, boolean>> };
  return settings.external?.[provider] === true;
}

const unexpected: AuthFormState = {
  status: "error",
  message: "We couldn't reach the sign-in service. Please try again in a moment.",
};

export async function signIn(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const submittedAt = Date.now();
  const email = text(formData, "email").trim();
  const parsed = signInSchema.safeParse({
    email,
    password: text(formData, "password"),
    remember: formData.get("remember") === "on",
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsFrom(parsed.error), values: { email }, submittedAt };
  }

  // Must be set before signing in so the new session cookies follow it.
  const cookieStore = await cookies();
  if (parsed.data.remember) {
    cookieStore.delete(SESSION_ONLY_COOKIE);
  } else {
    cookieStore.set(SESSION_ONLY_COOKIE, "1", { httpOnly: true, sameSite: "lax", path: "/" });
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    if (error) {
      return { status: "error", message: friendlyAuthError(error), values: { email }, submittedAt };
    }
  } catch (error) {
    console.error("Sign-in failed", error);
    return { ...unexpected, values: { email }, submittedAt };
  }

  redirect(safeNextPath(text(formData, "next"), ROUTES.dashboard));
}

export async function signUp(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const submittedAt = Date.now();
  const values = { email: text(formData, "email").trim(), displayName: text(formData, "displayName") };
  const parsed = signUpSchema.safeParse({ ...values, password: text(formData, "password") });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsFrom(parsed.error), values, submittedAt };
  }

  const next = safeNextPath(text(formData, "next"), ROUTES.dashboard);
  let signedIn = false;

  try {
    const supabase = await createClient();
    const origin = await siteOrigin();
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        // Read by the handle_new_user trigger to create the profile.
        data: { display_name: parsed.data.displayName },
        emailRedirectTo: `${origin}${ROUTES.authCallback}?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) {
      return { status: "error", message: friendlyAuthError(error), values, submittedAt };
    }
    signedIn = Boolean(data.session);
  } catch (error) {
    console.error("Sign-up failed", error);
    return { ...unexpected, values, submittedAt };
  }

  // Projects without email confirmation return a session straight away.
  if (signedIn) redirect(next);

  return {
    status: "success",
    message: `Almost there! We've sent a confirmation link to ${parsed.data.email}. Open it to finish creating your account.`,
    values,
    submittedAt,
  };
}

export async function requestPasswordReset(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const submittedAt = Date.now();
  const email = text(formData, "email").trim();
  const parsed = forgotPasswordSchema.safeParse({ email });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsFrom(parsed.error), values: { email }, submittedAt };
  }

  try {
    const supabase = await createClient();
    const origin = await siteOrigin();
    const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
      redirectTo: `${origin}${ROUTES.authCallback}?next=${encodeURIComponent(ROUTES.resetPassword)}`,
    });
    if (error?.code === "over_email_send_rate_limit" || error?.code === "over_request_rate_limit") {
      return { status: "error", message: friendlyAuthError(error), values: { email }, submittedAt };
    }
    // Any other error is not shown, so nobody can find out which emails have accounts.
  } catch (error) {
    console.error("Password reset request failed", error);
    return { ...unexpected, values: { email }, submittedAt };
  }

  return {
    status: "success",
    message: `If there's an account for ${parsed.data.email}, a reset link is on its way. Check your inbox.`,
    submittedAt,
  };
}

export async function updatePassword(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const submittedAt = Date.now();
  const parsed = resetPasswordSchema.safeParse({
    password: text(formData, "password"),
    confirmPassword: text(formData, "confirmPassword"),
  });
  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrorsFrom(parsed.error), submittedAt };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
    if (error) {
      const message =
        error.code === "session_not_found" || error.status === 401
          ? "Your reset link has expired. Please ask for a new one."
          : error.code === "same_password"
            ? "Please choose a password you haven't used before."
            : friendlyAuthError(error);
      return { status: "error", message, submittedAt };
    }
  } catch (error) {
    console.error("Password update failed", error);
    return { ...unexpected, submittedAt };
  }

  redirect(ROUTES.dashboard);
}

export async function signInWithProvider(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const submittedAt = Date.now();
  const provider = oauthProviderSchema.safeParse(formData.get("provider"));
  if (!provider.success) {
    return { status: "error", message: "That sign-in option isn't available.", submittedAt };
  }

  let url: string | null = null;
  try {
    if (!(await isProviderEnabled(provider.data))) {
      return {
        status: "error",
        message: `Signing in with ${PROVIDER_NAMES[provider.data]} isn't available yet. Please use your email address instead.`,
        submittedAt,
      };
    }
    const supabase = await createClient();
    const origin = await siteOrigin();
    const next = safeNextPath(text(formData, "next"), ROUTES.dashboard);
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: provider.data,
      options: {
        redirectTo: `${origin}${ROUTES.authCallback}?next=${encodeURIComponent(next)}`,
        // Microsoft only returns an email address when asked for it.
        scopes: provider.data === "azure" ? "email" : undefined,
      },
    });
    if (error) return { status: "error", message: friendlyAuthError(error), submittedAt };
    url = data.url;
  } catch (error) {
    console.error("OAuth sign-in failed", error);
    return { ...unexpected, submittedAt };
  }

  if (!url) return { ...unexpected, submittedAt };
  redirect(url);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  (await cookies()).delete(SESSION_ONLY_COOKIE);
  redirect(ROUTES.home);
}
