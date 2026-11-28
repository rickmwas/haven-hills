import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES, getArticleBySlug } from "@/data/journal";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="bg-[#F4F0E8] py-14 lg:py-20 min-h-screen">
      <div className="max-w-[960px] mx-auto px-5 lg:px-12 space-y-10">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-[13px] text-[#4A544E] hover:text-[#202A25]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          All Monographs
        </Link>

        <header className="space-y-4">
          <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#66706A]">{article.readTime}</span>
          </div>
          <h1 className="font-display text-[38px] lg:text-[54px] leading-[1.06] text-[#202A25]">
            {article.title}
          </h1>
          <p className="text-[18px] text-[#4A544E] prose-measure">
            {article.subtitle}
          </p>
          <p className="text-[13px] text-[#66706A] pt-1">
            By <strong className="text-[#202A25]">{article.authorName}</strong> ·{" "}
            {article.authorRole}
          </p>
        </header>

        <div className="aspect-[16/9] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.14)]">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="bg-white border border-[rgba(32,42,37,0.12)] p-7 lg:p-12 space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display text-[28px] text-[#202A25]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-[16px] text-[#4A544E] prose-measure leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}

          <div className="pt-6 border-t border-[rgba(32,42,37,0.12)] flex flex-wrap items-center justify-between gap-4">
            <span className="text-[14px] text-[#4A544E]">
              Explore properties discussed in this brief:
            </span>
            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#202A25] hover:text-[#7D633F]"
            >
              Browse Portfolio
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
