"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Bookmark } from "lucide-react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useShortlist } from "@/components/providers/ShortlistProvider";

const NAV_LINKS = [
  { href: "/properties", label: "Properties" },
  { href: "/neighborhoods/westlands", label: "Neighborhoods" },
  { href: "/property-management", label: "Services" },
  { href: "/agents", label: "Advisors" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { currency, toggleCurrency } = useCurrency();
  const { savedIds, setDrawerOpen } = useShortlist();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[rgba(32,42,37,0.12)]">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 h-[76px] flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center shrink-0 min-h-[44px]"
          aria-label="Haven & Hill Realty Home"
        >
          <img
            src="/brand/logo/logo-primary.svg"
            alt="Haven & Hill Realty"
            className="h-10 w-auto"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[14px] font-medium tracking-[0.02em] transition-colors py-2 border-b-2 ${
                  active
                    ? "text-[#202A25] border-[#7D633F]"
                    : "text-[#4A544E] border-transparent hover:text-[#202A25]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open saved shortlist (${savedIds.length} properties)`}
            className="min-h-[44px] px-3 text-[12px] font-medium border border-[rgba(32,42,37,0.22)] text-[#202A25] hover:border-[#202A25] rounded-[2px] inline-flex items-center gap-1.5 tabular-nums-strict"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#7D633F]" aria-hidden="true" />
            <span>Shortlist ({savedIds.length})</span>
          </button>

          <button
            type="button"
            onClick={toggleCurrency}
            aria-label={`Switch display currency (currently ${currency})`}
            className="min-h-[44px] px-3 text-[12px] font-semibold tracking-[0.08em] uppercase border border-[rgba(32,42,37,0.22)] text-[#202A25] hover:border-[#202A25] rounded-[2px] tabular-nums-strict"
          >
            {currency}
          </button>

          <Link
            href="/contact"
            className="min-h-[44px] px-5 bg-[#202A25] text-[#F4F0E8] text-[13px] font-medium tracking-[0.03em] rounded-[3px] inline-flex items-center justify-center hover:bg-[#2D3B34] transition-colors"
          >
            Book Consultation
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleCurrency}
            aria-label={`Switch display currency (currently ${currency})`}
            className="min-h-[44px] min-w-[44px] px-2.5 text-[12px] font-semibold border border-[rgba(32,42,37,0.22)] text-[#202A25] rounded-[2px]"
          >
            {currency}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center border border-[rgba(32,42,37,0.2)] text-[#202A25] rounded-[2px]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#F4F0E8] border-t border-[rgba(32,42,37,0.14)] px-5 py-6 space-y-2"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-[48px] flex items-center justify-between text-[16px] font-medium text-[#202A25] border-b border-[rgba(32,42,37,0.1)]"
              >
                <span>{item.label}</span>
              </Link>
            ))}
            <Link
              href="/sell"
              className="min-h-[48px] flex items-center text-[16px] font-medium text-[#202A25] border-b border-[rgba(32,42,37,0.1)]"
            >
              Sell With Us
            </Link>
          </nav>

          <div className="pt-4 flex flex-col gap-3">
            <Link
              href="/contact"
              className="min-h-[48px] w-full bg-[#202A25] text-[#F4F0E8] text-[15px] font-medium rounded-[3px] inline-flex items-center justify-center"
            >
              Book Consultation
            </Link>
            <a
              href="tel:+254700123456"
              className="min-h-[48px] w-full border border-[rgba(32,42,37,0.28)] bg-white text-[#202A25] text-[15px] font-medium rounded-[3px] inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#7D633F]" aria-hidden="true" />
              +254 700 123 456
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
