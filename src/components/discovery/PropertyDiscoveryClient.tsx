"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { SlidersHorizontal, X } from "lucide-react";

const AREAS = [
  "Westlands",
  "Karen",
  "Kilimani",
  "Runda",
  "Kileleshwa",
  "Upper Hill",
  "Syokimau",
  "Kikuyu",
];

const CATEGORIES = [
  "Apartment",
  "Villa",
  "Townhouse",
  "Maisonette",
  "Commercial",
  "Land",
];

interface PropertyDiscoveryClientProps {
  lockedPurpose?: "sale" | "rent" | "lease";
  lockedCategory?: string;
}

export function PropertyDiscoveryClient({
  lockedPurpose,
  lockedCategory,
}: PropertyDiscoveryClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const purpose = lockedPurpose ?? searchParams.get("purpose") ?? "all";
  const area = searchParams.get("area") ?? "all";
  const category = lockedCategory ?? searchParams.get("category") ?? "all";
  const minBeds = Number(searchParams.get("beds") ?? "0");
  const sort = searchParams.get("sort") ?? "featured";

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all" || value === "0") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const resetAll = () => {
    router.replace(pathname, { scroll: false });
  };

  const filtered = useMemo(() => {
    const list = PROPERTIES.filter((p) => {
      if (purpose !== "all" && p.purpose !== purpose) return false;
      if (area !== "all" && p.area !== area) return false;
      if (category !== "all" && p.category !== category) return false;
      if (minBeds > 0 && (p.bedrooms ?? 0) < minBeds) return false;
      return true;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.priceKes - b.priceKes);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.priceKes - a.priceKes);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [purpose, area, category, minBeds, sort]);

  const activeChips: { key: string; label: string }[] = [];
  if (!lockedPurpose && purpose !== "all") {
    activeChips.push({ key: "purpose", label: `Intent: ${purpose}` });
  }
  if (area !== "all") {
    activeChips.push({ key: "area", label: `Area: ${area}` });
  }
  if (!lockedCategory && category !== "all") {
    activeChips.push({ key: "category", label: `Type: ${category}` });
  }
  if (minBeds > 0) {
    activeChips.push({ key: "beds", label: `${minBeds}+ Beds` });
  }

  const filterControls = (
    <div className="space-y-6">
      {!lockedPurpose && (
        <div>
          <label
            htmlFor="f-purpose"
            className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7D633F] mb-2"
          >
            Intent
          </label>
          <select
            id="f-purpose"
            value={purpose}
            onChange={(e) => updateParam("purpose", e.target.value)}
            className="w-full min-h-[44px] px-3 bg-white border border-[rgba(32,42,37,0.25)] text-[14px] rounded-[2px]"
          >
            <option value="all">All (Buy, Rent &amp; Lease)</option>
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
            <option value="lease">Commercial Lease</option>
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor="f-area"
          className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7D633F] mb-2"
        >
          Location
        </label>
        <select
          id="f-area"
          value={area}
          onChange={(e) => updateParam("area", e.target.value)}
          className="w-full min-h-[44px] px-3 bg-white border border-[rgba(32,42,37,0.25)] text-[14px] rounded-[2px]"
        >
          <option value="all">All Areas</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      {!lockedCategory && (
        <div>
          <label
            htmlFor="f-category"
            className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7D633F] mb-2"
          >
            Property Type
          </label>
          <select
            id="f-category"
            value={category}
            onChange={(e) => updateParam("category", e.target.value)}
            className="w-full min-h-[44px] px-3 bg-white border border-[rgba(32,42,37,0.25)] text-[14px] rounded-[2px]"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor="f-beds"
          className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7D633F] mb-2"
        >
          Minimum Bedrooms
        </label>
        <select
          id="f-beds"
          value={String(minBeds)}
          onChange={(e) => updateParam("beds", e.target.value)}
          className="w-full min-h-[44px] px-3 bg-white border border-[rgba(32,42,37,0.25)] text-[14px] rounded-[2px]"
        >
          <option value="0">Any</option>
          <option value="1">1+ Bedroom</option>
          <option value="2">2+ Bedrooms</option>
          <option value="3">3+ Bedrooms</option>
          <option value="4">4+ Bedrooms</option>
          <option value="5">5+ Bedrooms</option>
        </select>
      </div>

      {activeChips.length > 0 && (
        <button
          type="button"
          onClick={resetAll}
          className="w-full min-h-[44px] border border-[rgba(32,42,37,0.28)] text-[13px] font-medium text-[#202A25] hover:border-[#202A25] rounded-[2px]"
        >
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Desktop Persistent Sidebar */}
      <aside
        aria-label="Property Filters"
        className="hidden lg:block lg:col-span-3 bg-white border border-[rgba(32,42,37,0.12)] p-6 sticky top-[96px]"
      >
        <h2 className="font-display text-[24px] text-[#202A25] mb-5 pb-3 border-b border-[rgba(32,42,37,0.1)]">
          Refine Search
        </h2>
        {filterControls}
      </aside>

      {/* Results Area */}
      <div className="lg:col-span-9 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[rgba(32,42,37,0.12)]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden min-h-[44px] px-4 bg-[#202A25] text-[#F4F0E8] text-[13px] font-medium rounded-[3px] inline-flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              Filter &amp; Sort
            </button>
            <p className="text-[14px] text-[#4A544E] tabular-nums-strict">
              Showing <strong className="text-[#202A25]">{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "property" : "properties"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="f-sort" className="text-[13px] text-[#4A544E]">
              Sort:
            </label>
            <select
              id="f-sort"
              value={sort}
              onChange={(e) => updateParam("sort", e.target.value)}
              className="min-h-[44px] px-3 bg-white border border-[rgba(32,42,37,0.22)] text-[13px] rounded-[2px]"
            >
              <option value="featured">Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Removable Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => updateParam(chip.key, "all")}
                className="min-h-[36px] px-3 bg-white border border-[rgba(32,42,37,0.24)] text-[12px] font-medium text-[#202A25] inline-flex items-center gap-1.5 hover:border-[#202A25]"
              >
                <span>{chip.label}</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="bg-white border border-[rgba(32,42,37,0.14)] p-10 text-center space-y-4">
            <h3 className="font-display text-[28px] text-[#202A25]">
              No matching properties in this combination
            </h3>
            <p className="text-[15px] text-[#4A544E] max-w-[48ch] mx-auto">
              Try relaxing your bedroom count or area filter to explore our full
              curated Nairobi portfolio.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="min-h-[44px] px-6 bg-[#202A25] text-[#F4F0E8] text-[14px] font-medium rounded-[3px]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile Bottom Sheet Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter Properties"
          className="fixed inset-0 z-50 bg-black/50 flex items-end lg:hidden"
        >
          <div className="w-full bg-[#F4F0E8] p-6 max-h-[85vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(32,42,37,0.14)]">
              <h2 className="font-display text-[24px] text-[#202A25]">
                Filter Properties
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[rgba(32,42,37,0.2)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterControls}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full min-h-[48px] bg-[#202A25] text-[#F4F0E8] text-[15px] font-medium rounded-[3px]"
            >
              Show {filtered.length}{" "}
              {filtered.length === 1 ? "Property" : "Properties"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
