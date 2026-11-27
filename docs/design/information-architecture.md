# Information Architecture & Sitemap — Haven & Hill Realty

## 1. Canonical Sitemap & Route Map

| Route | Purpose | Primary Conversion Action |
|---|---|---|
| `/` | Editorial brand introduction, integrated search entry, curated property collection, advisory positioning, neighborhood focus, insights, and private consultation CTA. | Explore properties / Book a consultation |
| `/properties` | Full active portfolio with URL-persisted faceted search (`purpose`, `category`, `location`, `minPrice`, `maxPrice`, `beds`, `sort`). | Filter & open property dossier |
| `/properties/[slug]` | Architectural story + sticky private dossier (gallery, KES/USD toggle, specs, utility/title strip, location context, assigned agent, pre-filled Viewing Request Form). | Request Private Viewing / Live WhatsApp Tour |
| `/buy` | Curated residential sales (`/properties?purpose=sale` view with tailored editorial intro). | Request viewing |
| `/rent` | Residential rentals with total monthly cost clarity (rent + service charge). | Arrange viewing |
| `/commercial` | Office & retail spaces (`/properties?purpose=lease` + floor plate/fit-out filters). | Submit Space Brief |
| `/land-investment` | Land & investment opportunities with mandatory due-diligence framing. | Request Information Pack |
| `/property-management` | Landlord service tiers, transparent fee benchmarks, tenant vetting rigor, and 2-step onboarding form. | Request Management Proposal |
| `/sell` | Seller advisory, appraisal methodology, buyer vetting, and 2-step Market Appraisal form. | Request Market Appraisal |
| `/neighborhoods/[slug]` | Nairobi enclave guides (Westlands, Karen, Kilimani, Runda, Kileleshwa, Upper Hill). | Explore enclave listings |
| `/about` | Company story, values, EARB compliance standards, and leadership. | Speak with our team |
| `/agents` & `/agents/[slug]` | Consultant directory & individual profiles showing coverage areas and assigned active listings. | Contact assigned advisor |
| `/contact` | Office address, hours, phone/WhatsApp routing, and general inquiry form. | Send inquiry |
| `/privacy` & `/terms` | Data protection (Kenyan Data Protection Act aligned) & agency terms. | — |

---

## 2. Homepage Narrative Sequence (Challenging the Generic Template)
Instead of `Hero -> About -> 3 Cards -> Testimonials -> CTA`, Haven & Hill uses an **Editorial Private Realty** cadence:
1. **Minimalist Site Shell (`Header`):** `logo-primary.svg` / `logo-light.svg`, 5 core links (*Properties, Neighborhoods, Services, Advisors, About*), `KES / USD` toggle, and one discreet *"Book Consultation"* action.
2. **Architectural Hero (`#202A25` + `cover_hero.png`):** Full-bleed twilight architectural frame with calm `Cormorant Garamond` headline (*"Find your place in the world."*), concise subcopy, and an anchored, quiet **Quick-Discovery Bar** (Buy / Rent / Commercial, Suburb, Type, Budget).
3. **Asymmetric Curated Collection (`#F4F0E8` Warm Ivory):** Lead `7/5` editorial spotlight (`HH-002 Olive Grove Villa, Karen` or `HH-001 The Meridian Residences, Westlands`) paired with a curated 2-up residential/commercial showcase—breaking uniform 3-column card walls.
4. **Nairobi Enclaves & Advisory (`#FFFFFF` Pure White):** Interactive neighborhood index (*Karen, Runda, Westlands, Kilimani, Upper Hill*) paired with Haven & Hill's 3-step acquisition/verification discipline (*Curated Brief -> Verified Inspection -> Transparent Handover*).
5. **Service Pillars & Landlord/Seller Split (`#202A25` Forest Green):** High-contrast dark chapter covering Residential, Commercial, Land, and Property Management with a dedicated owner/developer consultation path.
6. **Journal / Insights & Advisors Strip (`#F4F0E8` Warm Ivory):** 2–3 practical Nairobi market guides (e.g., *Ardhisasa & Title Due Diligence*, *Kilimani vs. Westlands Rental Yields*) + direct link to `/agents`.
7. **Structured Footer (`#202A25` Forest Green):** `logo-light.svg`, verified contact channels, office hours, EARB/compliance placeholder note, and legal links.
