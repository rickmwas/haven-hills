import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Haven & Hill",
  description: "Our mission, values, and accountable advisory approach to Nairobi real estate.",
};

const VALUES = [
  {
    title: "Integrity",
    desc: "Accurate listing information, transparent fees, honest availability, and clear communication.",
  },
  {
    title: "Professionalism",
    desc: "Prepared consultants, consistent follow-up, organized documentation, and respectful service.",
  },
  {
    title: "Client Focus",
    desc: "Understand needs before recommending properties; make every next step unambiguous.",
  },
  {
    title: "Care & Craft",
    desc: "Protect client privacy and present properties honestly without exaggeration or misleading imagery.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F4F0E8] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 space-y-14">
        <header className="space-y-6 pb-10 border-b border-[rgba(32,42,37,0.14)]">
          <div className="max-w-[78ch] space-y-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F]">
              About Haven &amp; Hill Realty
            </p>
            <h1 className="font-display text-[40px] lg:text-[56px] leading-[1.06] text-[#202A25]">
              More than property. A place to belong.
            </h1>
            <p className="text-[17px] text-[#4A544E] prose-measure">
              Haven &amp; Hill Realty is a Nairobi-based full-service real estate
              agency concept built to make property search, acquisition, leasing,
              and management more informed, personal, and dependable.
            </p>
          </div>
          <div className="aspect-[16/7] w-full overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
            <img
              src="/brand/photography/curated/villa_05.jpg"
              alt="Contemporary residential architecture and landscaped grounds"
              className="h-full w-full object-cover"
            />
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="bg-white border border-[rgba(32,42,37,0.12)] p-8 space-y-2"
            >
              <h2 className="font-display text-[28px] text-[#202A25]">{v.title}</h2>
              <p className="text-[15px] text-[#4A544E]">{v.desc}</p>
            </div>
          ))}
        </section>

        <section className="bg-[#202A25] text-[#F4F0E8] p-8 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-[32px]">Speak with our advisory team</h2>
            <p className="text-[15px] text-[#C2BCB0] max-w-[52ch]">
              Connect with a named consultant covering your preferred Nairobi
              neighbourhood.
            </p>
          </div>
          <Link
            href="/agents"
            className="min-h-[48px] px-6 bg-[#B69A72] text-[#151C18] text-[14px] font-semibold rounded-[3px] inline-flex items-center justify-center shrink-0"
          >
            Meet Our Advisors
          </Link>
        </section>
      </div>
    </div>
  );
}
