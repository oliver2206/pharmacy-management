import assert from "node:assert/strict";
import test from "node:test";
import { getSiteUrl, getSupabaseConfig } from "./config.ts";

test("Supabase config defaults to the app project and local site URL", () => {
  const previous = {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    siteUrl: process.env.SITE_URL,
  };
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  delete process.env.SITE_URL;

  try {
    assert.deepEqual(getSupabaseConfig(), {
      url: "https://vtrsoftmnpbantuaxmsx.supabase.co",
      publishableKey: "sb_publishable_N0gbt8p1IoU4V38aAnn9Cw_CVs7g91C",
    });
    assert.equal(getSiteUrl().toString(), "http://localhost:3000/");
  } finally {
    restoreEnvironment(previous);
  }
});

test("Supabase environment values override defaults", () => {
  const previous = {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    siteUrl: process.env.SITE_URL,
  };
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://override.example";
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "override-key";
  process.env.SITE_URL = "https://pharmacy.example";

  try {
    assert.deepEqual(getSupabaseConfig(), {
      url: "https://override.example",
      publishableKey: "override-key",
    });
    assert.equal(getSiteUrl().toString(), "https://pharmacy.example/");
  } finally {
    restoreEnvironment(previous);
  }
});

function restoreEnvironment(previous: {
  url: string | undefined;
  key: string | undefined;
  siteUrl: string | undefined;
}) {
  if (previous.url === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  else process.env.NEXT_PUBLIC_SUPABASE_URL = previous.url;
  if (previous.key === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  else process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = previous.key;
  if (previous.siteUrl === undefined) delete process.env.SITE_URL;
  else process.env.SITE_URL = previous.siteUrl;
}
