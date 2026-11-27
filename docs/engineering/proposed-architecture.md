# Proposed Technical Architecture — Haven & Hill Realty

## 1. Stack & Justification
- **Frontend Framework:** **Next.js (App Router) + TypeScript (strict)** — Server Components for SEO-friendly `/properties/[slug]` and `/neighborhoods/[slug]`, async `searchParams` for shareable discovery URLs, and clean code splitting.
- **Styling:** **Tailwind CSS** mapped directly to `src/styles/tokens.css` CSS variables (single source of truth).
- **Motion:** **GSAP + ScrollTrigger** via `@gsap/react` (`useGSAP` + `gsap.matchMedia()`), isolated to `"use client"` leaves with strict `prefers-reduced-motion` compliance.
- **Database, Auth & Storage (Phase 7+):** **Supabase** (PostgreSQL + RLS + Custom JWT Claims for RBAC + Supabase Storage for verified property media).
- **Maps:** **Google Maps / Mapbox** dynamically imported (`next/dynamic`) only on PDP/discovery views that need spatial context, with approximate radius masking for private luxury listings.
- **Hosting:** **Vercel** for preview deployments, edge caching, and Next.js Image Optimization (`AVIF`/`WebP`).

## 2. System Architecture Diagram

```text
+-------------------------------------------------------------------+
|                        VERCEL EDGE / NEXT.JS                      |
|                                                                   |
|  [Public Routes - SSR/ISR]        [Admin Portal - Protected]      |
|  / , /properties , /buy , /rent   /admin/listings , /admin/leads  |
|  /properties/[slug] , /agents     /admin/viewings , /admin/audit  |
|         |                                   |                     |
|         v                                   v                     |
|  URL searchParams Filter Engine      Server Actions + Zod         |
|  (KES/USD, Location, Specs)          (supabase.auth.getUser())    |
+-------------------------------------------------------------------+
                  |                               |
                  v                               v
+-------------------------------------------------------------------+
|                     SUPABASE (Phase 7+)                           |
|  PostgreSQL + Row-Level Security (properties, media, agents,      |
|  leads, viewings, user_roles, audit_log) | Auth | Media Buckets   |
+-------------------------------------------------------------------+
```

## 3. Core Data Entities
- `Property`: `id`, `reference` (`HH-001`), `title`, `slug`, `purpose` (`sale` | `rent` | `lease`), `category`, `price_kes`, `price_period`, `status`, `location_area`, `specs` (beds, baths, area_sqm, plot_size, parking, utilities), `title_type`, `assigned_agent_id`, `verification_date`, `is_prototype`.
- `PropertyMedia`: `id`, `property_id`, `url`, `alt_text`, `room_tag`, `sort_order`, `is_featured`, `usage_status`.
- `Agent`: `id`, `name`, `slug`, `role`, `bio`, `phone`, `whatsapp`, `email`, `coverage_areas`, `portrait_url`, `is_active`.
- `Lead` & `Viewing`: `id`, `property_id`, `agent_id`, `client_name`, `client_phone`, `client_email`, `viewing_type` (`in_person` | `whatsapp_live`), `preferred_date`, `consent_timestamp`, `status`, `next_action`.

## 4. Performance & Testing Targets
- **Core Web Vitals:** `LCP <= 2.5s` (`priority` on hero only, `AVIF`/`WebP`), `INP <= 200ms` (`startTransition` on filters, dynamic map imports), `CLS <= 0.1` (locked `aspect-[3/2]` / `aspect-[16/10]` containers + `next/font`).
- **QA:** TypeScript strict check, production `next build`, Playwright/browser responsive visual checks (`360px`–`1920px`), and WCAG 2.2 AA keyboard/contrast verification.
