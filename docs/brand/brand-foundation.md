# Brand Foundation & Guidelines — Haven & Hill Realty

## 1. Brand Personality
Assured, welcoming, knowledgeable, modern, and composed. Premium without being intimidating; warm without becoming decorative.

## 2. Canonical Color System (`src/styles/tokens.css`)
| Token | Hex | Role & WCAG 2.2 AA Rule |
|---|---|---|
| `--hh-forest` | `#202A25` | Primary ink on light surfaces (13.02:1 on Ivory, 14.80:1 on White) & primary dark background. |
| `--hh-ivory` | `#F4F0E8` | Primary editorial canvas and quiet content surfaces. |
| `--hh-sand` | `#B69A72` | Accent on dark `#202A25` surfaces (5.53:1 AA) and 1px decorative rules. **Never use for text on Ivory/White.** |
| `--hh-sand-dark` | `#7D633F` | Accessible Deep Bronze accent for eyebrow labels and links on Ivory (4.96:1) and White (5.63:1). |
| `--hh-white` | `#FFFFFF` | High-clarity property cards, specification panels, and form surfaces (defined with 1px hairlines, not drop shadows). |

## 3. Typography System
- **Display & Headings (`--hh-font-display`):** `Cormorant Garamond` (weights `400`, `500`, `600`, plus `400 Italic`). **Strict size floor: `>= 22px`** to protect delicate hairline strokes.
- **Body, UI & Pricing (`--hh-font-sans`):** `DM Sans` (weights `400`, `500`, `600`). Enforce `font-variant-numeric: tabular-nums` on all KES/USD prices, floor areas, and specification tables.

## 4. Logo System (`public/brand/logo/`)
- `logo-primary.svg` — Horizontal lockup for light headers.
- `logo-light.svg` — Horizontal lockup for dark `#202A25` headers and footers.
- `logo-stacked.svg` — Centered lockup for editorial covers and print/brochure headers.
- `logo-mark.svg` — Standalone architectural `H` roofline monogram.
- `favicon.svg` — 64×64 Forest Green badge with Sand Gold monogram.
- **Rules:** Maintain clear space equal to the height of the `H` crossbar on all sides. Never stretch, add drop shadows, or recreate the wordmark in plain HTML text.
