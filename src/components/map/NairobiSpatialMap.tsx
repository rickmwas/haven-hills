"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PROPERTIES, formatPropertyPrice } from "@/data/properties";
import { useCurrency } from "@/components/providers/CurrencyProvider";

// Approximate schematic coordinates on our 800x520 Nairobi Metropolitan architectural site model
const COORDS: Record<string, { x: number; y: number; label: string }> = {
  "hh-004": { x: 430, y: 115, label: "Runda" },
  "hh-001": { x: 350, y: 215, label: "Westlands" },
  "hh-005": { x: 315, y: 255, label: "Kileleshwa" },
  "hh-003": { x: 345, y: 295, label: "Kilimani" },
  "hh-006": { x: 435, y: 310, label: "Upper Hill" },
  "hh-002": { x: 205, y: 390, label: "Karen" },
  "hh-008": { x: 110, y: 195, label: "Kikuyu" },
  "hh-007": { x: 675, y: 420, label: "Syokimau" },
};

export function NairobiSpatialMap() {
  const { currency } = useCurrency();
  const [selectedId, setSelectedId] = useState<string>("hh-002");
  const active = PROPERTIES.find((p) => p.id === selectedId) ?? PROPERTIES[0];

  return (
    <section className="bg-white border border-[rgba(32,42,37,0.14)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
      {/* Desaturated Architectural Site-Plan Map */}
      <div className="lg:col-span-8 bg-[#F4F0E8] relative p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[rgba(32,42,37,0.12)]">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7D633F]">
              Spatial Site Model · Schematic Enclave Positions
            </p>
            <h3 className="font-display text-[24px] text-[#202A25]">
              Nairobi Metropolitan Corridors
            </h3>
          </div>
          <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
            Select marker to inspect
          </span>
        </div>

        <svg
          viewBox="0 0 800 500"
          className="w-full h-auto bg-[#ECE7DC] border border-[rgba(32,42,37,0.12)]"
          role="img"
          aria-label="Schematic architectural map of Nairobi real estate enclaves"
        >
          {/* Subtle Green Belts (Karura / Ngong Hills / Nairobi National Park) */}
          <path
            d="M360,90 Q460,70 500,150 Q450,190 370,160 Z"
            fill="#DCE3DD"
            opacity="0.7"
          />
          <text x="415" y="145" fill="#536059" fontSize="10" letterSpacing="2">
            KARURA
          </text>
          <path
            d="M340,390 Q480,380 560,460 L350,480 Z"
            fill="#DCE3DD"
            opacity="0.65"
          />
          <text x="415" y="450" fill="#536059" fontSize="10" letterSpacing="2">
            NATIONAL PARK
          </text>

          {/* Subtle Arterial Hairlines (Waiyaki Way, Ngong Rd, Northern/Southern Bypass, Expressway) */}
          <path
            d="M60,180 Q240,210 430,275 T740,445"
            fill="none"
            stroke="#C9C2B4"
            strokeWidth="1.5"
          />
          <path
            d="M160,420 Q280,330 440,285"
            fill="none"
            stroke="#C9C2B4"
            strokeWidth="1.5"
          />
          <path
            d="M350,215 Q380,140 445,85"
            fill="none"
            stroke="#C9C2B4"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <path
            d="M110,195 Q160,360 320,415 T675,420"
            fill="none"
            stroke="#D2CBBF"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Compass Rose */}
          <g transform="translate(740, 58)">
            <circle cx="0" cy="0" r="18" fill="none" stroke="#B69A72" strokeWidth="1" />
            <path d="M0,-22 L0,22 M-14,0 L14,0" stroke="#7D633F" strokeWidth="1" />
            <text x="-3" y="-26" fill="#202A25" fontSize="10" fontWeight="600">
              N
            </text>
          </g>

          {/* Property Markers */}
          {PROPERTIES.map((p) => {
            const pt = COORDS[p.id];
            if (!pt) return null;
            const isSelected = p.id === active.id;
            return (
              <g
                key={p.id}
                transform={`translate(${pt.x}, ${pt.y})`}
                onClick={() => setSelectedId(p.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select ${p.title} in ${p.area}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(p.id);
                  }
                }}
              >
                {isSelected && (
                  <circle
                    cx="0"
                    cy="0"
                    r="18"
                    fill="#B69A72"
                    fillOpacity="0.24"
                    stroke="#7D633F"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx="0"
                  cy="0"
                  r={isSelected ? 7 : 5}
                  fill={isSelected ? "#202A25" : "#7D633F"}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <rect
                  x="10"
                  y="-12"
                  width={pt.label.length * 6.8 + 14}
                  height="22"
                  rx="2"
                  fill={isSelected ? "#202A25" : "#FFFFFF"}
                  stroke={isSelected ? "#202A25" : "#C9C2B4"}
                  strokeWidth="1"
                />
                <text
                  x="17"
                  y="3"
                  fill={isSelected ? "#F4F0E8" : "#202A25"}
                  fontSize="11"
                  fontWeight={isSelected ? "600" : "500"}
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Right Synchronized Listing Preview */}
      <div className="lg:col-span-4 p-6 flex flex-col justify-between bg-white">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#7D633F] font-semibold">
            <span>{active.category}</span>
            <span className="tabular-nums-strict text-[#66706A]">
              {active.reference}
            </span>
          </div>

          <div className="aspect-[3/2] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
            <img
              src={active.image}
              alt={active.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h4 className="font-display text-[26px] text-[#202A25] leading-tight">
              {active.title}
            </h4>
            <p className="flex items-center gap-1.5 text-[13px] text-[#4A544E] mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#7D633F]" aria-hidden="true" />
              {active.area}, {active.county}
            </p>
          </div>

          <p className="text-[19px] font-semibold text-[#202A25] tabular-nums-strict">
            {formatPropertyPrice(active.priceKes, active.pricePeriod, currency)}
          </p>

          <p className="text-[14px] text-[#4A544E] leading-relaxed">
            {active.architecturalSummary}
          </p>
        </div>

        <div className="pt-6 mt-6 border-t border-[rgba(32,42,37,0.1)] flex items-center justify-between gap-3">
          <Link
            href={`/properties/${active.slug}`}
            className="flex-1 min-h-[44px] px-4 bg-[#202A25] text-[#F4F0E8] text-[13px] font-medium rounded-[3px] inline-flex items-center justify-center gap-1.5 hover:bg-[#2D3B34]"
          >
            Open Dossier
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/properties?area=${encodeURIComponent(active.area)}`}
            className="min-h-[44px] px-3 border border-[rgba(32,42,37,0.24)] text-[12px] font-medium text-[#202A25] rounded-[3px] inline-flex items-center justify-center hover:border-[#202A25]"
          >
            Filter Area
          </Link>
        </div>
      </div>
    </section>
  );
}
