export interface JournalArticle {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  readTime: string;
  publishedLabel: string;
  coverImage: string;
  coverAlt: string;
  authorName: string;
  authorRole: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "ardhisasa-and-title-due-diligence-nairobi",
    category: "Due Diligence",
    title: "Title Verification & Ardhisasa Due Diligence in Nairobi",
    subtitle:
      "A practical pre-offer checklist for local and diaspora buyers evaluating freehold, leasehold, and sectional titles.",
    readTime: "5 min read",
    publishedLabel: "Buyer Guide",
    coverImage: "/brand/photography/curated/living_03.jpg",
    coverAlt: "Sunlit Nairobi residential interior",
    authorName: "David Mwangi",
    authorRole: "Managing Director",
    excerpt:
      "Before committing a deposit on a home or parcel in Nairobi or Kiambu, independent title, survey, and encumbrance verification protects your capital.",
    sections: [
      {
        heading: "1. Confirming Tenure & Title Format",
        paragraphs: [
          "Residential and land transactions across Nairobi metropolitan areas generally involve freehold titles, 99-year government/council leaseholds, or sectional titles for apartment developments.",
          "Before signing an Offer Letter, confirm whether the property holds an individual sectional title or a sub-lease, and verify that the seller's name matches the registered proprietor.",
        ],
      },
      {
        heading: "2. Official Searches & Physical Beacons",
        paragraphs: [
          "An official search through the Ministry of Lands (or Ardhisasa where digitized) confirms registered ownership, land rent/rates status, and any cautions or charges.",
          "For land parcels such as quarter-acre plots in Kiambu or Machakos corridors, engage a licensed surveyor to physically confirm boundary beacons against the Registry Index Map (RIM).",
        ],
      },
      {
        heading: "3. Independent Legal Representation",
        paragraphs: [
          "Buyers—particularly diaspora purchasers transacting remotely—should appoint an independent Law Society of Kenya (LSK) advocate to handle sale agreements, completion documents, and escrow/stakeholder arrangements.",
        ],
      },
    ],
  },
  {
    slug: "karen-runda-westlands-enclave-comparison",
    category: "Enclave Intelligence",
    title: "Comparing Nairobi Prime Enclaves: Karen, Runda & Westlands",
    subtitle:
      "How plot proportions, diplomatic proximity, and utility autonomy shape residential demand across three distinct addresses.",
    readTime: "6 min read",
    publishedLabel: "Area Brief",
    coverImage: "/brand/photography/locations/enclave_karen.jpg",
    coverAlt: "Leafy Karen residential compound with mature trees",
    authorName: "Sarah Wanjiku",
    authorRole: "Senior Property Consultant",
    excerpt:
      "Choosing between Karen's half-acre sanctuary, Runda's diplomatic estates, and Westlands' lock-and-leave urban residences comes down to lifestyle cadence.",
    sections: [
      {
        heading: "Karen: Low-Density Sanctuary",
        paragraphs: [
          "Karen appeals to families and long-term capital-preservation buyers who value half-acre to multi-acre compounds, mature indigenous canopy, and proximity to established international schools.",
          "When evaluating standalone villas in Karen, prioritize borehole capacity, solar/inverter backup, and perimeter security infrastructure.",
        ],
      },
      {
        heading: "Runda: Diplomatic & Gated Precision",
        paragraphs: [
          "Positioned near UN Gigiri and northern diplomatic missions, Runda combines quiet tree-lined avenues with structured estate security and strong expatriate rental demand.",
        ],
      },
      {
        heading: "Westlands: Urban Connectivity",
        paragraphs: [
          "Westlands suits executives and investors seeking modern apartments with full backup power, gyms, and rapid Expressway access to JKIA and Upper Hill.",
        ],
      },
    ],
  },
  {
    slug: "commercial-lease-and-service-charge-clarity",
    category: "Commercial Advisory",
    title: "Evaluating Commercial Leases & Service Charges in Upper Hill",
    subtitle:
      "What growing firms should verify beyond headline rent per square foot before committing to a Nairobi office suite.",
    readTime: "4 min read",
    publishedLabel: "Commercial Brief",
    coverImage: "/brand/photography/curated/office_01.jpg",
    coverAlt: "Modern commercial office workspace",
    authorName: "Kevin Mutua",
    authorRole: "Commercial & Investment Advisor",
    excerpt:
      "Headline rent is only part of commercial occupancy cost. Service charge inclusions, fit-out periods, and power redundancy determine real operational value.",
    sections: [
      {
        heading: "Usable Area vs. Common-Area Factor",
        paragraphs: [
          "Confirm whether quoted square footage reflects net usable space or includes a common-area load factor, and inspect the floor plate efficiency for your team's meeting-room ratio.",
        ],
      },
      {
        heading: "Service Charge & Escalation Terms",
        paragraphs: [
          "Request an itemized breakdown of what the monthly service charge covers—security, common-area cleaning, lift maintenance, and generator fuel—alongside annual escalation clauses and parking bay allocations.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
