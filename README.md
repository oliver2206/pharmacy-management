# MediCore Pharmacy

MediCore is a pharmacy operations dashboard built with Next.js. Sign-in and account creation use Supabase Auth, with PostgreSQL storing each staff profile.

## Authentication setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in the project URL, publishable key, and site URL. These are configuration values; never put a Supabase secret or service-role key in the browser or commit it.
3. Apply `supabase/migrations/20261205110000_create_profiles.sql` to the project database.
4. In Supabase Auth settings, enable email/password sign-in, set the site URL to `SITE_URL`, and allow the `/auth/callback` URL (for local development, `http://localhost:3000/auth/callback`) as a redirect URL. Email confirmation can remain enabled.
5. Install dependencies and start the app:

```bash
npm install
npm run dev
```

New users receive a profile row through a database trigger. Row-level security lets authenticated users read and update only their own profile. The dashboard inventory and prescription examples are still sample UI data; use additional tenant-aware tables and RLS policies before storing real pharmacy records.

## Checks

```bash
npm test
npm run lint
npm run build
```
