"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROPERTIES, formatPropertyPrice } from "@/data/properties";
import { useCurrency } from "@/components/providers/CurrencyProvider";

export function MonographIndex() {
  const { currency } = useCurrency();
  const [activeId, setActiveId] = useState<string>(PROPERTIES[0].id);
  const [filter, setFilter] = useState<"all" | "sale" | "rent" | "lease">("all");

  const visible = PROPERTIES.filter((p) =>
    filter === "all" ? true : p.purpose === filter
  );
  const activeProperty =
    visible.find((p) => p.id === activeId) ?? visible[0] ?? PROPERTIES[0];

  return (
    <section className="bg-[#F4F0E8] py-16 lg:py-24 border-b border-[rgba(32,42,37,0.12)]">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(32,42,37,0.16)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7D633F] mb-2">
              02 / Portfolio Monograph Index
            </p>
            <h2 className="font-display text-[34px] lg:text-[46px] leading-[1.06] text-[#202A25]">
              Complete Active Catalogue
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter monograph index"
            className="flex flex-wrap items-center gap-4 text-[13px]"
          >
            {[
              { id: "all", label: "All" },
              { id: "sale", label: "For Sale" },
              { id: "rent", label: "For Rent" },
              { id: "lease", label: "Commercial" },
            ].map((tab, i) => (
              <React.Fragment key={tab.id}>
                {i > 0 && (
                  <span aria-hidden="true" className="text-[#B69A72]">
                    /
                  </span>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id as "all" | "sale" | "rent" | "lease")}
                  className={`py-1 font-medium transition-colors border-b ${
                    filter === tab.id
                      ? "text-[#202A25] border-[#202A25]"
                      : "text-[#66706A] border-transparent hover:text-[#202A25]"
                  }`}
                >
                  {tab.label}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-6 items-start">
          {/* Left Hairline Index Table */}
          <div className="lg:col-span-7 divide-y divide-[rgba(32,42,37,0.12)]">
            {visible.map((p, idx) => {
              const isActive = p.id === activeProperty.id;
              return (
                <Link
                  key={p.id}
                  href={`/properties/${p.slug}`}
                  onMouseEnter={() => setActiveId(p.id)}
                  onFocus={() => setActiveId(p.id)}
                  className={`group grid grid-cols-12 gap-3 py-5 items-baseline transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-55 hover:opacity-100"
                  }`}
                >
                  <span className="col-span-1 text-[12px] font-medium tabular-nums-strict text-[#7D633F]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="col-span-6 sm:col-span-5">
                    <h3 className="font-display text-[24px] leading-tight text-[#202A25] group-hover:text-[#7D633F] transition-colors">
                      {p.title}
                    </h3>
                    <span className="text-[12px] text-[#66706A]">
                      {p.area} · {p.category}
                    </span>
                  </div>
                  <span className="hidden sm:block sm:col-span-3 text-[13px] text-[#4A544E] tabular-nums-strict">
                    {p.floorAreaSqm ? `${p.floorAreaSqm} m²` : p.plotSize}
                  </span>
                  <div className="col-span-5 sm:col-span-3 text-right flex items-center justify-end gap-2">
                    <span className="text-[14px] font-semibold text-[#202A25] tabular-nums-strict">
                      {formatPropertyPrice(p.priceKes, p.pricePeriod, currency)}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#7D633F] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right Sticky Architectural Plate */}
          <div className="hidden lg:block lg:col-span-5 sticky top-[104px]">
            <Link
              href={`/properties/${activeProperty.slug}`}
              className="block bg-white border border-[rgba(32,42,37,0.14)] p-4 group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EAE4D7] mb-4">
                <img
                  key={activeProperty.image}
                  src={activeProperty.image}
                  alt={activeProperty.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold mb-1">
                <span>
                  {activeProperty.reference} · {activeProperty.area}
                </span>
                <span>{activeProperty.status}</span>
              </div>
              <h3 className="font-display text-[26px] text-[#202A25] leading-tight mb-1.5">
                {activeProperty.title}
              </h3>
              <p className="text-[13px] text-[#4A544E] line-clamp-2">
                {activeProperty.architecturalSummary}
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
