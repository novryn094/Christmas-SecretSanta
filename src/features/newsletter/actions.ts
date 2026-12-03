"use server";

import { createClient } from "@/lib/supabase/server";
import { newsletterSchema } from "@/lib/validations/newsletter";

export type NewsletterState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Changes on every submit so the form can react to repeated results. */
  submittedAt?: number;
  /** What was typed, so the field can be refilled after an error. */
  email?: string;
};

export async function subscribeToNewsletter(
  _previous: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const submittedAt = Date.now();
  const raw = formData.get("email");
  const email = typeof raw === "string" ? raw.trim() : "";
  const parsed = newsletterSchema.safeParse({ email });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0].message, submittedAt, email };
  }

  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    const { error } = await supabase.from("newsletter_subscribers").insert({
      email: parsed.data.email.toLowerCase(),
      user_id: data?.claims?.sub ?? null,
      source: "homepage",
    });

    // 23505 = already subscribed; treat it as success so addresses can't be probed.
    if (error && error.code !== "23505") throw error;
  } catch (error) {
    console.error("Newsletter sign-up failed", error);
    return {
      status: "error",
      message: "We couldn't sign you up right now. Please try again in a moment.",
      submittedAt,
      email,
    };
  }

  return {
    status: "success",
    message: "You're on the list! Festive surprises are on their way. 🎁",
    submittedAt,
  };
}
