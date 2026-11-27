import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { ShortlistProvider } from "@/components/providers/ShortlistProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ShortlistDrawer } from "@/components/discovery/ShortlistDrawer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--hh-font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--hh-font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Haven & Hill Realty | Curated Nairobi Real Estate",
    template: "%s | Haven & Hill Realty",
  },
  description:
    "Find your place in the world. Curated residential, commercial, and land opportunities across Nairobi guided by accountable property advisors.",
  icons: {
    icon: "/brand/logo/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <CurrencyProvider>
          <ShortlistProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <ShortlistDrawer />
          </ShortlistProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
