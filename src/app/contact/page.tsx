import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation or contact Haven & Hill Realty in Westlands, Nairobi.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F4F0E8] py-14 lg:py-20 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F]">
            Nairobi Advisory Office (Concept)
          </p>
          <h1 className="font-display text-[40px] lg:text-[52px] leading-[1.06] text-[#202A25]">
            Begin a conversation.
          </h1>
          <p className="text-[16px] text-[#4A544E] prose-measure">
            Whether you are shortlisting a Nairobi home, planning a diaspora
            acquisition, or placing a commercial suite on the market, our team
            responds within one business day.
          </p>

          <div className="aspect-[16/9] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
            <img
              src="/brand/photography/curated/living_08.jpg"
              alt="Haven & Hill Realty consultation lounge atmosphere"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="bg-white border border-[rgba(32,42,37,0.12)] p-7 space-y-4 text-[15px]">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#7D633F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="block text-[#202A25]">Office Address (Placeholder)</strong>
                <span className="text-[#4A544E]">
                  The Oval, Ring Road Parklands, Westlands, Nairobi, Kenya
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#7D633F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="block text-[#202A25]">Phone &amp; WhatsApp</strong>
                <span className="text-[#4A544E] tabular-nums-strict">+254 700 123 456</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#7D633F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="block text-[#202A25]">Email</strong>
                <span className="text-[#4A544E]">hello@havenandhill.co.ke</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[rgba(32,42,37,0.16)] p-6 lg:p-10">
          <h2 className="font-display text-[30px] text-[#202A25] mb-4">
            Send an Inquiry
          </h2>
          <InquiryForm mode="general" />
        </div>
      </div>
    </div>
  );
}
