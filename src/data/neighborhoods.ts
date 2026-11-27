import { Neighborhood } from "@/types/real-estate";

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    slug: "westlands",
    name: "Westlands",
    county: "Nairobi",
    character: "Cosmopolitan Urban & Commercial Core",
    coverImage: "/brand/photography/properties/property_01_meridian.png",
    overview:
      "One of Nairobi's most connected residential and corporate hubs, balancing modern high-rise apartments with multinational offices, dining, and expressway access.",
    highlights: [
      "Strong executive rental demand",
      "Modern apartment complexes with backup power & gyms",
      "Direct access to Ring Road & Nairobi Expressway",
    ],
    typicalStock: ["2–3 Bed Apartments", "Penthouses", "Grade A Offices"],
  },
  {
    slug: "karen",
    name: "Karen",
    county: "Nairobi",
    character: "Leafy Sanctuary & Half-Acre Estates",
    coverImage: "/brand/photography/locations/enclave_karen.jpg",
    overview:
      "Renowned for mature indigenous canopy, half-acre and full-acre compounds, international schools, and quiet residential privacy.",
    highlights: [
      "Low-density standalone villas & gated compounds",
      "Proximity to international schools & equestrian clubs",
      "High capital-preservation appeal for families & diaspora",
    ],
    typicalStock: ["4–6 Bed Villas", "Gated Estates", "Residential Land"],
  },
  {
    slug: "kilimani",
    name: "Kilimani",
    county: "Nairobi",
    character: "Established Mixed-Use Neighbourhood",
    coverImage: "/brand/photography/properties/property_03.png",
    overview:
      "A vibrant residential district popular with professionals and buy-to-let investors for its proximity to CBD, Upper Hill, and Westlands.",
    highlights: [
      "Walkable access to cafes, clinics, and retail",
      "Consistent tenant absorption for 1–3 bed apartments",
      "Diverse architectural stock",
    ],
    typicalStock: ["1–3 Bed Apartments", "Furnished Units"],
  },
  {
    slug: "runda",
    name: "Runda",
    county: "Nairobi",
    character: "Diplomatic Enclave & Gated Townhouses",
    coverImage: "/brand/photography/properties/property_04.png",
    overview:
      "Northern Nairobi's premier diplomatic and executive address, prized for quiet tree-lined avenues, security, and proximity to UN/Gigiri.",
    highlights: [
      "Minutes from UN Gigiri & diplomatic missions",
      "Strict estate security & generous plot proportions",
      "Strong long-term expatriate & family demand",
    ],
    typicalStock: ["4–5 Bed Townhouses", "Standalone Residences"],
  },
  {
    slug: "upper-hill",
    name: "Upper Hill",
    county: "Nairobi",
    character: "Financial & Corporate District",
    coverImage: "/brand/photography/properties/property_06.png",
    overview:
      "Nairobi's dedicated commercial skyline housing banks, insurers, law firms, and embassies in modern office towers.",
    highlights: [
      "Grade A & B fitted commercial suites",
      "Central access to CBD and Southern Bypass",
      "High-visibility corporate addresses",
    ],
    typicalStock: ["Commercial Office Suites", "Whole-Floor Plates"],
  },
  {
    slug: "syokimau-kikuyu",
    name: "Syokimau & Kikuyu",
    county: "Machakos / Kiambu",
    character: "Space-Focused Growth Corridors",
    coverImage: "/brand/photography/properties/property_07.png",
    overview:
      "Emerging metropolitan corridors offering larger family maisonettes and serviced ¼-acre residential plots at accessible entry points.",
    highlights: [
      "Larger family footprints & private compounds",
      "Expressway, SGR & Western Bypass connectivity",
      "Requires strict title, beacon & utility verification",
    ],
    typicalStock: ["4-Bed Maisonettes", "¼-Acre Residential Plots"],
  },
];
