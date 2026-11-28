import { Suspense } from "react";
import type { Metadata } from "next";
import { PropertyDiscoveryClient } from "@/components/discovery/PropertyDiscoveryClient";
import { NairobiSpatialMap } from "@/components/map/NairobiSpatialMap";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Explore curated residential sales, rentals, commercial offices, and land across Nairobi.",
};

export default function PropertiesPage() {
  return (
    <div className="bg-[#F4F0E8] py-12 lg:py-16 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12">
        <header className="mb-10 pb-8 border-b border-[rgba(32,42,37,0.14)]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
            Portfolio Directory · Concept Catalogue
          </p>
          <h1 className="font-display text-[38px] lg:text-[50px] leading-[1.08] text-[#202A25] mb-3">
            Curated Nairobi Properties
          </h1>
          <p className="text-[15px] text-[#4A544E] max-w-[60ch]">
            Filter by intent, Nairobi enclave, property type, and bedrooms. All
            eight listings below are prototype sample records prepared for
            client review.
          </p>
        </header>

        <div className="mb-12">
          <NairobiSpatialMap />
        </div>

        <Suspense fallback={<div className="py-12 text-[#4A544E]">Loading portfolio...</div>}>
          <PropertyDiscoveryClient />
        </Suspense>
      </div>
    </div>
  );
}
