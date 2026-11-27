import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F4F0E8] py-16">
      <div className="max-w-[820px] mx-auto px-5 lg:px-12 bg-white border border-[rgba(32,42,37,0.12)] p-8 lg:p-12 space-y-4">
        <p className="text-[12px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
          Governance &amp; Data Protection
        </p>
        <h1 className="font-display text-[38px] text-[#202A25]">Privacy Notice (Draft)</h1>
        <p className="text-[15px] text-[#4A544E]">
          This prototype Privacy Notice outlines how Haven &amp; Hill Realty
          handles inquiry and viewing request data in alignment with Kenyan
          data-protection principles. Legal counsel should review and finalize
          this notice prior to public launch.
        </p>
      </div>
    </div>
  );
}
