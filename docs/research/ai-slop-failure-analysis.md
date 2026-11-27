# Design Failure Analysis & Prevention Playbook

**Scope:** Concrete diagnosis and engineering prevention of composition, typography, component, content, interaction, and photography failures—replacing generic templates with deliberate architectural craft.

---

## 1. Composition Failures
- **Repeated 50/50 & 3-Column Block Cadence:** Consecutive identical grids cause banner blindness. *Prevention:* Enforce a 12-column CSS grid with varied asymmetric splits (`7fr 5fr`, full-bleed bands, `3fr 9fr` discovery) and ban consecutive sections from sharing the same skeleton.
- **Identical Card Templates Across Entities:** Rendering listings, agents, and articles in one generic `<Card />` destroys scannability. *Prevention:* Build purpose-specific `<ListingCard />`, `<EditorialFeatureCard />`, `<AdvisorCard />`, and `<NeighborhoodCard />`.
- **Equal-Distance Headings & Arbitrary Spacing:** Placing headings equidistant from previous and next sections breaks Gestalt grouping. *Prevention:* Lock to an 8px spacing scale (`src/styles/tokens.css`) and enforce `>= 2.5x` top margin vs. bottom margin on headings.
- **"Everything Is Bold" & Assembled-Not-Designed Feel:** Competing `text-6xl` headings and mixed shadow/radius styles erode trust. *Prevention:* One focal point and one primary CTA per viewport; crisp `1px` architectural hairlines (`rgba(32,42,37,0.12)`) and consistent `0px–4px` radii.

## 2. Typography Failures
- **Too-Similar Sans Pairings & Hairline Serif Misuse:** Setting `Cormorant Garamond` below `22px` breaks delicate strokes on standard displays. *Prevention:* Enforce `>= 22px` floor on `Cormorant Garamond`, `DM Sans` for UI/body, and `font-variant-numeric: tabular-nums` on all KES/USD prices and specs.
- **Unconstrained Line Lengths & Mobile Scaling Traps:** Prose >85ch fatigues readers; `user-scalable=no` violates WCAG 1.4.4. *Prevention:* `max-width: 65ch` on narrative copy, `1rem` (`16px`) minimum on mobile body/inputs, and pinch-to-zoom always enabled.

## 3. Component Failures
- **Pill Buttons Everywhere & Stacked FABs:** Identical `rounded-full` buttons and tags blur clickability; bottom-right chat/tool FABs obscure content. *Prevention:* Crisp `2px–4px` architectural button radii, flat non-pill status labels, zero stacked corner FABs, and specific verb-first CTA labels (ban *"Learn More"*, *"Submit"*).

## 4. Content Failures
- **Luxury Clichés, Fake Testimonials & Unsourced Stats:** *"Unmatched luxury"*, *"epitome of excellence"*, and invented *"99.8% satisfaction"* counters destroy credibility. *Prevention:* Banned-cliché editorial rule, zero fabricated quotes/metrics, and concrete architectural/material specifics on every listing.

## 5. Interaction Failures
- **Scroll-Jacking, Hover-Only Info & Dead-End Filters:** Overriding native scroll or hiding prices/actions behind `:hover` breaks touch and keyboard users. *Prevention:* Native scroll preserved, zero `:hover`-only data, `gsap.matchMedia()` respecting `prefers-reduced-motion`, and one-tap filter relaxation on empty search states.

## 6. Photography Failures
- **Inconsistent Ratios, Warped Verticals & Unlabeled AI Visuals:** Mixing `9:16` and `16:9` in one gallery causes CLS; presenting AI concept renders as real properties creates legal/trust risk. *Prevention:* Locked `aspect-[3/2]` / `aspect-[16/10]` containers, `object-top` on portraits, and strict `concept-prototype` labeling in `brand-asset-manifest.md`.
