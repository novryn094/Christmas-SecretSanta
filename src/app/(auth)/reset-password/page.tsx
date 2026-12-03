import type { Metadata } from "next";

import { AuthCard } from "@/features/authentication/components/auth-card";
import { ResetPasswordForm } from "@/features/authentication/components/password-reset-forms";

export const metadata: Metadata = { title: "Choose a New Password" };

// Reached from the reset email via /auth/callback, which signs the person in first.
export default function ResetPasswordPage() {
  return (
    <AuthCard title="New Password" subtitle="Choose a new password for your account">
      <ResetPasswordForm />
    </AuthCard>
  );
}
