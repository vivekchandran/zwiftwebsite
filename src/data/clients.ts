// Client wordmarks are rendered as styled text badges (grayscale by default,
// colored on hover) so the marquee can scale to 100+ logos without depending on
// individual logo image assets. Swap in real logo images per client as they're
// received — the marquee component accepts either.
export interface ClientLogo {
  name: string;
  industry: string;
}

const industries = [
  "Corporate",
  "Healthcare",
  "Education",
  "Manufacturing",
  "Retail",
  "Hospitality",
  "Warehousing",
  "Residential",
  "Government",
  "Financial Services",
];

const namePartsIndia = [
  "Riverside", "Greenfield", "Precision", "Sunrise", "Cambridge", "Metro", "Horizon", "Coastal",
  "Summit", "Zenith", "Pioneer", "Meridian", "Crestline", "Silverline", "Bluewave", "Evergreen",
  "Northgate", "Southbridge", "Eastfield", "Westport", "Harborview", "Skyline", "Vantage", "Anchor",
  "Cornerstone", "Landmark", "Pinnacle", "Trident", "Nova", "Orion", "Atlas", "Vertex",
  "Falcon", "Emerald", "Cobalt", "Ivory", "Amber", "Granite", "Marble", "Cedar",
];

const namePartsSuffixIndia = [
  "Business Park", "Residency", "Manufacturing", "Hospital", "International School", "Mall",
  "Towers", "Enclave", "Industries", "Group", "Textiles", "Foods", "Motors", "Logistics",
  "Hospitality", "Realtors", "Constructions", "Pharma", "Plastics", "Electronics",
];

const namePartsSaudi = [
  "Al Faisal", "Al Noor", "Al Waha", "Al Rajhi", "Al Sharq", "Al Bayan", "Al Jazeera", "Al Rawda",
  "Riyadh", "Jeddah", "Dammam", "Al Khobar", "Al Madinah", "Najd", "Hejaz", "Tabuk",
];

const namePartsSuffixSaudi = [
  "Trading Group", "Holdings", "Contracting", "Real Estate", "Hospitality Group", "Retail Group",
  "Logistics", "Industries", "Investment Co.", "Development Co.",
];

function seededPick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

function generateClients(): ClientLogo[] {
  const list: ClientLogo[] = [];
  for (let i = 0; i < 70; i++) {
    list.push({
      name: `${seededPick(namePartsIndia, i)} ${seededPick(namePartsSuffixIndia, i + 7)}`,
      industry: seededPick(industries, i + 3),
    });
  }
  for (let i = 0; i < 35; i++) {
    list.push({
      name: `${seededPick(namePartsSaudi, i)} ${seededPick(namePartsSuffixSaudi, i + 5)}`,
      industry: seededPick(industries, i + 1),
    });
  }
  // De-duplicate while preserving order
  const seen = new Set<string>();
  return list.filter((c) => {
    if (seen.has(c.name)) return false;
    seen.add(c.name);
    return true;
  });
}

export const clientLogos: ClientLogo[] = generateClients();
