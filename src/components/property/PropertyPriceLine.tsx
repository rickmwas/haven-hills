"use client";

import { useCurrency } from "@/components/providers/CurrencyProvider";
import { formatPropertyPrice } from "@/data/properties";

export function PropertyPriceLine({
  priceKes,
  pricePeriod,
}: {
  priceKes: number;
  pricePeriod: "total" | "month";
}) {
  const { currency } = useCurrency();
  return (
    <p className="tabular-nums-strict text-[26px] font-semibold text-[#202A25] leading-tight">
      {formatPropertyPrice(priceKes, pricePeriod, currency)}
    </p>
  );
}
