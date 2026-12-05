import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function GET(request: NextRequest) {
  const siteUrlValue = process.env.SITE_URL;
  let siteUrl: URL;
  try {
    siteUrl = new URL(siteUrlValue ?? "");
    if (siteUrl.protocol !== "https:" && siteUrl.protocol !== "http:") {
      throw new Error("SITE_URL must use HTTP or HTTPS.");
    }
  } catch {
    return new Response("Auth callback is not configured.", { status: 503 });
  }

  const code = request.nextUrl.searchParams.get("code");
  if (!code || !isSupabaseConfigured()) {
    return NextResponse.redirect(new URL("/login?authError=confirmation", siteUrl));
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(new URL("/login?authError=confirmation", siteUrl));
  }

  return NextResponse.redirect(new URL("/", siteUrl));
}
