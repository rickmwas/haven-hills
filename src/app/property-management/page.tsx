import type { Metadata } from "next";
import { Check, ShieldCheck } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";

export const metadata: Metadata = {
  title: "Property Management",
  description: "Structured landlord representation, tenant vetting, and transparent monthly reporting in Nairobi.",
};

export default function PropertyManagementPage() {
  return (
    <div className="bg-[#F4F0E8] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-8">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
              Landlord Services
            </p>
            <h1 className="font-display text-[38px] lg:text-[52px] leading-[1.06] text-[#202A25] mb-4">
              Disciplined Property Management
            </h1>
            <p className="text-[16px] text-[#4A544E] prose-measure">
              Designed for Nairobi landlords and diaspora owners who want
              vetted tenants, reliable rent administration, documented
              maintenance approvals, and clear monthly statements.
            </p>
          </div>

          <div className="aspect-[16/9] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
            <img
              src="/brand/photography/curated/villa_06.jpg"
              alt="Well-maintained residential compound under structured management"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Tenant Screening",
                desc: "Structured employment, reference, and credit-history verification prior to lease execution.",
              },
              {
                title: "Transparent Fee Terms",
                desc: "Management fees and repair approval thresholds agreed in writing upfront—no hidden markups.",
              },
              {
                title: "Preventive Maintenance",
                desc: "Scheduled inspections and vetted contractor quotes before work proceeds.",
              },
              {
                title: "Owner Reporting",
                desc: "Monthly rent collection, arrears tracking, and expense statements delivered on schedule.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white border border-[rgba(32,42,37,0.12)] p-6 space-y-2"
              >
                <h2 className="font-display text-[24px] text-[#202A25]">
                  {card.title}
                </h2>
                <p className="text-[14px] text-[#4A544E]">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#202A25] text-[#F4F0E8] p-8 space-y-3">
            <div className="flex items-center gap-2 text-[#B69A72]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em]">
                Onboarding Workflow
              </span>
            </div>
            <ul className="space-y-2 text-[14px] text-[#E4DEC9]">
              {[
                "1. Property walkthrough & rental benchmark review",
                "2. Written management mandate & fee schedule agreement",
                "3. Professional listing photography & tenant vetting",
                "4. Lease execution, move-in inventory & monthly reporting",
              ].map((step) => (
                <li key={step} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#B69A72] shrink-0" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[rgba(32,42,37,0.16)] p-6 lg:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-1">
            Landlord Consultation
          </p>
          <h2 className="font-display text-[28px] text-[#202A25] mb-4">
            Request a Management Proposal
          </h2>
          <InquiryForm mode="management" />
        </div>
      </div>
    </div>
  );
}
