---
name: premium-component-engineering
description: Enforces clean TypeScript component architecture, single canonical site shell, and unified interactive states across all routes.
---

# Premium Component Engineering

## When to Activate
Activate when creating or refactoring React components in `src/components/`.

## Required Context Documents
- `docs/engineering/frontend-conventions.md`
- `docs/design/component-inventory.md`
- `docs/design/accessibility-specification.md`

## Procedure
1. Use strict TypeScript interfaces from `src/types/`—no `any` or untyped props.
2. Build on shared UI primitives (`Button`, `PropertyCard`, `PriceDisplay`, `SpecList`, `SiteHeader`, `SiteFooter`) rather than creating route-specific variants.
3. Implement all interactive states: `default`, `hover`, `active`, `focus-visible`, `disabled`, and `loading`.
4. Keep Server Components as the default; isolate `"use client"` strictly to interactive leaves (filters, galleries, forms, GSAP wrappers).

## Failure Conditions
- Duplicated header/footer/button implementations across routes.
- Missing keyboard focus rings or unlabeled icon buttons.

## Verification Checklist
- [ ] TypeScript compiles with zero errors.
- [ ] All interactive elements have `focus-visible` states and accessible names.
