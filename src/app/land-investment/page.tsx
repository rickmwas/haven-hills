import { Suspense } from "react";
import type { Metadata } from "next";
import { PropertyDiscoveryClient } from "@/components/discovery/PropertyDiscoveryClient";

export const metadata: Metadata = {
  title: "Land & Investment",
  description: "Residential land parcels and investment opportunities with strict due-diligence guidance.",
};

export default function LandInvestmentPage() {
  return (
    <div className="bg-[#F4F0E8] py-12 lg:py-16 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12">
        <header className="mb-10 pb-8 border-b border-[rgba(32,42,37,0.14)]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
            Land &amp; Capital Preservation
          </p>
          <h1 className="font-display text-[38px] lg:text-[50px] leading-[1.08] text-[#202A25] mb-3">
            Land &amp; Investment
          </h1>
          <p className="text-[15px] text-[#4A544E] max-w-[62ch]">
            Every land listing requires parcel reference clarity, survey
            beacon verification, and independent legal due diligence prior to
            commitment.
          </p>
        </header>
        <Suspense fallback={<div className="py-12">Loading land listings...</div>}>
          <PropertyDiscoveryClient lockedCategory="Land" />
        </Suspense>
      </div>
    </div>
  );
}
