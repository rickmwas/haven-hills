"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function HomeQuickSearch() {
  const router = useRouter();
  const [purpose, setPurpose] = useState("all");
  const [area, setArea] = useState("all");
  const [category, setCategory] = useState("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (purpose !== "all") params.set("purpose", purpose);
    if (area !== "all") params.set("area", area);
    if (category !== "all") params.set("category", category);
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white text-[#202A25] p-3 sm:p-4 max-w-[820px] border border-[rgba(32,42,37,0.16)] rounded-[3px] grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
    >
      <div>
        <label
          htmlFor="qs-purpose"
          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7D633F] mb-1"
        >
          Intent
        </label>
        <select
          id="qs-purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F4F0E8] border border-[rgba(32,42,37,0.2)] text-[14px] text-[#202A25] rounded-[2px]"
        >
          <option value="all">Buy, Rent &amp; Lease</option>
          <option value="sale">Buy</option>
          <option value="rent">Rent</option>
          <option value="lease">Commercial Lease</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="qs-area"
          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7D633F] mb-1"
        >
          Location
        </label>
        <select
          id="qs-area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F4F0E8] border border-[rgba(32,42,37,0.2)] text-[14px] text-[#202A25] rounded-[2px]"
        >
          <option value="all">All Nairobi Areas</option>
          <option value="Westlands">Westlands</option>
          <option value="Karen">Karen</option>
          <option value="Kilimani">Kilimani</option>
          <option value="Runda">Runda</option>
          <option value="Kileleshwa">Kileleshwa</option>
          <option value="Upper Hill">Upper Hill</option>
          <option value="Syokimau">Syokimau</option>
          <option value="Kikuyu">Kikuyu</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="qs-category"
          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7D633F] mb-1"
        >
          Property Type
        </label>
        <select
          id="qs-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F4F0E8] border border-[rgba(32,42,37,0.2)] text-[14px] text-[#202A25] rounded-[2px]"
        >
          <option value="all">All Types</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Townhouse">Townhouse</option>
          <option value="Maisonette">Maisonette</option>
          <option value="Commercial">Commercial</option>
          <option value="Land">Land</option>
        </select>
      </div>

      <button
        type="submit"
        className="min-h-[44px] px-5 bg-[#202A25] text-[#F4F0E8] text-[14px] font-medium rounded-[3px] inline-flex items-center justify-center gap-2 hover:bg-[#2D3B34] transition-colors"
      >
        <Search className="w-4 h-4" aria-hidden="true" />
        Search
      </button>
    </form>
  );
}
