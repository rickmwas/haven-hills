---
name: design-system-maintenance
description: Maintains single-source-of-truth design tokens, Tailwind theme mappings, and component documentation without drift.
---

# Design System Maintenance

## When to Activate
Activate when adding or modifying tokens in `src/styles/tokens.css`, Tailwind config, or shared primitives in `docs/design/design-system.md`.

## Required Context Documents
- `src/styles/tokens.css`
- `docs/design/design-system.md`
- `docs/design/component-inventory.md`

## Procedure
1. Define every new color, spacing, radius, type scale, or motion value in `src/styles/tokens.css` first.
2. Map Tailwind utility classes directly to CSS custom properties—never duplicate raw hex or pixel values across config and CSS.
3. Update `docs/design/design-system.md` and `docs/decisions/decision-log.md` whenever a token is added or changed.

## Failure Conditions
- Competing token definitions between `tokens.css`, `tailwind.config`, and component files.

## Verification Checklist
- [ ] `tokens.css` is the sole canonical definition.
- [ ] Documentation matches code tokens 1:1.
