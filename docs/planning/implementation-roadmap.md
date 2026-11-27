# Implementation Roadmap & Acceptance Criteria

## Staged Delivery Plan

| Phase | Scope | Status |
|---|---|---|
| **Phase 0 — Repository & Context** | Initialize workspace, preserve supplied assets, create `AGENTS.md`, `.agents/rules/`, and `.agents/skills/`. | **Complete** |
| **Phase 1 — Research & Strategy** | Multi-agent research (11 competitors, Astra critique, 8 personas, WCAG/CWV/GSAP, failure analysis). | **Complete** |
| **Phase 2 — Brand & Tokens** | Canonical SVG logo suite (`public/brand/logo/`), `src/styles/tokens.css`, brand & asset manifest docs. | **Complete** |
| **Phase 3 — Design Architecture** | Sitemap, IA, HybridCraft direction (*Editorial Private Realty*), design system, and technical architecture. | **Complete** |
| **Phase 4 — Design Approval & Visual Presentation** | Present visual composition boards (homepage, PDP, mobile) and Design Director report for client sign-off. | **Current Gate (Awaiting Client Approval)** |
| **Phase 5 — Design-System Implementation** | Initialize Next.js + TypeScript + Tailwind + GSAP project, implement `tokens.css`, site shell, and shared primitives. | Pending Approval |
| **Phase 6 — Public Website Implementation** | Build `/`, `/properties`, `/properties/[slug]`, `/buy`, `/rent`, `/commercial`, `/land-investment`, `/property-management`, `/about`, `/agents`, `/contact`. | Pending Phase 5 |
| **Phase 7 — Functionality & Integrations** | URL-persisted search/filtering, Viewing Request & Appraisal flows, WhatsApp routing, and optional Supabase + `/admin` portal. | Pending Phase 6 |
| **Phase 8 — Visual Refinement** | Multi-breakpoint visual QA (`360px`–`1920px`) in a real browser. | Pending Phase 7 |
| **Phase 9 — Quality Assurance** | WCAG 2.2 AA audit, Core Web Vitals (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`), security validation. | Pending Phase 8 |
| **Phase 10 — Launch Readiness** | Swap placeholder listings/portraits/contacts for verified production data using brief Section 05 checklist. | Pending Real Content |

## Project Risks & External-Design Escalation
1. **Prototype Asset Risk:** `cover_hero.png`, `property_01`–`08`, and `management_team_concept.png` are AI concepts; `team_sheet_2.jpg` contains third-party `"XIMA REAL ESTATE"` signage. *Mitigation:* Quarantined as `concept-prototype` until real photography is supplied.
2. **External-Design Needs:** Editable vector print masters (AI/EPS/PDF) for stationery/signboards and high-res photography retouching (e.g., removing the dark right edge on `cover_hero.png` permanently) belong in Illustrator/Photoshop/Figma rather than CSS workarounds.
