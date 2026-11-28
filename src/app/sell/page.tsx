import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/InquiryForm";

export const metadata: Metadata = {
  title: "Sell or Lease With Us",
  description: "Request an evidence-based market appraisal and structured marketing plan in Nairobi.",
};

export default function SellPage() {
  return (
    <div className="bg-[#F4F0E8] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F]">
            Owner &amp; Developer Representation
          </p>
          <h1 className="font-display text-[38px] lg:text-[52px] leading-[1.06] text-[#202A25]">
            Present your property with clarity and discretion.
          </h1>
          <p className="text-[16px] text-[#4A544E] prose-measure">
            Tell us what you have and what you need. We review comparable
            Nairobi transactions, confirm mandate terms in writing, and qualify
            prospective buyers or tenants before scheduling viewings.
          </p>

          <div className="aspect-[16/9] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
            <img
              src="/brand/photography/curated/living_02.jpg"
              alt="Well-staged residential interior prepared for private viewings"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-4 pt-4">
            {[
              {
                step: "01",
                title: "Evidence-Based Valuation",
                text: "Realistic pricing grounded in recent neighbourhood comparables rather than inflated promises.",
              },
              {
                step: "02",
                title: "Architectural Presentation",
                text: "Clean photography, accurate floor areas, and clear specification dossiers.",
              },
              {
                step: "03",
                title: "Pre-Qualified Viewings",
                text: "Every prospective buyer or tenant is vetted to protect your time and privacy.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[rgba(32,42,37,0.12)] p-6 flex gap-5"
              >
                <span className="font-display text-[28px] text-[#7D633F] leading-none">
                  {item.step}
                </span>
                <div>
                  <h2 className="font-display text-[24px] text-[#202A25] mb-1">
                    {item.title}
                  </h2>
                  <p className="text-[14px] text-[#4A544E]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[rgba(32,42,37,0.16)] p-6 lg:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-1">
            Property Appraisal
          </p>
          <h2 className="font-display text-[28px] text-[#202A25] mb-4">
            Request a Market Appraisal
          </h2>
          <InquiryForm mode="appraisal" />
        </div>
      </div>
    </div>
  );
}
