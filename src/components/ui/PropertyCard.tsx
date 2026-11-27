"use client";

import Link from "next/link";
import { Property } from "@/types/real-estate";
import { formatPropertyPrice } from "@/data/properties";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useShortlist } from "@/components/providers/ShortlistProvider";
import { ArrowUpRight, Bookmark, MapPin } from "lucide-react";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { currency } = useCurrency();
  const { isSaved, toggleSave } = useShortlist();
  const saved = isSaved(property.id);
  const priceLabel = formatPropertyPrice(
    property.priceKes,
    property.pricePeriod,
    currency
  );

  const purposeText =
    property.purpose === "sale"
      ? "For Sale"
      : property.purpose === "rent"
        ? "For Rent"
        : "For Lease";

  return (
    <article className="group flex flex-col bg-white border border-[rgba(32,42,37,0.12)] transition-colors duration-300 hover:border-[rgba(32,42,37,0.34)]">
      <Link
        href={`/properties/${property.slug}`}
        className="block relative aspect-[3/2] overflow-hidden bg-[#EAE4D7]"
      >
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 bg-[#202A25]/90 text-[#F4F0E8] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.1em]">
          {purposeText}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[12px] uppercase tracking-[0.1em] text-[#7D633F] font-medium mb-2">
            <span>{property.category}</span>
            <span className="tabular-nums-strict text-[#66706A]">
              {property.reference}
            </span>
          </div>

          <h3 className="font-display text-[24px] leading-[1.18] text-[#202A25] mb-1.5">
            <Link
              href={`/properties/${property.slug}`}
              className="hover:text-[#7D633F] transition-colors"
            >
              {property.title}
            </Link>
          </h3>

          <p className="flex items-center gap-1.5 text-[14px] text-[#4A544E] mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#7D633F] shrink-0" aria-hidden="true" />
            <span>
              {property.area}, {property.county}
            </span>
          </p>

          <p className="tabular-nums-strict text-[18px] font-semibold text-[#202A25] mb-4">
            {priceLabel}
          </p>
        </div>

        <div className="pt-4 border-t border-[rgba(32,42,37,0.1)]">
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#4A544E] tabular-nums-strict mb-3">
            {property.bedrooms !== undefined && (
              <span>{property.bedrooms} Beds</span>
            )}
            {property.bathrooms !== undefined && (
              <span>{property.bathrooms} Baths</span>
            )}
            {property.floorAreaSqm !== undefined && (
              <span>{property.floorAreaSqm} m²</span>
            )}
            {property.plotSize && !property.floorAreaSqm && (
              <span>{property.plotSize}</span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {property.utilityHighlights.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2 py-0.5 bg-[#F4F0E8] text-[#4A544E] border border-[rgba(32,42,37,0.08)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleSave(property.id)}
                aria-label={saved ? `Remove ${property.title} from shortlist` : `Save ${property.title} to shortlist`}
                aria-pressed={saved}
                className={`min-h-[36px] min-w-[36px] inline-flex items-center justify-center border rounded-[2px] transition-colors ${
                  saved
                    ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                    : "bg-white text-[#4A544E] border-[rgba(32,42,37,0.2)] hover:border-[#202A25]"
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <Link
                href={`/properties/${property.slug}`}
                aria-label={`View ${property.title} dossier`}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#202A25] hover:text-[#7D633F]"
              >
                Dossier
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
