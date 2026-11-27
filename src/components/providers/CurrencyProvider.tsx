"use client";

import React, { createContext, useContext, useState } from "react";
import { CurrencyCode } from "@/types/real-estate";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  toggleCurrency: () => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "KES",
  setCurrency: () => {},
  toggleCurrency: () => {},
});

const ORDER: CurrencyCode[] = ["KES", "USD", "GBP"];

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("KES");

  const toggleCurrency = () => {
    setCurrency((prev) => {
      const idx = ORDER.indexOf(prev);
      return ORDER[(idx + 1) % ORDER.length];
    });
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, toggleCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
