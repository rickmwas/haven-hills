---
name: asset-production-and-integration
description: Manages brand/property imagery, aspect ratios, optimization, manifest tracking, and prototype-to-production asset replacement.
---

# Asset Production and Integration

## When to Activate
Activate when adding, cropping, optimizing, or replacing images, SVGs, or social sharing graphics.

## Required Context Documents
- `docs/brand/brand-asset-manifest.md`
- `docs/brand/photography-guidelines.md`

## Procedure
1. Never overwrite or delete original supplied client assets.
2. Register every asset in `docs/brand/brand-asset-manifest.md` with source, dimensions, aspect ratio, license/status (`concept-prototype` vs `verified-production`), and intended usage.
3. Use `next/image` with explicit `aspect-ratio` containers, `sizes`, and `object-cover` focal points (`object-position`) so architectural proportions are never distorted.
4. Flag any third-party brand artifacts or unconsented portraits (e.g., background signage in prototype photos) for replacement prior to public launch.

## Failure Conditions
- Presenting AI-generated concept imagery as verified physical property evidence in production.
- Unregistered or unoptimized multi-megabyte PNGs loaded above the fold without `sizes`.

## Verification Checklist
- [ ] Asset logged in `brand-asset-manifest.md`.
- [ ] Aspect ratio matches container without distortion.
