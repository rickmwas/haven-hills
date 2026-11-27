---
name: website-performance-audit
description: Audits Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1), font loading, bundle size, and WCAG 2.2 AA compliance.
---

# Website Performance Audit

## When to Activate
Activate before any milestone sign-off, after adding heavy media/maps/animations, or during Phase 9 QA.

## Required Context Documents
- `docs/engineering/performance-strategy.md`
- `docs/design/accessibility-specification.md`

## Procedure
1. Verify `LCP` image uses `priority` + `fetchPriority="high"` and modern formats (AVIF/WebP).
2. Verify zero `CLS` from images (explicit aspect ratios) and web fonts (`next/font` + `display: swap`).
3. Verify heavy client widgets (maps, lightboxes) are dynamically imported (`next/dynamic`).
4. Run accessibility checks (keyboard tab order, focus visibility, ARIA gallery states, form labels, contrast).

## Failure Conditions
- Lazy-loading the above-the-fold hero image.
- Claiming metrics pass without actually running a measurement or build check.

## Verification Checklist
- [ ] Production build succeeds cleanly (`next build`).
- [ ] LCP, CLS, INP, and WCAG 2.2 AA checks documented with actual observed results.
