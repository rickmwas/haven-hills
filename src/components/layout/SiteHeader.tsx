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
  { href: "/journal", label: "Journal" },
  { href: "/private-office", label: "Private Office" },
  { href: "/agents", label: "Advisors" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { currency, toggleCurrency } = useCurrency();
  const { savedIds, setDrawerOpen } = useShortlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const transparentMode = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`${
        isHome ? "fixed top-0 inset-x-0" : "sticky top-0"
      } z-40 transition-all duration-300 ${
        transparentMode
          ? "bg-gradient-to-b from-[#151C18]/75 to-transparent border-b border-transparent text-[#F4F0E8]"
          : "bg-white/95 backdrop-blur-md border-b border-[rgba(32,42,37,0.12)] text-[#202A25]"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 h-[76px] flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center shrink-0 min-h-[44px]"
          aria-label="Haven & Hill Realty Home"
        >
          <img
            src={
              transparentMode
                ? "/brand/logo/logo-light.svg"
                : "/brand/logo/logo-primary.svg"
            }
            alt="Haven & Hill Realty"
            className="h-10 w-auto"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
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
                  transparentMode
                    ? active
                      ? "text-white border-[#B69A72]"
                      : "text-[#E4DEC9] border-transparent hover:text-white"
                    : active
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
            className={`min-h-[44px] px-3 text-[12px] font-medium border rounded-[2px] inline-flex items-center gap-1.5 tabular-nums-strict transition-colors ${
              transparentMode
                ? "border-[rgba(244,240,232,0.32)] text-[#F4F0E8] hover:border-[#F4F0E8]"
                : "border-[rgba(32,42,37,0.22)] text-[#202A25] hover:border-[#202A25]"
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${transparentMode ? "text-[#B69A72]" : "text-[#7D633F]"}`}
              aria-hidden="true"
            />
            <span>Shortlist ({savedIds.length})</span>
          </button>

          <button
            type="button"
            onClick={toggleCurrency}
            aria-label={`Switch display currency (currently ${currency})`}
            className={`min-h-[44px] px-3 text-[12px] font-semibold tracking-[0.08em] uppercase border rounded-[2px] tabular-nums-strict transition-colors ${
              transparentMode
                ? "border-[rgba(244,240,232,0.32)] text-[#F4F0E8] hover:border-[#F4F0E8]"
                : "border-[rgba(32,42,37,0.22)] text-[#202A25] hover:border-[#202A25]"
            }`}
          >
            {currency}
          </button>

          <Link
            href="/contact"
            className={`min-h-[44px] px-5 text-[13px] font-medium tracking-[0.03em] rounded-[3px] inline-flex items-center justify-center transition-colors ${
              transparentMode
                ? "bg-[#B69A72] text-[#151C18] hover:bg-[#D5C2A5]"
                : "bg-[#202A25] text-[#F4F0E8] hover:bg-[#2D3B34]"
            }`}
          >
            Book Consultation
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleCurrency}
            aria-label={`Switch display currency (currently ${currency})`}
            className={`min-h-[44px] min-w-[44px] px-2.5 text-[12px] font-semibold border rounded-[2px] ${
              transparentMode
                ? "border-[rgba(244,240,232,0.35)] text-[#F4F0E8]"
                : "border-[rgba(32,42,37,0.22)] text-[#202A25]"
            }`}
          >
            {currency}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`min-h-[48px] min-w-[48px] inline-flex items-center justify-center border rounded-[2px] ${
              transparentMode
                ? "border-[rgba(244,240,232,0.35)] text-[#F4F0E8]"
                : "border-[rgba(32,42,37,0.2)] text-[#202A25]"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#F4F0E8] text-[#202A25] border-t border-[rgba(32,42,37,0.14)] px-5 py-6 space-y-2"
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
              href="/property-management"
              className="min-h-[48px] flex items-center text-[16px] font-medium text-[#202A25] border-b border-[rgba(32,42,37,0.1)]"
            >
              Property Management
            </Link>
            <Link
              href="/sell"
              className="min-h-[48px] flex items-center text-[16px] font-medium text-[#202A25] border-b border-[rgba(32,42,37,0.1)]"
            >
              Sell With Us
            </Link>
            <Link
              href="/about"
              className="min-h-[48px] flex items-center text-[16px] font-medium text-[#202A25] border-b border-[rgba(32,42,37,0.1)]"
            >
              About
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
