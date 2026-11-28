import type { Metadata } from "next";
import { Lock, ShieldCheck } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";

export const metadata: Metadata = {
  title: "Private Office",
  description:
    "Discreet off-market residential estates, diplomatic mandates, and bespoke diaspora acquisition advisory in Nairobi.",
};

const OFF_MARKET_DOSSIERS = [
  {
    code: "PO-KAREN-01",
    enclave: "Karen (Approximate Location Protected)",
    typology: "1.2-Acre Contemporary Compound · 6 Bedrooms",
    valuation: "Price Upon Private Application",
    notes:
      "Gated indigenous-canopy estate with solar autonomy, borehole, and guest pavilion. Full dossier released upon NDA & brief confirmation.",
  },
  {
    code: "PO-MUTHAIGA-02",
    enclave: "Muthaiga / Runda Corridor",
    typology: "Diplomatic Residence · 0.8-Acre Grounds",
    valuation: "Price Upon Private Application",
    notes:
      "Multi-layered perimeter security, formal entertaining wings, and staff compound. Private viewings by prior appointment only.",
  },
];

export default function PrivateOfficePage() {
  return (
    <div className="bg-[#202A25] text-[#F4F0E8] min-h-screen py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 space-y-14">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[rgba(244,240,232,0.16)]">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B69A72]">
              Discreet Representation · Off-Market Desk
            </p>
            <h1 className="font-display text-[42px] lg:text-[60px] leading-[1.04]">
              Haven &amp; Hill <em className="italic font-normal">Private Office</em>
            </h1>
            <p className="text-[17px] text-[#C2BCB0] prose-measure leading-relaxed">
              For ultra-prime Nairobi estates, diplomatic relocations, and
              confidential acquisitions where owners require strict privacy
              outside public portals.
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[16/10] overflow-hidden border border-[rgba(244,240,232,0.18)]">
            <img
              src="/brand/photography/curated/villa_01.jpg"
              alt="Private architectural residence"
              className="h-full w-full object-cover opacity-85"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-[#B69A72] text-[12px] uppercase tracking-[0.12em] font-semibold">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Indicative Private Mandates (Concept Obscura)</span>
            </div>

            {OFF_MARKET_DOSSIERS.map((d) => (
              <div
                key={d.code}
                className="border border-[rgba(244,240,232,0.2)] bg-[#151C18] p-7 space-y-3"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#B69A72]">
                  <span>{d.code}</span>
                  <span>Confidential</span>
                </div>
                <h2 className="font-display text-[28px] text-[#F4F0E8]">
                  {d.enclave}
                </h2>
                <p className="text-[14px] text-[#E4DEC9]">{d.typology}</p>
                <p className="text-[15px] font-medium text-[#B69A72]">
                  {d.valuation}
                </p>
                <p className="text-[14px] text-[#C2BCB0] pt-2 border-t border-[rgba(244,240,232,0.12)]">
                  {d.notes}
                </p>
              </div>
            ))}

            <div className="flex items-start gap-3 text-[13px] text-[#C2BCB0] pt-2">
              <ShieldCheck className="w-5 h-5 text-[#B69A72] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Exact parcel coordinates, architectural floor plans, and
                valuation dossiers are shared only after brief qualification
                with Managing Director David Mwangi or Senior Consultant Sarah
                Wanjiku.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-[#202A25] p-6 lg:p-8 border border-[rgba(244,240,232,0.2)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-1">
              Private Access Request
            </p>
            <h2 className="font-display text-[28px] text-[#202A25] mb-4">
              Request Private Dossier
            </h2>
            <InquiryForm mode="general" agentName="David Mwangi" />
          </div>
        </div>
      </div>
    </div>
  );
}
