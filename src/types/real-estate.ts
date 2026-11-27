export type CurrencyCode = "KES" | "USD" | "GBP";

export type PropertyPurpose = "sale" | "rent" | "lease";

export type PropertyCategory =
  | "Apartment"
  | "Villa"
  | "Townhouse"
  | "Maisonette"
  | "Commercial"
  | "Land";

export type PropertyStatus = "Available" | "Under Offer" | "Sold" | "Let";

export interface Property {
  id: string;
  reference: string;
  slug: string;
  title: string;
  purpose: PropertyPurpose;
  category: PropertyCategory;
  status: PropertyStatus;
  priceKes: number;
  pricePeriod: "total" | "month";
  serviceChargeKes?: number;
  depositTerms?: string;
  area: string;
  county: string;
  bedrooms?: number;
  bathrooms?: number;
  floorAreaSqm?: number;
  plotSize?: string;
  parkingSpaces?: string;
  furnishing?: string;
  titleType: string;
  utilityHighlights: string[];
  architecturalSummary: string;
  description: string;
  features: string[];
  locationContext: string;
  image: string;
  gallery: { src: string; alt: string; caption: string }[];
  agentSlug: string;
  featured?: boolean;
  isConceptPrototype: boolean;
}

export interface Agent {
  slug: string;
  name: string;
  initials: string;
  portraitUrl?: string;
  role: string;
  specialty: string;
  bio: string;
  coverageAreas: string[];
  phone: string;
  whatsapp: string;
  email: string;
  isConceptProfile: boolean;
}

export interface Neighborhood {
  slug: string;
  name: string;
  county: string;
  character: string;
  overview: string;
  coverImage: string;
  highlights: string[];
  typicalStock: string[];
}
