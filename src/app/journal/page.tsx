import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/journal";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Nairobi real estate intelligence, title due diligence, enclave comparisons, and commercial advisory monographs.",
};

export default function JournalPage() {
  const [lead, ...rest] = JOURNAL_ARTICLES;

  return (
    <div className="bg-[#F4F0E8] py-14 lg:py-20 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 space-y-14">
        <header className="pb-8 border-b border-[rgba(32,42,37,0.14)] space-y-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7D633F]">
            Haven &amp; Hill Monographs
          </p>
          <h1 className="font-display text-[42px] lg:text-[58px] leading-[1.05] text-[#202A25]">
            The Journal
          </h1>
          <p className="text-[16px] text-[#4A544E] max-w-[58ch]">
            Practical field notes on Kenyan title verification, Nairobi
            enclave dynamics, and commercial leasing—written for informed
            buyers, landlords, and diaspora investors.
          </p>
        </header>

        {/* Lead Asymmetric Monograph */}
        <article className="bg-white border border-[rgba(32,42,37,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-10 items-center">
          <Link
            href={`/journal/${lead.slug}`}
            className="lg:col-span-7 block aspect-[16/10] overflow-hidden bg-[#EAE4D7]"
          >
            <img
              src={lead.coverImage}
              alt={lead.coverAlt}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </Link>
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
              <span>{lead.category}</span>
              <span className="text-[#66706A]">{lead.readTime}</span>
            </div>
            <h2 className="font-display text-[32px] leading-[1.12] text-[#202A25]">
              <Link href={`/journal/${lead.slug}`} className="hover:text-[#7D633F]">
                {lead.title}
              </Link>
            </h2>
            <p className="text-[15px] text-[#4A544E] prose-measure">
              {lead.excerpt}
            </p>
            <Link
              href={`/journal/${lead.slug}`}
              className="min-h-[44px] px-5 bg-[#202A25] text-[#F4F0E8] text-[13px] font-medium rounded-[3px] inline-flex items-center gap-2 hover:bg-[#2D3B34]"
            >
              Read Monograph
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {rest.map((article) => (
            <article
              key={article.slug}
              className="bg-white border border-[rgba(32,42,37,0.12)] flex flex-col justify-between"
            >
              <Link
                href={`/journal/${article.slug}`}
                className="block aspect-[16/10] overflow-hidden bg-[#EAE4D7]"
              >
                <img
                  src={article.coverImage}
                  alt={article.coverAlt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </Link>
              <div className="p-7 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
                    <span>{article.category}</span>
                    <span className="text-[#66706A]">{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-[26px] leading-[1.15] text-[#202A25]">
                    <Link href={`/journal/${article.slug}`} className="hover:text-[#7D633F]">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-[14px] text-[#4A544E]">{article.excerpt}</p>
                </div>
                <Link
                  href={`/journal/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#202A25] hover:text-[#7D633F] pt-3"
                >
                  Read Monograph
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
