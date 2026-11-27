import { Suspense } from "react";
import type { Metadata } from "next";
import { PropertyDiscoveryClient } from "@/components/discovery/PropertyDiscoveryClient";

export const metadata: Metadata = {
  title: "Rent Properties",
  description: "Furnished and unfurnished residential rentals across Kilimani, Kileleshwa, and Nairobi.",
};

export default function RentPage() {
  return (
    <div className="bg-[#F4F0E8] py-12 lg:py-16 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12">
        <header className="mb-10 pb-8 border-b border-[rgba(32,42,37,0.14)]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
            Residential Lettings
          </p>
          <h1 className="font-display text-[38px] lg:text-[50px] leading-[1.08] text-[#202A25] mb-3">
            Properties For Rent
          </h1>
          <p className="text-[15px] text-[#4A544E] max-w-[60ch]">
            Well-maintained residences with transparent monthly rent, service
            charge, and deposit terms confirmed prior to viewing.
          </p>
        </header>
        <Suspense fallback={<div className="py-12">Loading rentals...</div>}>
          <PropertyDiscoveryClient lockedPurpose="rent" />
        </Suspense>
      </div>
    </div>
  );
}
