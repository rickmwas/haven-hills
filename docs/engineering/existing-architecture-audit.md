# Existing Repository & Architecture Audit

**Prepared by:** Technical Quality & Performance Lead (synthesizing Agent 4 research + direct workspace inspection)  
**Date:** 2026-11-27  

---

## 1. Current State of the Workspace
- **Repository Status:** Greenfield project initialized at `C:\Users\rickm\.gemini\antigravity\scratch\haven-and-hill-realty`. There is **no existing application codebase**, `package.json`, or legacy route implementation to migrate or preserve.
- **Supplied Client Materials Inspected:**
  1. `Haven_and_Hill_Realty_Business_Concept_and_Website_Brief.docx` — Complete 6-part business concept, 8 sample listings (`HH-001`–`HH-008`), 6 sample team profiles, brand system, sitemap, admin dashboard spec, and Kenyan compliance checklist.
  2. `Haven_Hill_Realty_Visual_Assets_(1).zip` — Extracted and preserved into `public/brand/` (`haven_hill_logo_supplied.png`, `cover_hero.png`, `property_01_meridian.png`–`property_08.png`, `management_team_concept.png`, `brand_identity_board.png`, `visual_concept_board_overall.png`, `visual_concept_board_brochure.png`, `source_property_photo_collage.png`).
  3. **4 Team Sheet Screenshots (`team_sheet_1..4.jpg`):** Inspected directly. Show individual portraits for David Mwangi, Sarah Wanjiku, Brian Otieno, Grace Njeri, Kevin Mutua, and Faith Achieng. **Critical finding:** Grace Njeri's portrait contains a visible third-party sign (`"XIMA REAL ESTATE"`) in the background, and portraits have inconsistent studio/office lighting. All must be replaced with consented, consistent Haven & Hill portraits before production launch.
  4. **Astra Reference (`websitedemos.net/brikly-construction-company-04/`):** Inspected via web search. Identified as a WordPress/Elementor construction template. Worth learning: disciplined section pacing, clear service breakdown, and high-contrast CTA placement. Not suited for Haven & Hill: generic WordPress card repetition, construction-specific visual tone, and lack of real estate search/filtering or KES/diaspora advisory flows.

---

## 2. Primary Technical Standards & Research Findings
*(Full citations in `docs/research/research-sources.md`)*

### 2.1 Accessibility (W3C WCAG 2.2 AA)
- **Target Size (SC 2.5.8):** Minimum 24×24 CSS px; Haven & Hill standardizes on `44×44px` minimum (`48×48px` on mobile nav/drawer controls).
- **Focus Not Obscured (SC 2.4.11):** Sticky header requires global `scroll-padding-top` so keyboard focus is never hidden behind fixed navigation.
- **Color & Non-Text Contrast (SC 1.4.3 & 1.4.11):** Normal text `>= 4.5:1`, UI borders/focus rings `>= 3:1`.
- **Forms & Auth (SC 3.3.1, 3.3.2, 3.3.7, 3.3.8):** Visible `<label>`s, `aria-describedby` errors, `aria-live="polite"` feedback, no cognitive-puzzle CAPTCHAs.
- **Carousels & Galleries (WAI-ARIA APG):** `inert` on off-screen slides, native `<button>` controls, no default auto-advance, `prefers-reduced-motion` instant/fade fallback.

### 2.2 Core Web Vitals (`web.dev`)
- **Targets:** `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.
- **Image Strategy:** `priority` + `fetchPriority="high"` strictly on the above-the-fold LCP hero image; AVIF/WebP formats; accurate `sizes` attributes; locked `aspect-ratio` containers to eliminate CLS.
- **Font Loading:** `next/font/google` (`Cormorant Garamond`, `DM Sans`) with `display: swap` and self-hosted WOFF2.

### 2.3 GSAP & ScrollTrigger (`gsap.com`)
- Wrap all animations in `"use client"` components using `useGSAP(() => { ... }, { scope: containerRef })` from `@gsap/react` for automatic context/ScrollTrigger cleanup on Next.js route changes.
- Use `gsap.matchMedia()` to disable pinning, scrubbing, and large translations under `(prefers-reduced-motion: reduce)`.
- Never hide above-the-fold LCP hero content behind JS-dependent `visibility: hidden`.

### 2.4 Next.js App Router + Supabase Architecture
- **URL-Persisted Search:** Store all discovery filters (`purpose`, `category`, `location`, `minPrice`, `maxPrice`, `beds`, `sort`, `page`) in URL `searchParams` read by Server Components.
- **SEO & Crawl Control:** Canonical metadata via `generateMetadata`, JSON-LD `RealEstateListing` schema on `/properties/[slug]`, and `noindex` on complex multi-filter combinations.
- **Defense-in-Depth RBAC (Phase 7+):** `@supabase/ssr` + `getUser()` validation + PostgreSQL RLS with custom JWT claims (`admin`, `managing_director`, `property_manager`, `agent`, `client_relations`).
