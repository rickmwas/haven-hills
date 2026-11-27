import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AGENTS, getAgentBySlug } from "@/data/agents";
import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";

export function generateStaticParams() {
  return AGENTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) return { title: "Advisor Not Found" };
  return {
    title: `${agent.name} — ${agent.role}`,
    description: agent.bio,
  };
}

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  const assignedProperties = PROPERTIES.filter((p) => p.agentSlug === agent.slug);

  return (
    <div className="bg-[#F4F0E8] py-12 lg:py-16 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 space-y-12">
        <Link
          href="/agents"
          className="inline-flex items-center gap-1.5 text-[13px] text-[#4A544E] hover:text-[#202A25]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          All Advisors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white border border-[rgba(32,42,37,0.12)] p-8 space-y-5">
            {agent.portraitUrl ? (
              <img
                src={agent.portraitUrl}
                alt={agent.name}
                className="w-32 aspect-[4/5] object-cover object-top border border-[rgba(32,42,37,0.18)]"
              />
            ) : (
              <div className="w-20 h-20 bg-[#202A25] text-[#F4F0E8] flex items-center justify-center font-display text-[32px] border border-[#B69A72]">
                {agent.initials}
              </div>
            )}
            <div>
              <p className="text-[12px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
                {agent.role}
              </p>
              <h1 className="font-display text-[38px] lg:text-[46px] text-[#202A25] leading-tight">
                {agent.name}
              </h1>
              <p className="text-[15px] font-medium text-[#4A544E] mt-1">
                {agent.specialty}
              </p>
            </div>
            <p className="text-[16px] text-[#4A544E] prose-measure">{agent.bio}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {agent.coverageAreas.map((area) => (
                <span
                  key={area}
                  className="text-[12px] px-3 py-1 bg-[#F4F0E8] text-[#202A25]"
                >
                  {area}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={`tel:${agent.phone.replace(/\s+/g, "")}`}
                className="min-h-[44px] px-5 bg-[#202A25] text-[#F4F0E8] text-[14px] font-medium rounded-[3px] inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {agent.phone}
              </a>
              <a
                href={`https://wa.me/${agent.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 border border-[rgba(32,42,37,0.28)] text-[#202A25] text-[14px] font-medium rounded-[3px] inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#7D633F]" aria-hidden="true" />
                WhatsApp Advisor
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[rgba(32,42,37,0.16)] p-6 lg:p-8">
            <h2 className="font-display text-[26px] text-[#202A25] mb-3">
              Contact {agent.name}
            </h2>
            <InquiryForm agentName={agent.name} mode="general" />
          </div>
        </div>

        {assignedProperties.length > 0 && (
          <section className="pt-8 border-t border-[rgba(32,42,37,0.14)]">
            <h2 className="font-display text-[32px] text-[#202A25] mb-6">
              Assigned Portfolio
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {assignedProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
