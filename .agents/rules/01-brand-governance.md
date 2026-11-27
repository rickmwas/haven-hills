# 01 — Brand Governance

- **Single Source of Truth:** `src/styles/tokens.css` and `docs/brand/brand-foundation.md`.
- **Approved Palette:** Forest Green (`#202A25`), Warm Ivory (`#F4F0E8`), Muted Sand Gold (`#B69A72`), Pure White (`#FFFFFF`), plus verified semantic text/status tokens.
- **Approved Typography:** `Cormorant Garamond` (editorial serif display/headings) and `DM Sans` (UI, body, tabular KES pricing).
- **Logo Integrity:** Always render from `public/brand/logo/` (`logo-primary.svg`, `logo-light.svg`, `logo-stacked.svg`, `logo-mark.svg`, `favicon.svg`). Never reconstruct the logo with arbitrary HTML text or change its proportions, stroke weights, or clear space.
- **No Silent Changes:** Any change to brand color, font pairing, or logo geometry requires an entry in `docs/decisions/decision-log.md` and client approval.
