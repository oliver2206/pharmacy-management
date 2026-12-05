import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Dashboard from "@/app/dashboard";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function Home() {
  return (
    <Suspense fallback={<main className="auth-page">Loading your pharmacy workspace...</main>}>
      <AuthenticatedHome />
    </Suspense>
  );
}

async function AuthenticatedHome() {
  await connection();
  if (!isSupabaseConfigured()) {
    redirect("/login");
  }

  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const fullName = user.user_metadata.full_name?.trim() || "Pharmacy staff";
  return <Dashboard fullName={fullName} />;
}
