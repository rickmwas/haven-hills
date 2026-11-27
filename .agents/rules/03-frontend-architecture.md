# 03 — Frontend Architecture

- **Stack:** Next.js (App Router), TypeScript (strict), Tailwind CSS mapped to `src/styles/tokens.css`, GSAP (progressive enhancement), and Supabase (PostgreSQL, Auth, Storage) for Phase 7+.
- **Separation of Concerns:** Keep data/content models (`src/data/` or Supabase queries), domain types (`src/types/`), reusable UI primitives (`src/components/ui/`), site shell (`src/components/layout/`), and route pages (`src/app/`) cleanly separated.
- **URL-Shareable Discovery:** Property search and filter states on `/properties` must sync cleanly with URL search parameters.
- **Server-Side Security:** Validate all lead/viewing form submissions on the server; never expose service-role keys in client bundles.
