import { Suspense } from "react";
import type { Metadata } from "next";
import { PropertyDiscoveryClient } from "@/components/discovery/PropertyDiscoveryClient";

export const metadata: Metadata = {
  title: "Commercial Properties",
  description: "Commercial office suites and business spaces in Upper Hill and Westlands.",
};

export default function CommercialPage() {
  return (
    <div className="bg-[#F4F0E8] py-12 lg:py-16 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12">
        <header className="mb-10 pb-8 border-b border-[rgba(32,42,37,0.14)]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
            Office &amp; Retail Leasing
          </p>
          <h1 className="font-display text-[38px] lg:text-[50px] leading-[1.08] text-[#202A25] mb-3">
            Commercial Spaces
          </h1>
          <p className="text-[15px] text-[#4A544E] max-w-[60ch]">
            Grade A and semi-fitted suites in Nairobi&apos;s key commercial
            districts with clear usable area, parking, and service-charge terms.
          </p>
        </header>
        <Suspense fallback={<div className="py-12">Loading commercial spaces...</div>}>
          <PropertyDiscoveryClient lockedCategory="Commercial" />
        </Suspense>
      </div>
    </div>
  );
}
