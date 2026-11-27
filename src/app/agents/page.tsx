import Link from "next/link";
import type { Metadata } from "next";
import { AGENTS } from "@/data/agents";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Advisors",
  description: "Meet the Haven & Hill Realty team covering Nairobi residential, commercial, and land.",
};

export default function AgentsPage() {
  return (
    <div className="bg-[#F4F0E8] py-14 lg:py-20 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 space-y-10">
        <header className="pb-8 border-b border-[rgba(32,42,37,0.14)] space-y-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F]">
            Advisory Team · Prototype Profiles
          </p>
          <h1 className="font-display text-[38px] lg:text-[52px] leading-[1.06] text-[#202A25]">
            Accountable Property Consultants
          </h1>
          <p className="text-[15px] text-[#4A544E] max-w-[60ch]">
            Every active listing has an assigned advisor. Sample profiles below
            use monogram placeholders until consented staff portraits are
            supplied.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AGENTS.map((agent) => (
            <article
              key={agent.slug}
              className="bg-white border border-[rgba(32,42,37,0.12)] p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {agent.portraitUrl ? (
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
                    <img
                      src={agent.portraitUrl}
                      alt={`${agent.name} — ${agent.role}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/5] w-full bg-[#202A25] text-[#F4F0E8] flex flex-col items-center justify-center border border-[#B69A72] p-6 text-center">
                    <span className="font-display text-[56px] leading-none">{agent.initials}</span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#B69A72] mt-3">
                      Portrait Pending
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
                    {agent.role}
                  </p>
                  <h2 className="font-display text-[28px] text-[#202A25]">
                    {agent.name}
                  </h2>
                  <p className="text-[13px] font-medium text-[#4A544E] mt-1">
                    {agent.specialty}
                  </p>
                </div>
                <p className="text-[14px] text-[#4A544E]">{agent.bio}</p>
              </div>

              <div className="pt-4 border-t border-[rgba(32,42,37,0.1)] flex items-center justify-between">
                <span className="text-[12px] text-[#66706A]">
                  {agent.coverageAreas.slice(0, 2).join(" · ")}
                </span>
                <Link
                  href={`/agents/${agent.slug}`}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#202A25] hover:text-[#7D633F]"
                >
                  View Profile
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
