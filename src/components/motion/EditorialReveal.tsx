"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "fade-up" | "curtain" | "stagger";
}

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  variant = "fade-up",
}: EditorialRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, reduce } = context.conditions ?? {};
          if (reduce) {
            gsap.set(el, { opacity: 1, y: 0, clipPath: "none" });
            return;
          }

          if (variant === "curtain" && desktop) {
            gsap.fromTo(
              el,
              { clipPath: "inset(0 0 12% 0)", opacity: 0.75, scale: 1.02 },
              {
                clipPath: "inset(0 0 0% 0)",
                opacity: 1,
                scale: 1,
                duration: 0.85,
                delay,
                ease: "power3.out",
                clearProps: "clipPath,transform,opacity",
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  once: true,
                },
              }
            );
            return;
          }

          gsap.from(el, {
            y: 18,
            opacity: 0,
            duration: 0.65,
            delay,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function ParallaxBackdrop({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const img = imgRef.current;
      if (!wrap || !img) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            img,
            { yPercent: -4, scale: 1.08 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      );
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        fetchPriority="high"
        className="h-full w-full object-cover object-left opacity-65 will-change-transform"
      />
    </div>
  );
}
