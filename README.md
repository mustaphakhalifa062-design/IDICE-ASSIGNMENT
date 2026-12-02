# Secondary School Management Portal — Phase 1

A beginner-friendly Next.js App Router starter for a secondary school portal. Phase 1 includes a responsive demo login, role-specific dashboard navigation, and the initial Supabase SQL schema.

## Run locally

1. Install Node.js 18.17 or newer.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000).
5. Choose a role on the login page and submit any non-empty email and password to preview its dashboard.

> The login is a UI-only demo. It does not authenticate users or store credentials. Supabase client setup and real authentication should be added in a later phase.

## Project structure

```text
src/
  app/                         App Router pages and global styles
    dashboard/[role]/          Shared role-based dashboard route
  components/                  Reusable login, sidebar, and dashboard UI
  config/                      Role labels and navigation definitions
  lib/                         Shared role types and helpers
supabase/schema.sql            Initial database schema
```

## What is included

- **Login page:** responsive email/password form and role selector for Admin, Teacher, Student, and Parent. The selected role is used to preview a dashboard.
- **Shared dashboard:** one route and layout render role-specific titles and placeholder sidebar links. Dashboard cards are placeholders, not live school data.
- **Supabase schema:** `users`, `classes`, `subjects`, `students`, and `grades`, with primary keys, foreign keys, useful constraints, and indexes.

## Database setup

Open `supabase/schema.sql` in the Supabase SQL Editor and run it in a development project. The `public.users` table is a profile table linked to Supabase's built-in `auth.users`; it does not replace the authentication table.

The schema is a starting point and does not yet configure Row Level Security policies. Before using real student or school data, enable RLS and add policies for each role; never put the Supabase service-role key in browser code.

## Next phase

After you confirm Phase 1, Phase 2 can connect Supabase authentication, load the user's actual role from their profile, and replace the dashboard placeholders with protected, data-backed pages.
