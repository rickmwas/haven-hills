# 05 — Motion and Animation

- Motion must clarify spatial relationships, guide attention, or confirm interaction—never decorate for its own sake.
- Use `gsap.matchMedia()` for responsive motion rules and clean up all GSAP contexts / `ScrollTrigger` instances on unmount.
- Always honor `prefers-reduced-motion: reduce` (disable non-essential transforms/scroll-linked motion and reveal content immediately).
- Progressive enhancement: every page, image, and CTA must remain 100% readable and usable if JavaScript animation fails or is disabled.
- Never use scroll-jacking or heavy blocking page transitions.
