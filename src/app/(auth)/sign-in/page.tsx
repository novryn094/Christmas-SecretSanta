import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthCard } from "@/features/authentication/components/auth-card";
import { FormSkeleton } from "@/features/authentication/components/form-skeleton";
import { SignInForm } from "@/features/authentication/components/sign-in-form";
import { readAuthSearchParams, type AuthSearchParams } from "@/features/authentication/search-params";

export const metadata: Metadata = { title: "Sign In" };

async function SignInFormWithParams({ searchParams }: { searchParams: AuthSearchParams }) {
  const { next, notice } = await readAuthSearchParams(searchParams);
  return <SignInForm next={next} notice={notice} />;
}

export default function SignInPage({ searchParams }: { searchParams: AuthSearchParams }) {
  return (
    <AuthCard tabs title="Welcome Back!" subtitle="Sign in to continue your Christmas journey">
      <Suspense fallback={<FormSkeleton />}>
        <SignInFormWithParams searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}
