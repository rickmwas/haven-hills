# 07 — Performance and Quality

- **Core Web Vitals Targets:** `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.
- **Image Pipeline:** Serve modern formats (AVIF/WebP), explicit `width`/`height` or `aspect-ratio` containers to prevent CLS, `priority` loading only on above-the-fold hero media, and lazy loading below the fold.
- **Fonts:** Self-host or load `Cormorant Garamond` and `DM Sans` via `next/font/google` with `display: swap` and minimal weight subsets.
- **Verification:** Never claim performance or visual quality without measuring/inspecting in a real browser.
