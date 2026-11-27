import { Suspense } from "react";
import type { Metadata } from "next";
import { PropertyDiscoveryClient } from "@/components/discovery/PropertyDiscoveryClient";

export const metadata: Metadata = {
  title: "Buy Properties",
  description: "Curated residential homes, villas, townhouses, and land for sale in Nairobi.",
};

export default function BuyPage() {
  return (
    <div className="bg-[#F4F0E8] py-12 lg:py-16 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12">
        <header className="mb-10 pb-8 border-b border-[rgba(32,42,37,0.14)]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
            Residential &amp; Land Acquisitions
          </p>
          <h1 className="font-display text-[38px] lg:text-[50px] leading-[1.08] text-[#202A25] mb-3">
            Properties For Sale
          </h1>
          <p className="text-[15px] text-[#4A544E] max-w-[60ch]">
            Apartments, family villas, gated townhouses, and serviced plots
            presented with clear asking prices and due-diligence guidance.
          </p>
        </header>
        <Suspense fallback={<div className="py-12">Loading sales portfolio...</div>}>
          <PropertyDiscoveryClient lockedPurpose="sale" />
        </Suspense>
      </div>
    </div>
  );
}
