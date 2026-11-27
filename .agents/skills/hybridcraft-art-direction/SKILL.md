---
name: hybridcraft-art-direction
description: Applies the HybridCraft Design Rule—challenging generic templates, enforcing intentional page composition, and triggering the External-Design Escalation Boundary when code cannot achieve studio quality.
---

# HybridCraft Art Direction

## When to Activate
Activate when designing a new page, composing a section layout, or evaluating whether a visual requirement belongs in code or an external design tool.

## Required Context Documents
- `docs/design/hybridcraft-principles.md`
- `docs/design/strategic-design-direction.md`
- `docs/research/ai-slop-failure-analysis.md`

## Procedure
1. State the specific design intention of the page/section before writing layout code.
2. Verify the composition avoids repetitive 3-column card grids, generic pill buttons, and arbitrary spacing.
3. Alternate surface rhythm intentionally (`#F4F0E8` Warm Ivory, `#FFFFFF` Pure White, `#202A25` Forest Green) with `1px` architectural hairlines rather than heavy drop shadows.
4. **External-Design Escalation Check:** If a visual element requires bespoke architectural illustration, 3D rendering, or complex photo compositing, STOP and write an external-design specification (tool, dimensions, format, color tokens, integration path) instead of writing fragile CSS hacks.

## Failure Conditions
- Adding decorative complexity (glows, gradients, floating pills, icons) to disguise weak composition.
- Repeating identical section layouts across different routes.

## Verification Checklist
- [ ] Every section earns its existence and has a clear visual hierarchy.
- [ ] No generic luxury clichés or template-looking card walls.
- [ ] External-design boundary respected where applicable.
