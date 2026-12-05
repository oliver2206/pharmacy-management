const defaultSupabaseUrl = "https://vtrsoftmnpbantuaxmsx.supabase.co";
const defaultSupabasePublishableKey =
  "sb_publishable_N0gbt8p1IoU4V38aAnn9Cw_CVs7g91C";
const defaultSiteUrl = "http://localhost:3000";

export function getSupabaseConfig() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || defaultSupabaseUrl,
    publishableKey:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
      defaultSupabasePublishableKey,
  };
}

export function getSiteUrl(): URL {
  const siteUrl = new URL(process.env.SITE_URL?.trim() || defaultSiteUrl);
  if (siteUrl.protocol !== "https:" && siteUrl.protocol !== "http:") {
    throw new Error("SITE_URL must use HTTP or HTTPS.");
  }
  return siteUrl;
}
