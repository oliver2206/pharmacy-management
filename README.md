# MediCore Pharmacy

MediCore is a pharmacy operations dashboard built with Next.js. Sign-in and account creation use Supabase Auth, with PostgreSQL storing each staff profile.

## Authentication setup

1. The default Supabase URL and publishable client key are configured in the app. Copy `.env.example` to `.env.local` only if you need to override them or set a different site URL. The Supabase settings are public client values; never add a service-role key.
2. Apply `supabase/migrations/20261205110000_create_profiles.sql` to the project database.
3. In Supabase Auth settings, enable email/password sign-in, set the site URL to `SITE_URL`, and allow the `/auth/callback` URL (for local development, `http://localhost:3000/auth/callback`) as a redirect URL. Email confirmation can remain enabled.
4. Install dependencies and start the app:

```bash
npm install
npm run dev
```

For deployment, set `SITE_URL` to the public app origin and add its `/auth/callback` URL to the Supabase redirect allowlist. Environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, when provided, override the built-in public defaults.

New users receive a profile row through a database trigger. Row-level security lets authenticated users read and update only their own profile. The dashboard inventory and prescription examples are still sample UI data; use additional tenant-aware tables and RLS policies before storing real pharmacy records.

## Checks

```bash
npm test
npm run lint
npm run build
```
