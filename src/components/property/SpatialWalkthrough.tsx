"use client";

import React, { useState } from "react";

interface RoomZone {
  id: string;
  label: string;
  dimensions: string;
  orientation: string;
  notes: string;
  imageIndex: number;
  rect: { x: number; y: number; w: number; h: number };
}

interface SpatialWalkthroughProps {
  title: string;
  category: string;
  gallery: { src: string; alt: string; caption: string }[];
}

export function SpatialWalkthrough({
  title,
  category,
  gallery,
}: SpatialWalkthroughProps) {
  const isCommercial = category === "Commercial";
  const isLand = category === "Land";

  const zones: RoomZone[] = isLand
    ? [
        {
          id: "parcel",
          label: "Primary ¼-Acre Parcel",
          dimensions: "Approx. 0.10 Ha",
          orientation: "North-East Frontage",
          notes: "Boundary beacons and survey RIM confirmed prior to offer.",
          imageIndex: 0,
          rect: { x: 40, y: 40, w: 220, h: 160 },
        },
        {
          id: "access",
          label: "Access & Services Corridor",
          dimensions: "9m Road Reserve",
          orientation: "Frontage Access",
          notes: "Water and electricity connection proximity verified on site.",
          imageIndex: Math.min(1, gallery.length - 1),
          rect: { x: 40, y: 205, w: 220, h: 45 },
        },
      ]
    : isCommercial
      ? [
          {
            id: "boardroom",
            label: "Executive Boardroom",
            dimensions: "6.4m × 4.8m",
            orientation: "North-West Daylight",
            notes: "Acoustic glass partitions with integrated AV floor boxes.",
            imageIndex: 0,
            rect: { x: 30, y: 30, w: 120, h: 100 },
          },
          {
            id: "workspace",
            label: "Open-Plan Work Zone",
            dimensions: "11.2m × 8.5m",
            orientation: "Cross-Ventilated",
            notes: "Flexible 18–24 desk plate with perimeter power trunking.",
            imageIndex: Math.min(1, gallery.length - 1),
            rect: { x: 155, y: 30, w: 135, h: 150 },
          },
          {
            id: "reception",
            label: "Client Reception",
            dimensions: "4.5m × 4.0m",
            orientation: "Lobby Entry",
            notes: "Controlled keycard entry and dedicated waiting lounge.",
            imageIndex: Math.min(2, gallery.length - 1),
            rect: { x: 30, y: 135, w: 120, h: 95 },
          },
        ]
      : [
          {
            id: "living",
            label: "Living & Reception",
            dimensions: "7.8m × 5.2m",
            orientation: "Garden / Balcony Aspect",
            notes: "Full-height glazing maximizing natural equatorial daylight.",
            imageIndex: Math.min(1, gallery.length - 1),
            rect: { x: 30, y: 30, w: 145, h: 120 },
          },
          {
            id: "kitchen",
            label: "Kitchen & Dining",
            dimensions: "5.4m × 4.2m",
            orientation: "Adjacent Utility Zone",
            notes: "Honed stone prep island with dedicated pantry & laundry.",
            imageIndex: Math.min(2, gallery.length - 1),
            rect: { x: 180, y: 30, w: 110, h: 120 },
          },
          {
            id: "primary",
            label: "Primary Suite",
            dimensions: "5.6m × 4.6m",
            orientation: "Quiet Wing",
            notes: "Ensuite bath, walk-in joinery, and private outlook.",
            imageIndex: Math.min(3, gallery.length - 1),
            rect: { x: 30, y: 155, w: 155, h: 85 },
          },
          {
            id: "terrace",
            label: "Terrace / Arrival",
            dimensions: "Outdoor Extension",
            orientation: "Indoor-Outdoor Flow",
            notes: "Seamless threshold to balcony or landscaped garden.",
            imageIndex: 0,
            rect: { x: 190, y: 155, w: 100, h: 85 },
          },
        ];

  const [activeZoneId, setActiveZoneId] = useState(zones[0].id);
  const activeZone = zones.find((z) => z.id === activeZoneId) ?? zones[0];
  const activeImg = gallery[activeZone.imageIndex] ?? gallery[0];

  return (
    <section className="bg-white border border-[rgba(32,42,37,0.12)] p-6 lg:p-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[rgba(32,42,37,0.1)]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7D633F] mb-1">
            Interactive Spatial Plan (Conceptual Schematic)
          </p>
          <h2 className="font-display text-[28px] lg:text-[32px] text-[#202A25]">
            Room-by-Room Walkthrough — {title}
          </h2>
        </div>
        <span className="text-[12px] text-[#66706A]">
          Select any zone to inspect proportion &amp; finish
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Vector Floor-Plan Schematic */}
        <div className="lg:col-span-5 space-y-4">
          <svg
            viewBox="0 0 320 270"
            className="w-full h-auto bg-[#F4F0E8] border border-[rgba(32,42,37,0.16)]"
            role="img"
            aria-label={`Conceptual floor plan schematic for ${title}`}
          >
            {zones.map((z) => {
              const selected = z.id === activeZone.id;
              return (
                <g
                  key={z.id}
                  onClick={() => setActiveZoneId(z.id)}
                  onMouseEnter={() => setActiveZoneId(z.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x={z.rect.x}
                    y={z.rect.y}
                    width={z.rect.w}
                    height={z.rect.h}
                    fill={selected ? "#202A25" : "#FFFFFF"}
                    stroke={selected ? "#B69A72" : "#9BA39E"}
                    strokeWidth={selected ? "2" : "1"}
                  />
                  <text
                    x={z.rect.x + z.rect.w / 2}
                    y={z.rect.y + z.rect.h / 2}
                    textAnchor="middle"
                    fill={selected ? "#F4F0E8" : "#202A25"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    {z.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="flex flex-wrap gap-2">
            {zones.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setActiveZoneId(z.id)}
                className={`min-h-[36px] px-3 text-[12px] font-medium border transition-colors ${
                  z.id === activeZone.id
                    ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                    : "bg-[#F4F0E8] text-[#202A25] border-[rgba(32,42,37,0.18)] hover:border-[#202A25]"
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>

        {/* Synchronized Room Plate & Notes */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[16/10] overflow-hidden bg-[#EAE4D7] border border-[rgba(32,42,37,0.12)]">
            <img
              key={activeImg.src}
              src={activeImg.src}
              alt={activeImg.alt}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[rgba(32,42,37,0.1)]">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
                Zone
              </span>
              <strong className="text-[15px] text-[#202A25]">{activeZone.label}</strong>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
                Scale (Indicative)
              </span>
              <strong className="text-[15px] text-[#202A25] tabular-nums-strict">
                {activeZone.dimensions}
              </strong>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
                Orientation
              </span>
              <strong className="text-[15px] text-[#202A25]">
                {activeZone.orientation}
              </strong>
            </div>
          </div>
          <p className="text-[14px] text-[#4A544E]">{activeZone.notes}</p>
        </div>
      </div>
    </section>
  );
}
