import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthCard } from "@/features/authentication/components/auth-card";
import { FormSkeleton } from "@/features/authentication/components/form-skeleton";
import { ForgotPasswordForm } from "@/features/authentication/components/password-reset-forms";
import { readAuthSearchParams, type AuthSearchParams } from "@/features/authentication/search-params";

export const metadata: Metadata = { title: "Forgot Password" };

async function ForgotPasswordFormWithParams({ searchParams }: { searchParams: AuthSearchParams }) {
  const { notice } = await readAuthSearchParams(searchParams);
  return <ForgotPasswordForm notice={notice} />;
}

export default function ForgotPasswordPage({ searchParams }: { searchParams: AuthSearchParams }) {
  return (
    <AuthCard title="Forgot Password?" subtitle="Enter your email and we'll send you a link to reset it">
      <Suspense fallback={<FormSkeleton fields={1} />}>
        <ForgotPasswordFormWithParams searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}
