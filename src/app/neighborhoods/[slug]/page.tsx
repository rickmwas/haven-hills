import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NEIGHBORHOODS } from "@/data/neighborhoods";
import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { Check } from "lucide-react";

export function generateStaticParams() {
  return NEIGHBORHOODS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const n = NEIGHBORHOODS.find((x) => x.slug === slug);
  if (!n) return { title: "Neighborhood Not Found" };
  return {
    title: `${n.name} Real Estate Guide`,
    description: n.overview,
  };
}

export default async function NeighborhoodPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const neighborhood = NEIGHBORHOODS.find((n) => n.slug === slug);
  if (!neighborhood) notFound();

  const matching = PROPERTIES.filter((p) =>
    neighborhood.name.toLowerCase().includes(p.area.toLowerCase()) ||
    p.area.toLowerCase().includes(neighborhood.name.toLowerCase())
  );

  return (
    <div className="bg-[#F4F0E8] py-14 lg:py-20 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 space-y-12">
        <div className="flex flex-wrap gap-2 pb-6 border-b border-[rgba(32,42,37,0.14)]">
          {NEIGHBORHOODS.map((n) => (
            <Link
              key={n.slug}
              href={`/neighborhoods/${n.slug}`}
              className={`min-h-[40px] px-4 text-[13px] font-medium inline-flex items-center border ${
                n.slug === neighborhood.slug
                  ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                  : "bg-white text-[#202A25] border-[rgba(32,42,37,0.2)] hover:border-[#202A25]"
              }`}
            >
              {n.name}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F]">
              {neighborhood.county} · Enclave Guide
            </p>
            <h1 className="font-display text-[40px] lg:text-[54px] leading-[1.06] text-[#202A25]">
              {neighborhood.name}
            </h1>
            <p className="font-display text-[22px] text-[#4A544E]">
              {neighborhood.character}
            </p>
            <p className="text-[16px] text-[#4A544E] prose-measure pt-2">
              {neighborhood.overview}
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[rgba(32,42,37,0.14)] p-6 space-y-4">
            <h2 className="font-display text-[24px] text-[#202A25]">
              Area Considerations
            </h2>
            <ul className="space-y-2.5 text-[14px] text-[#202A25]">
              {neighborhood.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#7D633F] shrink-0 mt-1" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[rgba(32,42,37,0.1)]">
              <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A] mb-2">
                Typical Property Stock
              </span>
              <div className="flex flex-wrap gap-2">
                {neighborhood.typicalStock.map((s) => (
                  <span
                    key={s}
                    className="text-[12px] px-2.5 py-1 bg-[#F4F0E8] text-[#202A25]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="pt-8 border-t border-[rgba(32,42,37,0.14)]">
          <h2 className="font-display text-[32px] text-[#202A25] mb-6">
            Listings in {neighborhood.name}
          </h2>
          {matching.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {matching.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          ) : (
            <p className="text-[15px] text-[#4A544E]">
              Explore our full{" "}
              <Link href="/properties" className="underline text-[#202A25]">
                Nairobi portfolio
              </Link>{" "}
              or contact an advisor for upcoming opportunities.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
