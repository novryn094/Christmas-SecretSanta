import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthCard } from "@/features/authentication/components/auth-card";
import { FormSkeleton } from "@/features/authentication/components/form-skeleton";
import { SignUpForm } from "@/features/authentication/components/sign-up-form";
import { readAuthSearchParams, type AuthSearchParams } from "@/features/authentication/search-params";

export const metadata: Metadata = { title: "Sign Up" };

async function SignUpFormWithParams({ searchParams }: { searchParams: AuthSearchParams }) {
  const { next } = await readAuthSearchParams(searchParams);
  return <SignUpForm next={next} />;
}

export default function SignUpPage({ searchParams }: { searchParams: AuthSearchParams }) {
  return (
    <AuthCard tabs title="Join the Fun!" subtitle="Create your account to save gifts, cards and more">
      <Suspense fallback={<FormSkeleton fields={3} />}>
        <SignUpFormWithParams searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}
