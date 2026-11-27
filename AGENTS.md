# Haven & Hill Realty — Project Instructions (`AGENTS.md`)

**Classification:** Premium client commission (international luxury real estate agency standard)  
**Client:** Haven & Hill Realty Ltd (Nairobi, Kenya — Residential, Commercial, Land & Property Management)  
**Tagline:** *Find your place in the world.*  
**North Star:** *Design with intention. Engineer with discipline. Refuse mediocrity.*

---

## 1. Mandatory Onboarding
Before editing any file, creating any page, or proposing any visual change, every agent MUST:
1. Read `.agents/skills/project-onboarding/SKILL.md`
2. Read `docs/README.md` to locate the authoritative documents for your task.
3. Read `docs/decisions/decision-log.md` so you do not reverse approved decisions.
4. Read `docs/brand/brand-foundation.md` and `src/styles/tokens.css`.

## 2. Core Governance Rules
All workspace rules live in `.agents/rules/`:
- `00-project-context.md` — Client identity, Nairobi market context, and Phase-gating.
- `01-brand-governance.md` — Canonical palette (`#202A25`, `#F4F0E8`, `#B69A72`, `#FFFFFF`), typography (`Cormorant Garamond` + `DM Sans`), and SVG logo family.
- `02-hybridcraft-design.md` — The HybridCraft Design Rule and **External-Design Escalation Boundary**.
- `03-frontend-architecture.md` — Next.js App Router, TypeScript, Tailwind CSS, and Supabase architecture.
- `04-component-consistency.md` — Single canonical component & token system; no ad-hoc route overrides.
- `05-motion-and-animation.md` — Purposeful GSAP + ScrollTrigger, `gsap.matchMedia()`, cleanup, and `prefers-reduced-motion`.
- `06-accessibility-and-responsive.md` — WCAG 2.2 AA compliance and intentional 360px–1920px responsive transformations.
- `07-performance-and-quality.md` — Core Web Vitals (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`) and image pipeline.
- `08-content-integrity.md` — Honest placeholder labeling, KES formatting, and zero fabricated claims.

## 3. External-Design Boundary (Critical)
If a visual requirement cannot be achieved to a genuinely high standard via standard frontend engineering (e.g., bespoke architectural illustration, 3D environment, complex photo composite, custom lettering):
**STOP. DO NOT IMPROVISE WITH 500+ LINES OF CSS HACKS.**
Document the limitation, recommend an external tool (Figma, Illustrator, Photoshop, Blender), specify dimensions/format/tokens, and present for approval.

## 4. Skills Directory
Activate the matching skill in `.agents/skills/<name>/SKILL.md` before performing specialized work:
- `project-onboarding`, `brand-governance`, `hybridcraft-art-direction`, `premium-real-estate-ux`, `design-system-maintenance`, `premium-component-engineering`, `responsive-visual-qa`, `gsap-motion-engineering`, `asset-production-and-integration`, `website-performance-audit`.
