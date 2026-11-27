---
name: responsive-visual-qa
description: Systematic multi-viewport visual and functional verification protocol across 360px to 1920px breakpoints in a real browser.
---

# Responsive Visual QA

## When to Activate
Activate after building or modifying any page, layout, navigation drawer, or interactive gallery before reporting completion.

## Required Context Documents
- `docs/design/responsive-design-specification.md`
- `docs/planning/quality-acceptance-criteria.md`

## Procedure
1. Launch the local dev server and inspect the rendered application in a real browser.
2. Test key viewports: `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`.
3. Verify: zero horizontal overflow, clean header/logo transitions, >= 44x44px touch targets, readable line lengths (`55–75ch`), intact image aspect ratios, and working mobile drawers/filters.

## Failure Conditions
- Reporting visual quality without actually opening and inspecting the rendered pages.
- Horizontal scrollbars or clipped text/images at any target breakpoint.

## Verification Checklist
- [ ] Desktop (1440px) and Mobile (375px) inspected directly.
- [ ] Zero console errors or broken asset paths.
