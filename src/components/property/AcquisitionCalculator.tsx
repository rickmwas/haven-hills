"use client";

import React, { useState } from "react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { CurrencyCode } from "@/types/real-estate";

const RATES: Record<CurrencyCode, number> = {
  KES: 1,
  USD: 129,
  GBP: 163,
};

function fmt(kes: number, currency: CurrencyCode): string {
  const val = Math.round(kes / RATES[currency]);
  return `${currency} ${val.toLocaleString("en-US")}`;
}

interface AcquisitionCalculatorProps {
  priceKes: number;
  purpose: "sale" | "rent" | "lease";
  serviceChargeKes?: number;
  area: string;
}

export function AcquisitionCalculator({
  priceKes,
  purpose,
  serviceChargeKes = 0,
  area,
}: AcquisitionCalculatorProps) {
  const { currency, setCurrency } = useCurrency();
  const [financing, setFinancing] = useState<"cash" | "bank" | "kmrc">("bank");
  const [depositPct, setDepositPct] = useState(20);
  const [years, setYears] = useState(15);
  const [stampRate, setStampRate] = useState<0.04 | 0.02>(
    area === "Kikuyu" || area === "Syokimau" ? 0.02 : 0.04
  );

  if (purpose !== "sale") {
    const depositTotal = priceKes * 2;
    const totalMoveIn = priceKes + serviceChargeKes + depositTotal;

    return (
      <section className="bg-white border border-[rgba(32,42,37,0.12)] p-6 lg:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[rgba(32,42,37,0.1)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D633F]">
              Total-Cost Clarity
            </p>
            <h2 className="font-display text-[26px] text-[#202A25]">
              Estimated Monthly &amp; Move-In Budget
            </h2>
          </div>
          <div className="flex gap-1">
            {(["KES", "USD", "GBP"] as CurrencyCode[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`min-h-[36px] px-2.5 text-[12px] font-semibold border ${
                  currency === c
                    ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                    : "bg-[#F4F0E8] text-[#202A25] border-[rgba(32,42,37,0.18)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums-strict">
          <div className="bg-[#F4F0E8] p-4">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
              Monthly Rent
            </span>
            <strong className="text-[18px] text-[#202A25]">{fmt(priceKes, currency)}</strong>
          </div>
          <div className="bg-[#F4F0E8] p-4">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
              Est. Service Charge
            </span>
            <strong className="text-[18px] text-[#202A25]">
              {serviceChargeKes > 0 ? fmt(serviceChargeKes, currency) : "To Confirm"}
            </strong>
          </div>
          <div className="bg-[#202A25] text-[#F4F0E8] p-4">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#B69A72]">
              Est. Move-In (2+1)
            </span>
            <strong className="text-[18px]">{fmt(totalMoveIn, currency)}</strong>
          </div>
        </div>
        <p className="text-[12px] text-[#66706A]">
          Indicative estimate assuming 2 months security deposit + 1st month
          rent. Exact deposit, VAT (if commercial), and utility terms are
          confirmed in the lease offer.
        </p>
      </section>
    );
  }

  const stampDuty = priceKes * stampRate;
  const legalBuffer = priceKes * 0.015;
  const totalAcquisition = priceKes + stampDuty + legalBuffer;

  const annualRate = financing === "bank" ? 0.165 : financing === "kmrc" ? 0.095 : 0;
  const loanPrincipal = priceKes * (1 - depositPct / 100);
  const monthlyRate = annualRate / 12;
  const n = years * 12;
  const monthlyPayment =
    financing === "cash"
      ? 0
      : (loanPrincipal * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
        (Math.pow(1 + monthlyRate, n) - 1);

  return (
    <section className="bg-white border border-[rgba(32,42,37,0.12)] p-6 lg:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(32,42,37,0.1)]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D633F]">
            Diaspora &amp; Buyer Planning Tool
          </p>
          <h2 className="font-display text-[28px] text-[#202A25]">
            Total Acquisition &amp; Financing Estimator
          </h2>
        </div>

        <div className="flex gap-1">
          {(["KES", "USD", "GBP"] as CurrencyCode[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              className={`min-h-[36px] px-3 text-[12px] font-semibold border ${
                currency === c
                  ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                  : "bg-[#F4F0E8] text-[#202A25] border-[rgba(32,42,37,0.18)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4A544E] mb-2">
            Financing Structure
          </span>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "cash", label: "Cash" },
              { id: "bank", label: "Bank (~16.5%)" },
              { id: "kmrc", label: "KMRC (~9.5%)" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFinancing(opt.id as "cash" | "bank" | "kmrc")}
                className={`min-h-[42px] px-2 text-[12px] font-medium border ${
                  financing === opt.id
                    ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                    : "bg-white text-[#202A25] border-[rgba(32,42,37,0.22)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4A544E] mb-2">
            Stamp Duty Jurisdiction
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setStampRate(0.04)}
              className={`min-h-[42px] px-2 text-[12px] font-medium border ${
                stampRate === 0.04
                  ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                  : "bg-white text-[#202A25] border-[rgba(32,42,37,0.22)]"
              }`}
            >
              Urban Municipality (4%)
            </button>
            <button
              type="button"
              onClick={() => setStampRate(0.02)}
              className={`min-h-[42px] px-2 text-[12px] font-medium border ${
                stampRate === 0.02
                  ? "bg-[#202A25] text-[#F4F0E8] border-[#202A25]"
                  : "bg-white text-[#202A25] border-[rgba(32,42,37,0.22)]"
              }`}
            >
              Non-Urban / Corridor (2%)
            </button>
          </div>
        </div>
      </div>

      {financing !== "cash" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div>
            <div className="flex justify-between text-[13px] mb-1">
              <label htmlFor="calc-deposit">Down Payment</label>
              <strong className="tabular-nums-strict">
                {depositPct}% ({fmt((priceKes * depositPct) / 100, currency)})
              </strong>
            </div>
            <input
              id="calc-deposit"
              type="range"
              min={10}
              max={60}
              step={5}
              value={depositPct}
              onChange={(e) => setDepositPct(Number(e.target.value))}
              className="w-full accent-[#202A25]"
            />
          </div>

          <div>
            <div className="flex justify-between text-[13px] mb-1">
              <label htmlFor="calc-years">Repayment Term</label>
              <strong className="tabular-nums-strict">{years} Years</strong>
            </div>
            <input
              id="calc-years"
              type="range"
              min={5}
              max={25}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-[#202A25]"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 tabular-nums-strict">
        <div className="bg-[#F4F0E8] p-4">
          <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
            Est. Stamp Duty ({stampRate * 100}%)
          </span>
          <strong className="text-[16px] text-[#202A25]">{fmt(stampDuty, currency)}</strong>
        </div>
        <div className="bg-[#F4F0E8] p-4">
          <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
            Est. Legal &amp; Valuation (~1.5%)
          </span>
          <strong className="text-[16px] text-[#202A25]">{fmt(legalBuffer, currency)}</strong>
        </div>
        <div className="bg-[#F4F0E8] p-4">
          <span className="block text-[11px] uppercase tracking-[0.1em] text-[#66706A]">
            Total Est. Acquisition
          </span>
          <strong className="text-[16px] text-[#202A25]">{fmt(totalAcquisition, currency)}</strong>
        </div>
        <div className="bg-[#202A25] text-[#F4F0E8] p-4">
          <span className="block text-[11px] uppercase tracking-[0.1em] text-[#B69A72]">
            {financing === "cash" ? "Monthly Repayment" : "Est. Monthly Repayment"}
          </span>
          <strong className="text-[18px]">
            {financing === "cash" ? "Cash (0 / mo)" : `${fmt(monthlyPayment, currency)} / mo`}
          </strong>
        </div>
      </div>

      <p className="text-[12px] text-[#66706A]">
        Illustrative planning figures only (1 USD ≈ 129 KES, 1 GBP ≈ 163 KES).
        KMRC single-digit eligibility depends on property price caps and
        participating lender terms. Confirm exact stamp duty, legal fees, and
        valuation with an independent Kenyan advocate.
      </p>
    </section>
  );
}
