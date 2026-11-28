import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#202A25] text-[#F4F0E8] border-t border-[rgba(244,240,232,0.12)]">
      <div className="max-w-[1360px] mx-auto px-5 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[rgba(244,240,232,0.15)]">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="Haven & Hill Realty Home">
              <img
                src="/brand/logo/logo-light.svg"
                alt="Haven & Hill Realty"
                className="h-11 w-auto"
              />
            </Link>
            <p className="text-[14px] text-[#C2BCB0] max-w-[38ch] leading-relaxed">
              Curated residential, commercial, and land opportunities across
              Nairobi—guided by accountable property consultants.
            </p>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#B69A72]">
              More than property. A place to belong.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans-ui text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B69A72]">
              Portfolio
            </h3>
            <ul className="space-y-2 text-[14px] text-[#E4DEC9]">
              <li><Link href="/properties" className="hover:text-white">All Properties</Link></li>
              <li><Link href="/buy" className="hover:text-white">Buy</Link></li>
              <li><Link href="/rent" className="hover:text-white">Rent</Link></li>
              <li><Link href="/commercial" className="hover:text-white">Commercial</Link></li>
              <li><Link href="/land-investment" className="hover:text-white">Land &amp; Investment</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans-ui text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B69A72]">
              Advisory &amp; Company
            </h3>
            <ul className="space-y-2 text-[14px] text-[#E4DEC9]">
              <li><Link href="/property-management" className="hover:text-white">Property Management</Link></li>
              <li><Link href="/sell" className="hover:text-white">Sell or Lease With Us</Link></li>
              <li><Link href="/private-office" className="hover:text-white">Private Office</Link></li>
              <li><Link href="/journal" className="hover:text-white">The Journal</Link></li>
              <li><Link href="/agents" className="hover:text-white">Our Advisors</Link></li>
              <li><Link href="/about" className="hover:text-white">About Haven &amp; Hill</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans-ui text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B69A72]">
              Nairobi Office (Concept)
            </h3>
            <div className="space-y-2 text-[14px] text-[#E4DEC9]">
              <p>The Oval, Ring Road Parklands, Westlands, Nairobi</p>
              <p className="tabular-nums-strict">+254 700 123 456</p>
              <p>hello@havenandhill.co.ke</p>
              <p className="text-[13px] text-[#C2BCB0] pt-1">
                Mon–Fri: 8:30 AM – 5:30 PM
                <br />
                Sat: 9:00 AM – 2:00 PM
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#C2BCB0]">
          <p>
            © {new Date().getFullYear()} Haven &amp; Hill Realty Ltd. Prototype concept—listings, prices, and contacts are illustrative placeholders.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Notice</Link>
            <Link href="/terms" className="hover:text-white">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
