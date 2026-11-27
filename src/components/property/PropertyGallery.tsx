"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export function PropertyGallery({
  images,
  title,
}: {
  images: GalleryImage[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, images.length]);

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label={`${title} Photography Gallery`}
        className="space-y-3"
      >
        <div className="relative aspect-[16/10] bg-[#EAE4D7] overflow-hidden border border-[rgba(32,42,37,0.12)]">
          {images.map((img, idx) => {
            const isActive = idx === activeIndex;
            return (
              <figure
                key={img.src + idx}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${idx + 1} of ${images.length}`}
                aria-hidden={!isActive}
                inert={!isActive ? true : undefined}
                className={`absolute inset-0 transition-opacity duration-300 ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover cursor-zoom-in"
                  onClick={() => setLightboxOpen(true)}
                />
                <figcaption className="absolute bottom-3 left-3 bg-[#151C18]/85 text-[#F4F0E8] px-3 py-1 text-[12px]">
                  {img.caption}
                </figcaption>
              </figure>
            );
          })}

          <div className="absolute top-3 right-3 z-20">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open full-screen architectural tour"
              className="min-h-[44px] px-3 bg-white/95 text-[#202A25] text-[12px] font-medium inline-flex items-center gap-1.5 border border-[rgba(32,42,37,0.2)] hover:bg-white"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              Full Tour ({images.length})
            </button>
          </div>

          {images.length > 1 && (
            <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="min-h-[44px] min-w-[44px] bg-white/95 text-[#202A25] inline-flex items-center justify-center border border-[rgba(32,42,37,0.2)] hover:bg-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="min-h-[44px] min-w-[44px] bg-white/95 text-[#202A25] inline-flex items-center justify-center border border-[rgba(32,42,37,0.2)] hover:bg-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-1">
            {images.map((img, idx) => (
              <button
                key={img.src + "-thumb-" + idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View slide ${idx + 1}: ${img.caption}`}
                className={`shrink-0 w-28 aspect-[3/2] overflow-hidden border-2 transition-colors ${
                  idx === activeIndex
                    ? "border-[#202A25]"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </section>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} Full-Screen Gallery`}
          className="fixed inset-0 z-50 bg-[#151C18]/96 text-[#F4F0E8] flex flex-col justify-between p-4 lg:p-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#B69A72]">
                Architectural Tour · {activeIndex + 1} / {images.length}
              </p>
              <h2 className="font-display text-[24px]">{title}</h2>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen tour"
              className="min-h-[44px] min-w-[44px] border border-[rgba(244,240,232,0.28)] inline-flex items-center justify-center hover:border-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            <img
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              className="max-h-[75vh] max-w-full object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous slide"
                  className="absolute left-2 lg:left-6 min-h-[48px] min-w-[48px] bg-[#202A25]/90 border border-[rgba(244,240,232,0.25)] inline-flex items-center justify-center hover:bg-[#202A25]"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next slide"
                  className="absolute right-2 lg:right-6 min-h-[48px] min-w-[48px] bg-[#202A25]/90 border border-[rgba(244,240,232,0.25)] inline-flex items-center justify-center hover:bg-[#202A25]"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <p className="text-center text-[14px] text-[#E4DEC9]">
            {images[activeIndex].caption}
          </p>
        </div>
      )}
    </>
  );
}
