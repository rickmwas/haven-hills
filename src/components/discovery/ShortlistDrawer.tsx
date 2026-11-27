"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, ArrowUpRight, Trash2, Scale } from "lucide-react";
import { useShortlist } from "@/components/providers/ShortlistProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { PROPERTIES, formatPropertyPrice } from "@/data/properties";

export function ShortlistDrawer() {
  const { savedIds, toggleSave, clearAll, drawerOpen, setDrawerOpen } = useShortlist();
  const { currency } = useCurrency();
  const [compareOpen, setCompareOpen] = useState(false);

  const savedProperties = PROPERTIES.filter((p) => savedIds.includes(p.id));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (compareOpen) setCompareOpen(false);
        else if (drawerOpen) setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [compareOpen, drawerOpen]);

  if (!drawerOpen && !compareOpen) return null;

  return (
    <>
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Saved Property Shortlist"
          className="fixed inset-0 z-50 bg-black/50 flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-w-[440px] bg-[#F4F0E8] h-full flex flex-col border-l border-[rgba(32,42,37,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 bg-white border-b border-[rgba(32,42,37,0.12)] flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
                  Private Collection ({savedProperties.length}/4)
                </p>
                <h2 className="font-display text-[26px] text-[#202A25]">
                  Your Shortlist
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close shortlist drawer"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[rgba(32,42,37,0.2)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedProperties.length === 0 ? (
                <div className="bg-white border border-[rgba(32,42,37,0.12)] p-6 text-center space-y-3">
                  <p className="text-[15px] text-[#4A544E]">
                    No properties saved yet. Use the bookmark icon on any
                    listing to build a shortlist and compare specifications
                    side-by-side.
                  </p>
                  <Link
                    href="/properties"
                    onClick={() => setDrawerOpen(false)}
                    className="min-h-[44px] px-5 bg-[#202A25] text-[#F4F0E8] text-[13px] font-medium rounded-[3px] inline-flex items-center justify-center"
                  >
                    Browse Portfolio
                  </Link>
                </div>
              ) : (
                savedProperties.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border border-[rgba(32,42,37,0.12)] p-4 flex gap-4 items-start"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-24 aspect-[3/2] object-cover shrink-0 bg-[#EAE4D7]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[#7D633F]">
                        {p.area} · {p.reference}
                      </p>
                      <Link
                        href={`/properties/${p.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className="font-display text-[20px] text-[#202A25] hover:text-[#7D633F] block truncate"
                      >
                        {p.title}
                      </Link>
                      <p className="text-[14px] font-semibold text-[#202A25] tabular-nums-strict">
                        {formatPropertyPrice(p.priceKes, p.pricePeriod, currency)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSave(p.id)}
                      aria-label={`Remove ${p.title} from shortlist`}
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#66706A] hover:text-[#9B2C2C]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {savedProperties.length > 0 && (
              <div className="p-6 bg-white border-t border-[rgba(32,42,37,0.12)] space-y-3">
                {savedProperties.length >= 2 && (
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      setCompareOpen(true);
                    }}
                    className="w-full min-h-[48px] bg-[#202A25] text-[#F4F0E8] text-[14px] font-medium rounded-[3px] inline-flex items-center justify-center gap-2 hover:bg-[#2D3B34]"
                  >
                    <Scale className="w-4 h-4" aria-hidden="true" />
                    Compare {savedProperties.length} Properties Side-by-Side
                  </button>
                )}
                <div className="flex items-center justify-between text-[13px]">
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-[#66706A] hover:text-[#9B2C2C] underline underline-offset-4"
                  >
                    Clear shortlist
                  </button>
                  <Link
                    href="/contact"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center gap-1 font-medium text-[#202A25] hover:text-[#7D633F]"
                  >
                    Inquire on Shortlist
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {compareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-Side Property Comparison"
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 lg:p-8"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="bg-white w-full max-w-[1160px] max-h-[90vh] overflow-auto border border-[rgba(32,42,37,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white z-10 px-6 py-5 border-b border-[rgba(32,42,37,0.12)] flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
                  Decision Matrix
                </p>
                <h2 className="font-display text-[28px] text-[#202A25]">
                  Side-by-Side Comparison
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[rgba(32,42,37,0.2)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[rgba(32,42,37,0.14)]">
                    <th className="py-3 pr-4 text-[12px] uppercase tracking-[0.1em] text-[#66706A] w-44">
                      Attribute
                    </th>
                    {savedProperties.map((p) => (
                      <th key={p.id} className="py-3 px-4 align-top">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full aspect-[3/2] object-cover mb-2 bg-[#EAE4D7]"
                        />
                        <Link
                          href={`/properties/${p.slug}`}
                          onClick={() => setCompareOpen(false)}
                          className="font-display text-[22px] text-[#202A25] hover:text-[#7D633F]"
                        >
                          {p.title}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(32,42,37,0.1)] text-[14px]">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#4A544E]">Price ({currency})</td>
                    {savedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 font-semibold tabular-nums-strict">
                        {formatPropertyPrice(p.priceKes, p.pricePeriod, currency)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#4A544E]">Location</td>
                    {savedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4">{p.area}, {p.county}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#4A544E]">Category / Intent</td>
                    {savedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 capitalize">{p.category} · For {p.purpose}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#4A544E]">Size &amp; Layout</td>
                    {savedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 tabular-nums-strict">
                        {[
                          p.bedrooms ? `${p.bedrooms} Beds` : null,
                          p.bathrooms ? `${p.bathrooms} Baths` : null,
                          p.floorAreaSqm ? `${p.floorAreaSqm} m²` : null,
                          p.plotSize ?? null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#4A544E]">Price / m²</td>
                    {savedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4 tabular-nums-strict">
                        {p.floorAreaSqm
                          ? `KES ${Math.round(p.priceKes / p.floorAreaSqm).toLocaleString("en-US")} / m²`
                          : "—"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#4A544E]">Title / Tenure</td>
                    {savedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4">{p.titleType}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#4A544E]">Key Utilities</td>
                    {savedProperties.map((p) => (
                      <td key={p.id} className="py-3 px-4">
                        {p.utilityHighlights.join(", ")}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
