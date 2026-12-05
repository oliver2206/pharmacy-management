import { Suspense } from "react";
import { connection } from "next/server";
import AuthForm from "@/app/ui/auth-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function SignupPage() {
  return (
    <Suspense fallback={<main className="auth-page">Loading account setup...</main>}>
      <SignupContent />
    </Suspense>
  );
}

async function SignupContent() {
  await connection();
  return <AuthForm mode="signup" configured={isSupabaseConfigured()} />;
}
