import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getSiteUrl } from "@/lib/supabase/config";

export async function GET(request: NextRequest) {
  let siteUrl: URL;
  try {
    siteUrl = getSiteUrl();
  } catch {
    return new Response("Auth callback is not configured.", { status: 503 });
  }

  const code = request.nextUrl.searchParams.get("code");
  if (!code) {
    return NextResponse.redirect(new URL("/login?authError=confirmation", siteUrl));
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(new URL("/login?authError=confirmation", siteUrl));
  }

  return NextResponse.redirect(new URL("/", siteUrl));
}
