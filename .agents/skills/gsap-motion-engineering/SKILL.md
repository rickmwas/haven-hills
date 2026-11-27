---
name: gsap-motion-engineering
description: Governs GSAP and ScrollTrigger implementation in Next.js App Router with gsap.matchMedia(), proper cleanup, and prefers-reduced-motion support.
---

# GSAP Motion Engineering

## When to Activate
Activate whenever adding or modifying scroll animations, gallery transitions, or GSAP timelines.

## Required Context Documents
- `docs/design/animation-and-interaction-specification.md`
- `.agents/rules/05-motion-and-animation.md`

## Procedure
1. Wrap GSAP logic in `"use client"` components using `useGSAP(() => { ... }, { scope: containerRef })` from `@gsap/react`.
2. Use `gsap.matchMedia()` to separate `(prefers-reduced-motion: no-preference)` from `(prefers-reduced-motion: reduce)` and desktop vs mobile breakpoints.
3. Under `prefers-reduced-motion: reduce`, disable pinning, scrubbing, and large translations; reveal elements immediately.
4. Never hide above-the-fold LCP hero content behind JS-dependent `opacity: 0` or `visibility: hidden`.
5. Call `ScrollTrigger.refresh()` after fonts settle or dynamic filter lists resize.

## Failure Conditions
- Uncleaned `ScrollTrigger` instances leaking across Next.js route changes.
- Scroll-jacking or heavy blocking page transitions.

## Verification Checklist
- [ ] `useGSAP` cleanup verified across route navigation.
- [ ] Site remains 100% readable with JS disabled or `prefers-reduced-motion: reduce`.
