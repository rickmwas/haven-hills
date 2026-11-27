# Design System Specification — Haven & Hill Realty

**Canonical Token File:** `src/styles/tokens.css`

## 1. Grid & Composition
- **Container:** `max-width: 1360px` (`--hh-container-max`), `48px` desktop gutters, `20px` mobile gutters.
- **Grid:** 12-column CSS grid on desktop (`>= 1024px`), 8-column on tablet (`768px–1023px`), 4-column on mobile (`< 768px`).
- **Surface Rhythm:** Alternate `--hh-ivory` (`#F4F0E8`), `--hh-white` (`#FFFFFF`), and `--hh-forest` (`#202A25`) across adjacent bands. Define cards with `1px solid var(--hh-border-subtle)` hairlines—never heavy drop shadows.
- **Corner Radii:** Sharp architectural restraint (`0px` on full-bleed photos, `2px–4px` on buttons and form inputs). Zero `rounded-full` pill buttons.

## 2. Typography Rules
- **`Cormorant Garamond` (`--hh-font-display`):** Weights `400`, `500`, `600` + `400 Italic`. **Minimum size: `22px`**. Used for `h1` (`40px–64px`), `h2` (`32px–44px`), `h3` (`22px–28px`), and property titles.
- **`DM Sans` (`--hh-font-sans`):** Weights `400`, `500`, `600`. Used for body (`16px` min on mobile, `max-width: 65ch`, `line-height: 1.6`), uppercase eyebrow labels (`12px`, `letter-spacing: 0.1em`), buttons, and tabular pricing (`font-variant-numeric: tabular-nums`).

## 3. Button & Action System
- **Primary:** Solid `#202A25` background, `#F4F0E8` text (or `#B69A72` fill with `#151C18` text on dark bands), `4px` radius, `min-height: 44px`.
- **Secondary:** `1px solid var(--hh-border-strong)`, transparent fill, `#202A25` text.
- **Text Action:** Inline arrow/underline transition (`--hh-ease-editorial`), never vague labels like *"Learn More"*.
- **States:** Every button implements `default`, `hover`, `active`, `focus-visible` (`2px` `#7D633F` / `#B69A72` outline), `disabled`, and `loading`.

## 4. Property Presentation Variants (Anti-Repetition)
1. **Editorial Feature (`7fr 5fr`):** Large `16:10` architectural frame + narrative excerpt + price + single CTA.
2. **Search Result Card (`aspect-[3/2]`):** Clean photo (max 1 status label), title, suburb, `tabular-nums` KES price + period, 3 core specs (Beds, Baths, Area), and 2 utility tags (*Borehole*, *Ready Title*).
3. **PDP Split Dossier:** Multi-image gallery (`inert` off-screen slides, thumbnails, floor plan tab) paired with a sticky right-hand specification & viewing-request rail.

## 5. Responsive Breakpoints & Motion
- **Breakpoints Tested:** `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`.
- **Mobile Transformation:** Persistent desktop filter sidebar becomes a sticky *"Filter & Sort"* trigger opening a full-height sheet with a live *"Show X Properties"* CTA; sticky PDP dossier becomes a fixed bottom action bar (*"Book Viewing"* + *"WhatsApp"*) respecting safe-area insets.
- **GSAP Motion:** `useGSAP` + `gsap.matchMedia()`. Under `prefers-reduced-motion: reduce`, disable scroll-linked transforms/pinning and render content immediately.
