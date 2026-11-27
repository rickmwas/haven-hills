---
name: brand-governance
description: Enforces Haven & Hill Realty brand identity, palette contrast rules, typography hierarchy, and SVG logo integrity across all routes and components.
---

# Brand Governance

## When to Activate
Activate whenever modifying visual styles, headers, footers, typography, color tokens, or logo placement.

## Required Context Documents
- `docs/brand/brand-foundation.md`
- `docs/brand/brand-guidelines.md`
- `docs/brand/logo-specification.md`
- `src/styles/tokens.css`

## Procedure
1. Use only canonical tokens from `src/styles/tokens.css` (`#202A25`, `#F4F0E8`, `#B69A72`, `#FFFFFF`, plus accessible semantic tokens such as `#7D633F` for gold accents on light surfaces).
2. Enforce `Cormorant Garamond` strictly at `>= 22px` for display headlines, section titles, and property titles. Never use it for body copy, buttons, or small UI labels.
3. Enforce `DM Sans` with `font-variant-numeric: tabular-nums` for all KES/USD prices, floor areas, and specification tables.
4. Render logos exclusively from `public/brand/logo/` (`logo-primary.svg`, `logo-light.svg`, `logo-stacked.svg`, `logo-mark.svg`).

## Failure Conditions
- Using `#B69A72` for small text on `#F4F0E8` or `#FFFFFF` (fails WCAG AA at 2.35:1 / 2.67:1).
- Recreating the `HAVEN & HILL` wordmark with ad-hoc HTML text or altering SVG proportions.

## Verification Checklist
- [ ] Zero hardcoded hex colors outside `src/styles/tokens.css`.
- [ ] Logo renders cleanly in both light and dark header/footer contexts.
- [ ] All text pairings meet WCAG 2.2 AA contrast ratios.
