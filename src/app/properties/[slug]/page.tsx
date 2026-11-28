import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROPERTIES, getPropertyBySlug } from "@/data/properties";
import { getAgentBySlug } from "@/data/agents";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { PropertyPriceLine } from "@/components/property/PropertyPriceLine";
import { AcquisitionCalculator } from "@/components/property/AcquisitionCalculator";
import { SpatialWalkthrough } from "@/components/property/SpatialWalkthrough";
import { ArrowLeft, Check, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: `${property.title} — ${property.area}`,
    description: property.architecturalSummary,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const agent = getAgentBySlug(property.agentSlug);
  const similar = PROPERTIES.filter(
    (p) => p.id !== property.id && (p.purpose === property.purpose || p.area === property.area)
  ).slice(0, 2);

  return (
    <div className="bg-[#F4F0E8] pb-24 lg:pb-16">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 pt-8 pb-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#4A544E] mb-6">
          <Link href="/properties" className="inline-flex items-center gap-1.5 hover:text-[#202A25]">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Properties
          </Link>
          <span aria-hidden="true">/</span>
          <span>{property.area}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#202A25] font-medium">{property.reference}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8 space-y-10">
            <PropertyGallery images={property.gallery} title={property.title} />

            <div className="bg-white border border-[rgba(32,42,37,0.12)] p-6 lg:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
                <span>
                  {property.category} · {property.status}
                </span>
                <span className="tabular-nums-strict text-[#66706A]">
                  Ref: {property.reference}
                </span>
              </div>

              <h1 className="font-display text-[36px] lg:text-[48px] leading-[1.08] text-[#202A25]">
                {property.title}
              </h1>

              <p className="flex items-center gap-2 text-[15px] text-[#4A544E]">
                <MapPin className="w-4 h-4 text-[#7D633F]" aria-hidden="true" />
                {property.area}, {property.county}, Kenya
              </p>

              {/* Structured Specs Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[rgba(32,42,37,0.12)] tabular-nums-strict">
                {property.bedrooms !== undefined && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
                      Bedrooms
                    </span>
                    <strong className="text-[18px] text-[#202A25]">{property.bedrooms}</strong>
                  </div>
                )}
                {property.bathrooms !== undefined && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
                      Bathrooms
                    </span>
                    <strong className="text-[18px] text-[#202A25]">{property.bathrooms}</strong>
                  </div>
                )}
                {property.floorAreaSqm !== undefined && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
                      Floor Area
                    </span>
                    <strong className="text-[18px] text-[#202A25]">{property.floorAreaSqm} m²</strong>
                  </div>
                )}
                {property.plotSize && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
                      Plot Size
                    </span>
                    <strong className="text-[16px] text-[#202A25]">{property.plotSize}</strong>
                  </div>
                )}
                {property.parkingSpaces && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
                      Parking
                    </span>
                    <strong className="text-[15px] text-[#202A25]">{property.parkingSpaces}</strong>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-[28px] text-[#202A25]">
                  Architectural Overview
                </h2>
                <p className="text-[16px] text-[#4A544E] prose-measure leading-relaxed">
                  {property.description}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h2 className="font-display text-[28px] text-[#202A25]">
                  Features &amp; Specifications
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px] text-[#202A25]">
                  {property.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#7D633F] shrink-0 mt-1" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-4 border-t border-[rgba(32,42,37,0.12)]">
                <h2 className="font-display text-[24px] text-[#202A25]">
                  Location Context
                </h2>
                <p className="text-[15px] text-[#4A544E] prose-measure">
                  {property.locationContext}
                </p>
              </div>
            </div>

            <SpatialWalkthrough
              title={property.title}
              category={property.category}
              gallery={property.gallery}
            />

            <AcquisitionCalculator
              priceKes={property.priceKes}
              purpose={property.purpose}
              serviceChargeKes={property.serviceChargeKes}
              area={property.area}
            />
          </div>

          {/* Right Sticky Private Dossier Rail */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[96px]">
            <div className="bg-white border border-[rgba(32,42,37,0.16)] p-6 space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D633F] mb-1">
                  Indicative Price (Concept)
                </p>
                <PropertyPriceLine
                  priceKes={property.priceKes}
                  pricePeriod={property.pricePeriod}
                />
                {property.serviceChargeKes && (
                  <p className="text-[13px] text-[#4A544E] mt-1 tabular-nums-strict">
                    Est. Service Charge: KES{" "}
                    {property.serviceChargeKes.toLocaleString("en-US")} / month
                  </p>
                )}
                {property.depositTerms && (
                  <p className="text-[13px] text-[#4A544E] mt-0.5">
                    Terms: {property.depositTerms}
                  </p>
                )}
              </div>

              <div className="bg-[#F4F0E8] border border-[rgba(32,42,37,0.1)] p-3.5 flex items-start gap-2.5 text-[13px] text-[#202A25]">
                <ShieldCheck className="w-4 h-4 text-[#7D633F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block font-medium">{property.titleType}</strong>
                  <span className="text-[#4A544E] text-[12px]">
                    Prototype concept listing—verify title &amp; availability prior to offer.
                  </span>
                </div>
              </div>

              {agent && (
                <div className="pt-4 border-t border-[rgba(32,42,37,0.12)] space-y-3">
                  <div className="flex items-center gap-3">
                    {agent.portraitUrl ? (
                      <img
                        src={agent.portraitUrl}
                        alt={agent.name}
                        className="w-12 h-12 object-cover object-top border border-[rgba(32,42,37,0.18)]"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-[#202A25] text-[#F4F0E8] flex items-center justify-center font-display text-[18px]">
                        {agent.initials}
                      </div>
                    )}
                    <div>
                      <Link
                        href={`/agents/${agent.slug}`}
                        className="font-medium text-[15px] text-[#202A25] hover:text-[#7D633F]"
                      >
                        {agent.name}
                      </Link>
                      <p className="text-[12px] text-[#4A544E]">{agent.role}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${agent.phone.replace(/\s+/g, "")}`}
                      className="min-h-[44px] px-3 border border-[rgba(32,42,37,0.28)] text-[13px] font-medium text-[#202A25] inline-flex items-center justify-center gap-1.5 hover:border-[#202A25]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#7D633F]" aria-hidden="true" />
                      Call
                    </a>
                    <a
                      href={`https://wa.me/${agent.whatsapp}?text=${encodeURIComponent(
                        `Hello ${agent.name}, I would like to inquire about ${property.reference} (${property.title}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3 border border-[rgba(32,42,37,0.28)] text-[13px] font-medium text-[#202A25] inline-flex items-center justify-center gap-1.5 hover:border-[#202A25]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#7D633F]" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <div id="viewing-form" className="pt-4 border-t border-[rgba(32,42,37,0.12)]">
                <h2 className="font-display text-[24px] text-[#202A25] mb-3">
                  Request a Viewing
                </h2>
                <InquiryForm
                  propertyRef={property.reference}
                  propertyTitle={property.title}
                  agentName={agent?.name}
                  mode="viewing"
                />
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Listings */}
        {similar.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[rgba(32,42,37,0.14)]">
            <h2 className="font-display text-[32px] text-[#202A25] mb-8">
              Similar Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Action Bar (Zero-overlap, safe-area friendly) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#202A25] text-[#F4F0E8] px-4 py-3 border-t border-[rgba(244,240,232,0.18)] flex items-center gap-3">
        <a
          href="#viewing-form"
          className="flex-1 min-h-[44px] bg-[#B69A72] text-[#151C18] text-[14px] font-semibold rounded-[3px] inline-flex items-center justify-center"
        >
          Request Viewing
        </a>
        {agent && (
          <a
            href={`https://wa.me/${agent.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 border border-[rgba(244,240,232,0.3)] text-[14px] font-medium rounded-[3px] inline-flex items-center justify-center"
          >
            WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
