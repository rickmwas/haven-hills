import { CurrencyCode, Property } from "@/types/real-estate";

// Indicative reference rates for prototype display only (1 USD ≈ 129 KES, 1 GBP ≈ 163 KES)
const RATES: Record<CurrencyCode, number> = {
  KES: 1,
  USD: 129,
  GBP: 163,
};

export function formatPropertyPrice(
  priceKes: number,
  period: "total" | "month",
  currency: CurrencyCode = "KES"
): string {
  const val = Math.round(priceKes / RATES[currency]);
  const formatted = `${currency} ${val.toLocaleString("en-US")}`;
  return period === "month" ? `${formatted} / month` : formatted;
}

export const PROPERTIES: Property[] = [
  {
    id: "hh-001",
    reference: "HH-001",
    slug: "the-meridian-residences-westlands",
    title: "The Meridian Residences",
    purpose: "sale",
    category: "Apartment",
    status: "Available",
    priceKes: 24500000,
    pricePeriod: "total",
    serviceChargeKes: 18000,
    area: "Westlands",
    county: "Nairobi",
    bedrooms: 3,
    bathrooms: 3,
    floorAreaSqm: 168,
    parkingSpaces: "2 allocated bays",
    furnishing: "Unfurnished",
    titleType: "Sectional Title (Concept)",
    utilityHighlights: ["Backup Power", "Water Storage", "24/7 Security"],
    architecturalSummary:
      "Three-bedroom all-ensuite urban apartment with full-height glazing, open-plan living, and private Westlands balcony.",
    description:
      "A contemporary three-bedroom apartment concept for buyers seeking a well-connected urban home with generous living spaces and shared lifestyle facilities. The layout emphasizes natural light, practical circulation, a private balcony, and convenient access to Westlands retail, dining, and business districts.",
    features: [
      "Three bedrooms, all ensuite",
      "Open-plan living and dining room",
      "Modern fitted kitchen with dedicated laundry zone",
      "Private balcony with full-height windows",
      "Two allocated resident parking spaces",
      "Shared swimming pool, gym, backup generator, and borehole/water storage",
    ],
    locationContext:
      "Positioned in Westlands with convenient access to corporate offices, retail centres, international schools, and major arterial routes. Exact travel distances are confirmed during viewing.",
    image: "/brand/photography/properties/property_01_meridian.png",
    gallery: [
      {
        src: "/brand/photography/properties/property_01_meridian.png",
        alt: "The Meridian Residences exterior architectural facade in Westlands",
        caption: "Exterior — Contemporary facade & private balconies",
      },
      {
        src: "/brand/photography/curated/living_01.jpg",
        alt: "Open-plan sunlit living room",
        caption: "Living Room — Full-height daylight & clean timber lines",
      },
      {
        src: "/brand/photography/curated/kitchen_01.jpg",
        alt: "Modern fitted kitchen with island",
        caption: "Kitchen — Honed stone island & integrated cabinetry",
      },
      {
        src: "/brand/photography/curated/bedroom_01.jpg",
        alt: "Primary bedroom suite",
        caption: "Primary Suite — Generous glazing & ensuite flow",
      },
    ],
    agentSlug: "sarah-wanjiku",
    featured: true,
    isConceptPrototype: true,
  },
  {
    id: "hh-002",
    reference: "HH-002",
    slug: "olive-grove-villa-karen",
    title: "Olive Grove Villa",
    purpose: "sale",
    category: "Villa",
    status: "Available",
    priceKes: 68000000,
    pricePeriod: "total",
    area: "Karen",
    county: "Nairobi",
    bedrooms: 5,
    bathrooms: 5,
    floorAreaSqm: 420,
    plotSize: "0.5 Acre (Concept)",
    parkingSpaces: "Double garage + courtyard",
    furnishing: "Unfurnished",
    titleType: "Freehold / Leasehold to Confirm",
    utilityHighlights: ["Private Garden", "Pool & Terrace", "Staff Quarters"],
    architecturalSummary:
      "Five-bedroom standalone family villa in Karen designed around private landscaped gardens and indoor-outdoor entertaining.",
    description:
      "A spacious five-bedroom family villa concept set within a quiet landscaped compound in Karen. Designed for buyers who prioritize privacy, generous entertaining volumes, and seamless indoor-outdoor living away from high-density corridors.",
    features: [
      "Five bedrooms with ensuite bathrooms",
      "Expansive formal living and dining rooms",
      "Contemporary kitchen with separate pantry",
      "Landscaped private garden and outdoor terrace",
      "Private swimming pool concept",
      "Self-contained domestic staff accommodation and double garage",
    ],
    locationContext:
      "Located in Karen near established shopping hubs, hospitality venues, and international schools. Exact parcel address and road access are shared upon viewing confirmation.",
    image: "/brand/photography/properties/property_02.png",
    gallery: [
      {
        src: "/brand/photography/properties/property_02.png",
        alt: "Olive Grove Villa pool and garden facade in Karen",
        caption: "Exterior — Garden elevation & pool terrace",
      },
      {
        src: "/brand/photography/properties/interior_living_luxury.jpg",
        alt: "Sunlit travertine fireplace living room opening to garden",
        caption: "Living Room — Travertine & white oak indoor-outdoor flow",
      },
      {
        src: "/brand/photography/curated/kitchen_03.jpg",
        alt: "Bespoke family kitchen and entertaining counter",
        caption: "Kitchen — Custom millwork & natural light",
      },
      {
        src: "/brand/photography/curated/bedroom_03.jpg",
        alt: "Vaulted master bedroom suite",
        caption: "Primary Suite — Vaulted ceiling & serene garden outlook",
      },
    ],
    agentSlug: "sarah-wanjiku",
    featured: true,
    isConceptPrototype: true,
  },
  {
    id: "hh-003",
    reference: "HH-003",
    slug: "the-ivory-apartments-kilimani",
    title: "The Ivory Apartments",
    purpose: "rent",
    category: "Apartment",
    status: "Available",
    priceKes: 95000,
    pricePeriod: "month",
    serviceChargeKes: 10000,
    depositTerms: "2 months deposit + 1 month rent (to confirm)",
    area: "Kilimani",
    county: "Nairobi",
    bedrooms: 2,
    bathrooms: 2,
    floorAreaSqm: 110,
    parkingSpaces: "Parking to confirm",
    furnishing: "Unfurnished",
    titleType: "Residential Lease",
    utilityHighlights: ["Secure Entry", "Gym Access", "Clear Lease Terms"],
    architecturalSummary:
      "Bright two-bedroom Kilimani apartment tailored for professionals seeking transparent rental terms and established urban access.",
    description:
      "A polished two-bedroom rental concept for professionals, couples, or small households looking for a practical home in an established Nairobi neighbourhood, presented with clear rental terms and included building services.",
    features: [
      "Two bedrooms and two bathrooms",
      "Open-plan living and dining space",
      "Modern fitted kitchen",
      "Private balcony and dedicated laundry area",
      "Resident gym access and manned entry security",
      "Service charge, utility metering, and parking confirmed prior to lease",
    ],
    locationContext:
      "Central Kilimani setting close to dining, retail, healthcare, and business hubs.",
    image: "/brand/photography/properties/property_03.png",
    gallery: [
      {
        src: "/brand/photography/properties/property_03.png",
        alt: "The Ivory Apartments bright living room in Kilimani",
        caption: "Living Room — Natural light & open reception",
      },
      {
        src: "/brand/photography/curated/apartment_02.jpg",
        alt: "Contemporary residential exterior",
        caption: "Exterior — Modern urban architecture",
      },
      {
        src: "/brand/photography/curated/kitchen_04.jpg",
        alt: "Fitted apartment kitchen",
        caption: "Kitchen — Practical preparation & storage layout",
      },
      {
        src: "/brand/photography/curated/bedroom_02.jpg",
        alt: "Two-bedroom suite interior",
        caption: "Bedroom — Calm proportions & natural ventilation",
      },
    ],
    agentSlug: "grace-njeri",
    featured: true,
    isConceptPrototype: true,
  },
  {
    id: "hh-004",
    reference: "HH-004",
    slug: "cedar-park-townhouses-runda",
    title: "Cedar Park Townhouses",
    purpose: "sale",
    category: "Townhouse",
    status: "Available",
    priceKes: 42000000,
    pricePeriod: "total",
    serviceChargeKes: 25000,
    area: "Runda",
    county: "Nairobi",
    bedrooms: 4,
    bathrooms: 4,
    floorAreaSqm: 280,
    parkingSpaces: "2+ private bays",
    furnishing: "Unfurnished",
    titleType: "Gated Estate Leasehold / Sectional",
    utilityHighlights: ["Gated Estate", "Private Garden", "Rooftop Terrace"],
    architecturalSummary:
      "Four-bedroom Runda townhouse within a gated enclave featuring a private garden, family lounge, and rooftop terrace.",
    description:
      "A four-bedroom townhouse concept for families seeking a secure northern Nairobi setting, adaptable multi-level living spaces, and a private outdoor garden backed by structured estate management.",
    features: [
      "Four bedrooms and four bathrooms",
      "Dedicated family lounge and formal dining area",
      "Contemporary kitchen",
      "Private garden and rooftop terrace concept",
      "Secure resident and guest parking",
      "Estate security, service charge, and utility rules documented upfront",
    ],
    locationContext:
      "Situated in Runda with convenient links to northern Nairobi diplomatic hubs, schools, and retail.",
    image: "/brand/photography/properties/property_04.png",
    gallery: [
      {
        src: "/brand/photography/properties/property_04.png",
        alt: "Cedar Park Townhouses exterior in Runda",
        caption: "Exterior — Gated townhouse elevation",
      },
      {
        src: "/brand/photography/curated/living_04.jpg",
        alt: "Family lounge opening to garden courtyard",
        caption: "Family Lounge — Garden-facing living space",
      },
      {
        src: "/brand/photography/curated/kitchen_05.jpg",
        alt: "Contemporary family kitchen",
        caption: "Kitchen — Spacious island & dining connection",
      },
      {
        src: "/brand/photography/curated/bedroom_05.jpg",
        alt: "Master bedroom and bath suite",
        caption: "Primary Suite — Generous multi-level privacy",
      },
    ],
    agentSlug: "brian-otieno",
    featured: true,
    isConceptPrototype: true,
  },
  {
    id: "hh-005",
    reference: "HH-005",
    slug: "urban-nest-studios-kileleshwa",
    title: "Urban Nest Studios",
    purpose: "rent",
    category: "Apartment",
    status: "Available",
    priceKes: 65000,
    pricePeriod: "month",
    depositTerms: "1–2 months deposit (to confirm)",
    area: "Kileleshwa",
    county: "Nairobi",
    bedrooms: 1,
    bathrooms: 1,
    floorAreaSqm: 68,
    parkingSpaces: "1 bay (to confirm)",
    furnishing: "Furnished",
    titleType: "Furnished Residential Lease",
    utilityHighlights: ["Move-In Ready", "Rooftop Social", "Equipped Kitchen"],
    architecturalSummary:
      "Turnkey furnished one-bedroom residence in Kileleshwa designed for effortless corporate or solo professional living.",
    description:
      "A furnished one-bedroom rental concept designed around a straightforward move-in experience for a professional tenant, with itemized furniture, appliances, internet, and utility arrangements.",
    features: [
      "One bedroom and one bathroom",
      "Furnished living and dining space",
      "Equipped kitchen with appliances",
      "Laundry provision and resident gym",
      "Rooftop social lounge concept",
    ],
    locationContext:
      "Quiet residential pocket of Kileleshwa with quick links to Westlands, Kilimani, and central Nairobi.",
    image: "/brand/photography/properties/property_05.png",
    gallery: [
      {
        src: "/brand/photography/properties/property_05.png",
        alt: "Urban Nest Studios furnished interior in Kileleshwa",
        caption: "Living Area — Turnkey furnished reception",
      },
      {
        src: "/brand/photography/curated/living_05.jpg",
        alt: "Warm contemporary lounge seating",
        caption: "Lounge Detail — Warm lighting & timber finishes",
      },
      {
        src: "/brand/photography/curated/kitchen_06.jpg",
        alt: "Equipped kitchenette and dining",
        caption: "Kitchen — Integrated appliances & breakfast counter",
      },
      {
        src: "/brand/photography/curated/bedroom_06.jpg",
        alt: "Furnished one-bedroom suite",
        caption: "Bedroom — Move-in ready suite",
      },
    ],
    agentSlug: "grace-njeri",
    featured: false,
    isConceptPrototype: true,
  },
  {
    id: "hh-006",
    reference: "HH-006",
    slug: "the-exchange-offices-upper-hill",
    title: "The Exchange Offices",
    purpose: "lease",
    category: "Commercial",
    status: "Available",
    priceKes: 180000,
    pricePeriod: "month",
    serviceChargeKes: 32000,
    area: "Upper Hill",
    county: "Nairobi",
    floorAreaSqm: 185,
    parkingSpaces: "Parking bays to confirm",
    furnishing: "Semi-Fitted",
    titleType: "Commercial Lease",
    utilityHighlights: ["2 Meeting Rooms", "Glass Partitions", "Backup Power"],
    architecturalSummary:
      "185 m² semi-fitted commercial office suite in Upper Hill with reception, two glass-partitioned meeting rooms, and natural light.",
    description:
      "A modern office-suite concept for a growing professional firm seeking a presentable Upper Hill business address and flexible workspace, with transparent usable area, fit-out condition, and service-charge clarity.",
    features: [
      "Approximate 185 m² usable office suite",
      "Dedicated reception and open-plan work zone",
      "Two acoustic glass-partitioned meeting rooms",
      "Abundant natural daylight",
      "Controlled building access and backup power provisions",
    ],
    locationContext:
      "Positioned in Nairobi's Upper Hill commercial district near financial institutions, embassies, and professional services.",
    image: "/brand/photography/properties/property_06.png",
    gallery: [
      {
        src: "/brand/photography/properties/property_06.png",
        alt: "The Exchange Offices glass boardroom in Upper Hill",
        caption: "Boardroom — Glass-partitioned executive meeting suite",
      },
      {
        src: "/brand/photography/curated/office_02.jpg",
        alt: "Open-plan commercial workspace",
        caption: "Workspace — Flexible collaborative floor plate",
      },
      {
        src: "/brand/photography/curated/office_03.jpg",
        alt: "Private client reception and lounge",
        caption: "Reception — Client-facing arrival zone",
      },
      {
        src: "/brand/photography/curated/office_04.jpg",
        alt: "Executive office interior",
        caption: "Executive Suite — Natural daylight & acoustic glazing",
      },
    ],
    agentSlug: "kevin-mutua",
    featured: true,
    isConceptPrototype: true,
  },
  {
    id: "hh-007",
    reference: "HH-007",
    slug: "acacia-court-syokimau",
    title: "Acacia Court",
    purpose: "sale",
    category: "Maisonette",
    status: "Available",
    priceKes: 18900000,
    pricePeriod: "total",
    area: "Syokimau",
    county: "Machakos",
    bedrooms: 4,
    bathrooms: 3,
    floorAreaSqm: 230,
    parkingSpaces: "Private compound parking",
    furnishing: "Unfurnished",
    titleType: "Freehold / Leasehold to Verify",
    utilityHighlights: ["Private Compound", "DSQ Included", "Family Layout"],
    architecturalSummary:
      "Four-bedroom family maisonette in Syokimau offering a private compound, domestic staff quarter, and Nairobi commuter access.",
    description:
      "A four-bedroom maisonette concept with a practical family layout and private compound, positioned for buyers seeking generous space outside the urban core while retaining Nairobi highway and SGR corridor access.",
    features: [
      "Four bedrooms and three bathrooms",
      "Separate living and dining rooms",
      "Private walled compound and garden",
      "Domestic staff quarter (DSQ)",
      "In-compound parking",
    ],
    locationContext:
      "Located in Syokimau, Machakos County; road access, utilities, and title details are verified with the owner prior to offer.",
    image: "/brand/photography/properties/property_07.png",
    gallery: [
      {
        src: "/brand/photography/properties/property_07.png",
        alt: "Acacia Court four-bedroom maisonette in Syokimau",
        caption: "Exterior — Maisonette facade & private compound",
      },
      {
        src: "/brand/photography/curated/living_06.jpg",
        alt: "Family living and dining room",
        caption: "Living Room — Spacious ground-floor reception",
      },
      {
        src: "/brand/photography/curated/villa_04.jpg",
        alt: "Private garden and outdoor patio",
        caption: "Compound — Private outdoor family space",
      },
      {
        src: "/brand/photography/curated/bedroom_04.jpg",
        alt: "Upper-level family bedroom",
        caption: "Bedroom — Upper-floor family accommodation",
      },
    ],
    agentSlug: "brian-otieno",
    featured: false,
    isConceptPrototype: true,
  },
  {
    id: "hh-008",
    reference: "HH-008",
    slug: "greenridge-estate-plots-kikuyu",
    title: "Greenridge Estate Plots",
    purpose: "sale",
    category: "Land",
    status: "Available",
    priceKes: 4800000,
    pricePeriod: "total",
    area: "Kikuyu",
    county: "Kiambu",
    plotSize: "¼ Acre (Approx. 0.10 Ha)",
    titleType: "Freehold Title (Independent Search Recommended)",
    utilityHighlights: ["¼ Acre Parcel", "Serviced Concept", "Boundary Beacons"],
    architecturalSummary:
      "Quarter-acre residential land parcel in Kikuyu suited for custom homebuilding or long-term land banking with full due diligence.",
    description:
      "A residential land opportunity concept for buyers planning a future custom home or long-term land acquisition. Every live land listing states exact parcel reference, survey beacons, zoning, utilities, and tenure.",
    features: [
      "Quarter-acre residential parcel concept",
      "All-weather access road to be confirmed on site",
      "Water and electricity connection proximity to be verified",
      "Survey beacons and parcel boundaries checked",
      "Independent legal and Ministry of Lands search strongly recommended",
    ],
    locationContext:
      "Kikuyu, Kiambu County—with convenient access to Western Bypass corridors and local amenities.",
    image: "/brand/photography/properties/property_08.png",
    gallery: [
      {
        src: "/brand/photography/properties/property_08.png",
        alt: "Greenridge Estate Plots aerial view in Kikuyu",
        caption: "Aerial — Quarter-acre residential estate layout",
      },
      {
        src: "/brand/photography/curated/land_02.jpg",
        alt: "Green rolling landscape and surrounding corridor",
        caption: "Topography — Gently sloping red-soil terrain",
      },
      {
        src: "/brand/photography/curated/land_03.jpg",
        alt: "Open green hills and future build horizon",
        caption: "Surroundings — Low-density residential environment",
      },
    ],
    agentSlug: "kevin-mutua",
    featured: false,
    isConceptPrototype: true,
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}
