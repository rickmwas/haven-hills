import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F4F0E8] py-16">
      <div className="max-w-[820px] mx-auto px-5 lg:px-12 bg-white border border-[rgba(32,42,37,0.12)] p-8 lg:p-12 space-y-4">
        <p className="text-[12px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
          Legal &amp; Disclosures
        </p>
        <h1 className="font-display text-[38px] text-[#202A25]">Terms of Use (Draft)</h1>
        <p className="text-[15px] text-[#4A544E]">
          All sample property listings, prices, measurements, and imagery on
          this prototype are illustrative placeholders. Final terms, agency
          mandates, and fee disclosures must be reviewed by qualified Kenyan
          legal counsel before publication.
        </p>
      </div>
    </div>
  );
}
