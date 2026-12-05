import { Suspense } from "react";
import { connection } from "next/server";
import AuthForm from "@/app/ui/auth-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ authError?: string }>;
}) {
  return (
    <Suspense fallback={<main className="auth-page">Loading sign in...</main>}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ authError?: string }>;
}) {
  await connection();
  const { authError } = await searchParams;
  const initialNotice = authError === "confirmation"
    ? "That confirmation link is invalid or has expired. Sign up again to receive a new one."
    : undefined;

  return (
    <AuthForm
      mode="login"
      configured={isSupabaseConfigured()}
      initialNotice={initialNotice}
    />
  );
}
