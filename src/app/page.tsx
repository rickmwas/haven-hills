import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { PROPERTIES } from "@/data/properties";
import { NEIGHBORHOODS } from "@/data/neighborhoods";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { EditorialReveal, ParallaxBackdrop } from "@/components/motion/EditorialReveal";
import { HomeQuickSearch } from "@/components/discovery/HomeQuickSearch";
import { MonographIndex } from "@/components/editorial/MonographIndex";
import { NairobiSpatialMap } from "@/components/map/NairobiSpatialMap";

export default function HomePage() {
  const leadProperty = PROPERTIES.find((p) => p.reference === "HH-002")!;
  const secondaryPair = PROPERTIES.filter(
    (p) => p.reference === "HH-001" || p.reference === "HH-006"
  );
  const collectionRow = PROPERTIES.filter(
    (p) => p.reference === "HH-003" || p.reference === "HH-004"
  );

  return (
    <>
      {/* 1. Architectural Hero (Immediate LCP — subtle desktop-only GSAP parallax) */}
      <section className="relative bg-[#202A25] text-[#F4F0E8] overflow-hidden">
        <div className="absolute inset-0">
          <ParallaxBackdrop
            src="/brand/photography/properties/cover_hero.png"
            alt="Contemporary residential architecture at twilight"
            className="h-full w-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#151C18]/92 via-[#151C18]/68 to-[#151C18]/25"
          />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-5 lg:px-12 pt-36 pb-20 lg:pt-44 lg:pb-28">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#B69A72] mb-4">
            Nairobi Metropolitan · Residential, Commercial &amp; Land
          </p>
          <h1 className="font-display text-[44px] sm:text-[56px] lg:text-[68px] leading-[1.04] max-w-[14ch] mb-5">
            Find your place <em className="italic font-normal">in the world.</em>
          </h1>
          <p className="text-[17px] text-[#E4DEC9] max-w-[52ch] mb-10 leading-relaxed">
            Exceptional homes, commercial suites, and vetted land across
            Nairobi—presented with clarity and guided by an accountable human
            advisor from first inquiry to handover.
          </p>

          <HomeQuickSearch />
        </div>
      </section>

      {/* 2. Asymmetric 7/5 Editorial Spotlight (#F4F0E8 Warm Ivory) */}
      <section className="bg-[#F4F0E8] py-16 lg:py-24 border-b border-[rgba(32,42,37,0.12)]">
        <div className="max-w-[1360px] mx-auto px-5 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
                Curated Collection · Concept Portfolio
              </p>
              <h2 className="font-display text-[34px] lg:text-[44px] leading-[1.1] text-[#202A25]">
                Selected Nairobi Residences
              </h2>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#202A25] border-b border-[#202A25] pb-1 hover:text-[#7D633F] hover:border-[#7D633F] transition-colors self-start md:self-auto"
            >
              Explore all 8 listings
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <EditorialReveal variant="curtain">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-[rgba(32,42,37,0.12)] p-6 lg:p-10 mb-10">
              <Link
                href={`/properties/${leadProperty.slug}`}
                className="lg:col-span-7 block aspect-[16/10] overflow-hidden bg-[#EAE4D7]"
              >
                <img
                  src={leadProperty.image}
                  alt={leadProperty.title}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </Link>
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between text-[12px] uppercase tracking-[0.1em] text-[#7D633F] font-medium">
                  <span>Flagship Villa · {leadProperty.area}</span>
                  <span className="tabular-nums-strict text-[#66706A]">
                    {leadProperty.reference}
                  </span>
                </div>
                <h3 className="font-display text-[32px] leading-[1.12] text-[#202A25]">
                  {leadProperty.title}
                </h3>
                <p className="tabular-nums-strict text-[20px] font-semibold text-[#202A25]">
                  KES {leadProperty.priceKes.toLocaleString("en-US")}
                </p>
                <p className="text-[15px] text-[#4A544E] prose-measure">
                  {leadProperty.architecturalSummary}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-[#4A544E] pt-2 border-t border-[rgba(32,42,37,0.1)] tabular-nums-strict">
                  <span>{leadProperty.bedrooms} Bedrooms</span>
                  <span>{leadProperty.bathrooms} Bathrooms</span>
                  <span>{leadProperty.floorAreaSqm} m²</span>
                  <span>{leadProperty.plotSize}</span>
                </div>
                <div className="pt-2">
                  <Link
                    href={`/properties/${leadProperty.slug}`}
                    className="min-h-[44px] px-6 bg-[#202A25] text-[#F4F0E8] text-[14px] font-medium rounded-[3px] inline-flex items-center gap-2 hover:bg-[#2D3B34] transition-colors"
                  >
                    Inspect Residence Dossier
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...secondaryPair, ...collectionRow].map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 2B. Architectural Photo Essay — Light, Materiality & Space */}
      <section className="bg-white py-16 lg:py-20 border-b border-[rgba(32,42,37,0.12)]">
        <div className="max-w-[1360px] mx-auto px-5 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
                Architectural Monograph
              </p>
              <h2 className="font-display text-[32px] lg:text-[40px] leading-[1.1] text-[#202A25]">
                Proportion, daylight, and enduring materials.
              </h2>
            </div>
            <p className="text-[14px] text-[#4A544E] max-w-[42ch]">
              We curate homes and workspaces defined by honest spatial flow,
              natural light, and long-term liveability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <EditorialReveal variant="curtain" className="md:col-span-6">
              <div className="aspect-[16/10] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
                <img
                  src="/brand/photography/curated/living_07.jpg"
                  alt="Natural light and open-plan architectural living room"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <p className="text-[12px] uppercase tracking-[0.1em] text-[#66706A] mt-2.5">
                01 / Generous Reception &amp; Daylight Orientation
              </p>
            </EditorialReveal>

            <EditorialReveal variant="curtain" delay={0.08} className="md:col-span-3">
              <div className="aspect-[4/5] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
                <img
                  src="/brand/photography/curated/kitchen_02.jpg"
                  alt="Warm architectural dining and entertaining interior"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <p className="text-[12px] uppercase tracking-[0.1em] text-[#66706A] mt-2.5">
                02 / Gathering &amp; Dining Craft
              </p>
            </EditorialReveal>

            <EditorialReveal variant="curtain" delay={0.14} className="md:col-span-3">
              <div className="aspect-[4/5] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
                <img
                  src="/brand/photography/curated/villa_03.jpg"
                  alt="Private garden villa and pool terrace"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <p className="text-[12px] uppercase tracking-[0.1em] text-[#66706A] mt-2.5">
                03 / Private Outdoor Sanctuary
              </p>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 2C. Monograph Hover-Reveal Portfolio Index */}
      <MonographIndex />

      {/* 3. Nairobi Enclaves & Advisory Discipline (#FFFFFF Pure White) */}
      <section className="bg-white py-16 lg:py-24 border-b border-[rgba(32,42,37,0.12)]">
        <div className="max-w-[1360px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F]">
              Advisory Standard
            </p>
            <h2 className="font-display text-[34px] lg:text-[42px] leading-[1.1] text-[#202A25]">
              A considered alternative to unmoderated portals.
            </h2>
            <p className="text-[15px] text-[#4A544E] prose-measure">
              Every listing in our catalogue carries an accountable consultant,
              clear pricing and service-charge disclosure, and documented
              mandate verification before a viewing is scheduled.
            </p>
            <ul className="space-y-3 pt-2 text-[14px] text-[#202A25]">
              {[
                "Confirmed availability before every viewing appointment",
                "Transparent KES / USD clarity and upfront lease terms",
                "Dedicated Diaspora Desk for live WhatsApp walkthroughs",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#7D633F] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/about"
                className="min-h-[44px] px-5 border border-[rgba(32,42,37,0.28)] text-[#202A25] text-[14px] font-medium rounded-[3px] inline-flex items-center gap-2 hover:border-[#202A25] transition-colors"
              >
                How Haven &amp; Hill Operates
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {NEIGHBORHOODS.map((n) => (
              <Link
                key={n.slug}
                href={`/neighborhoods/${n.slug}`}
                className="group bg-[#F4F0E8] border border-[rgba(32,42,37,0.12)] hover:border-[#202A25] transition-colors flex flex-col justify-between overflow-hidden"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#EAE4D7]">
                  <img
                    src={n.coverImage}
                    alt={`${n.name} architectural context`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold mb-1">
                      {n.county}
                    </p>
                    <h3 className="font-display text-[24px] text-[#202A25] mb-1 group-hover:text-[#7D633F] transition-colors">
                      {n.name}
                    </h3>
                    <p className="text-[13px] text-[#4A544E]">{n.character}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#202A25] mt-3">
                    Explore enclave
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Nairobi Spatial Map & Journal Monographs */}
      <section className="bg-[#F4F0E8] py-16 lg:py-24 border-b border-[rgba(32,42,37,0.12)]">
        <div className="max-w-[1360px] mx-auto px-5 lg:px-12 space-y-16">
          <NairobiSpatialMap />

          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-2">
                  Market Intelligence
                </p>
                <h2 className="font-display text-[34px] lg:text-[42px] leading-[1.1] text-[#202A25]">
                  From The Journal
                </h2>
              </div>
              <Link
                href="/journal"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#202A25] border-b border-[#202A25] pb-1 hover:text-[#7D633F] hover:border-[#7D633F] self-start md:self-auto"
              >
                All monographs
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {JOURNAL_ARTICLES.map((article) => (
                <Link
                  key={article.slug}
                  href={`/journal/${article.slug}`}
                  className="group bg-white border border-[rgba(32,42,37,0.12)] flex flex-col justify-between hover:border-[#202A25] transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#EAE4D7]">
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
                      {article.category} · {article.readTime}
                    </span>
                    <h3 className="font-display text-[23px] leading-snug text-[#202A25] group-hover:text-[#7D633F] transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark Forest Chapter — Owners, Landlords & Commercial (#202A25) */}
      <section className="bg-[#202A25] text-[#F4F0E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B69A72]">
              For Landlords, Sellers &amp; Developers
            </p>
            <h2 className="font-display text-[34px] lg:text-[44px] leading-[1.1]">
              Have a property to sell, lease, or place under management?
            </h2>
            <p className="text-[16px] text-[#C2BCB0] prose-measure">
              We partner with homeowners, commercial landlords, and developers
              seeking disciplined marketing, vetted tenants, and transparent
              monthly reporting.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/property-management"
                className="min-h-[48px] px-6 bg-[#B69A72] text-[#151C18] text-[14px] font-semibold rounded-[3px] inline-flex items-center justify-center hover:bg-[#D5C2A5] transition-colors"
              >
                Property Management
              </Link>
              <Link
                href="/sell"
                className="min-h-[48px] px-6 border border-[rgba(244,240,232,0.3)] text-[#F4F0E8] text-[14px] font-medium rounded-[3px] inline-flex items-center justify-center hover:border-[#F4F0E8] transition-colors"
              >
                Request a Market Appraisal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[rgba(244,240,232,0.18)] bg-[#151C18] p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-[#B69A72]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <span className="text-[12px] uppercase tracking-[0.12em] font-semibold">
                Non-Negotiable Trust Standard
              </span>
            </div>
            <p className="text-[15px] text-[#E4DEC9] leading-relaxed">
              We never publish unverified title claims, guaranteed rental
              yields, or misleading placeholder prices. Every active listing
              requires documented owner authority and regular availability
              review.
            </p>
            <Link
              href="/agents"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#B69A72] hover:text-[#F4F0E8] transition-colors pt-2"
            >
              Meet our advisory team
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
