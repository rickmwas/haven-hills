---
name: premium-real-estate-ux
description: Guides property discovery, URL-persisted filtering, architectural property detail pages, agent assignment, and viewing/lead conversion flows for Haven & Hill Realty.
---

# Premium Real Estate UX

## When to Activate
Activate when building or updating `/properties`, `/buy`, `/rent`, `/commercial`, `/land-investment`, `/properties/[slug]`, `/agents`, or any inquiry/viewing form.

## Required Context Documents
- `docs/research/user-research.md`
- `docs/design/information-architecture.md`
- `docs/design/page-specifications.md`

## Procedure
1. **Discovery & Filtering:** Sync filter state (`purpose`, `category`, `location`, `minPrice`, `maxPrice`, `beds`, `sort`) with URL `searchParams` so searches are shareable and SSR-friendly. Include clear active-filter chips, result count, reset action, and helpful empty states.
2. **Property Detail Dossier:** Structure `/properties/[slug]` with: (a) editorial hero & full gallery, (b) sticky private dossier (KES price + period, reference ID, status, key specs), (c) architectural narrative & features, (d) honest location context, (e) assigned consultant with Call/WhatsApp + pre-filled Viewing Request Form.
3. **Lead Forms:** Validate Kenyan phone numbers cleanly, require explicit privacy consent, and provide clear loading, success, and error feedback.

## Failure Conditions
- Hiding core specs behind tabs or modals on desktop.
- Unclear distinction between `For sale` (total KES) and `For rent / lease` (`KES / month`).
- Broken or non-shareable filter state.

## Verification Checklist
- [ ] URL reflects active search filters and survives page refresh.
- [ ] Every active listing links to an assigned agent and pre-fills `property_ref` in the viewing form.
- [ ] Mobile viewing/WhatsApp CTA remains accessible without obscuring content.
