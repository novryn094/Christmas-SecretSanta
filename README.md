# SecretSanta

A Christmas celebration site: Gift Finder, Christmas Cards, Games, Advent Calendar,
Santa's Workshop and Secret Santa gift exchanges.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui and Supabase
(Auth, Postgres with row-level security, Storage and Edge Functions).

## Getting started

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and fill in the Supabase URL and publishable key
   (from your Supabase project's API settings, or from `npm run db:start` locally, which needs Docker).
3. Apply the schema: `npx supabase db push` (hosted project) or `npm run db:reset` (local).
4. Start the app: `npm run dev` and open http://localhost:3000

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript checks |
| `npm run db:start` / `db:stop` | Start or stop the local Supabase stack (Docker) |
| `npm run db:reset` | Recreate the local database from migrations and `supabase/seed.sql` |
| `npm run db:types` | Regenerate `src/types/database.types.ts` from the local database |

## Layout

- `src/app/(main)` public pages, `src/app/(auth)` sign-in pages, `src/app/(dashboard)` signed-in pages
- `src/features/<feature>` server actions, queries and logic per feature
- `src/components` UI (shadcn/ui in `components/ui`)
- `src/lib/supabase` Supabase clients for the browser, server and proxy; `src/proxy.ts` refreshes sessions and protects dashboard routes
- `supabase/migrations` database schema and access rules; `supabase/seed.sql` catalogue data
