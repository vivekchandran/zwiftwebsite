export interface Project {
  slug: string;
  title: string;
  client: string;
  location: string;
  industry: string;
  category: "Corporate" | "Residential" | "Industrial" | "Healthcare" | "Education" | "Retail";
  services: string[];
  year: number;
  description: string;
  challenge: string;
  solution: string;
  implementation: string;
  outcome: string;
  technologies: string[];
  image: string;
  gallery: string[];
}

export const projects: Project[] = [
  {
    slug: "riverside-business-park-trivandrum",
    title: "Enterprise Network & Surveillance Upgrade",
    client: "Riverside Business Park",
    location: "Trivandrum, Kerala",
    industry: "Corporate",
    category: "Corporate",
    services: ["Structured Cabling", "Enterprise Networking", "AI CCTV Surveillance"],
    year: 2024,
    description:
      "A campus-wide network and surveillance overhaul across a 6-building IT park housing over 40 tenant companies.",
    challenge:
      "Riverside's ageing network could not support growing tenant bandwidth demands, and its analog CCTV system left blind spots across common areas and parking.",
    solution:
      "We designed a segmented fiber backbone connecting all six buildings to a central data centre, paired with an AI-enabled IP camera network covering every entry point, lobby and parking level.",
    implementation:
      "Deployment was phased building-by-building over 14 weeks to avoid disrupting tenant operations, with cabling completed after hours and cut-overs scheduled on weekends.",
    outcome:
      "Tenant-reported network complaints dropped to near zero, and the property management team gained centralised visibility across the entire campus from a single control room.",
    technologies: ["Cisco switching", "Single-mode fiber", "AI-enabled IP cameras", "Central NVR cluster"],
    image: "/images/projects/corporate-1.svg",
    gallery: ["/images/projects/corporate-1.svg"],
  },
  {
    slug: "greenfield-residency-kochi",
    title: "Gated Community Security Infrastructure",
    client: "Greenfield Residency",
    location: "Kochi, Kerala",
    industry: "Residential",
    category: "Residential",
    services: ["Video Door Phones", "Access Control", "AI CCTV Surveillance"],
    year: 2023,
    description:
      "End-to-end security infrastructure for a 340-unit residential community, including gate automation and per-villa video intercoms.",
    challenge:
      "The developer needed a unified security system spanning boom barriers, visitor management and in-home intercoms before handover to residents.",
    solution:
      "We deployed a video door phone network integrated with mobile apps, RFID-based vehicle access at all gates, and perimeter surveillance with night-vision coverage.",
    implementation:
      "Infrastructure was installed in parallel with civil handover across 6 phases, with each phase tested and commissioned independently.",
    outcome:
      "Residents can answer their door and manage visitor access remotely, while the community management office maintains full perimeter and common-area visibility.",
    technologies: ["IP video door phones", "RFID vehicle access", "Boom barriers", "Night-vision IP cameras"],
    image: "/images/projects/residential-1.svg",
    gallery: ["/images/projects/residential-1.svg"],
  },
  {
    slug: "precision-tools-manufacturing-bangalore",
    title: "Factory Floor Network & Perimeter Security",
    client: "Precision Tools Manufacturing",
    location: "Bangalore, Karnataka",
    industry: "Manufacturing",
    category: "Industrial",
    services: ["Industrial Networking", "Video Analytics", "Access Control"],
    year: 2024,
    description:
      "Rugged networking and surveillance infrastructure across a 4-acre precision components manufacturing facility.",
    challenge:
      "Heat, vibration and electromagnetic interference on the shop floor had caused repeated failures of the client's previous network installation.",
    solution:
      "We specified industrial-grade switches and enclosures rated for the factory environment, combined with PPE compliance analytics on the shop floor and access-controlled tool rooms.",
    implementation:
      "Cabling was routed through protective conduit along existing structural pathways, with switches housed in sealed, vibration-dampened enclosures.",
    outcome:
      "The client reports zero network downtime since commissioning, and safety compliance reporting is now automated rather than manually logged.",
    technologies: ["Industrial Ethernet switches", "PPE detection analytics", "Biometric access control"],
    image: "/images/projects/industrial-1.svg",
    gallery: ["/images/projects/industrial-1.svg"],
  },
  {
    slug: "sunrise-multispecialty-hospital-trivandrum",
    title: "Hospital-Wide Surveillance & Access Control",
    client: "Sunrise Multispecialty Hospital",
    location: "Trivandrum, Kerala",
    industry: "Healthcare",
    category: "Healthcare",
    services: ["AI CCTV Surveillance", "Access Control", "Enterprise Networking"],
    year: 2023,
    description:
      "A 24×7 monitored surveillance and access control deployment across a 150-bed multi-specialty hospital.",
    challenge:
      "The hospital required continuous surveillance across critical care areas without disrupting sensitive clinical operations, alongside restricted access to pharmacy and NICU zones.",
    solution:
      "We deployed redundant network paths to critical care areas, biometric access restricting entry to sensitive zones, and a centrally monitored camera network with 90-day retention.",
    implementation:
      "Work was scheduled in coordination with hospital administration to install infrastructure ward-by-ward with zero disruption to patient care.",
    outcome:
      "The hospital passed its accreditation security audit on first review, citing the access control and surveillance systems as a key strength.",
    technologies: ["Redundant core switching", "Biometric access control", "Long-retention NVR storage"],
    image: "/images/projects/healthcare-1.svg",
    gallery: ["/images/projects/healthcare-1.svg"],
  },
  {
    slug: "cambridge-international-school-kochi",
    title: "Campus WiFi & Perimeter Surveillance",
    client: "Cambridge International School",
    location: "Kochi, Kerala",
    industry: "Education",
    category: "Education",
    services: ["WiFi Solutions", "AI CCTV Surveillance", "Structured Cabling"],
    year: 2022,
    description:
      "Campus-wide wireless connectivity and perimeter security for a K-12 school with over 2,000 students.",
    challenge:
      "The school needed reliable WiFi across classrooms and outdoor areas for its digital learning programme, along with perimeter surveillance to secure the open campus.",
    solution:
      "A predictive RF survey guided controller-based access point placement for full-campus roaming, paired with perimeter cameras covering all boundary walls and gates.",
    implementation:
      "Installation was completed during school holidays to avoid any disruption to the academic calendar.",
    outcome:
      "The school reports seamless connectivity across every classroom and improved parent confidence following the security upgrade.",
    technologies: ["Controller-based WiFi", "Perimeter IP cameras", "Structured cabling"],
    image: "/images/projects/education-1.svg",
    gallery: ["/images/projects/education-1.svg"],
  },
  {
    slug: "metro-lifestyle-mall-riyadh",
    title: "Retail Surveillance & Footfall Analytics",
    client: "Metro Lifestyle Mall",
    location: "Riyadh, Saudi Arabia",
    industry: "Retail",
    category: "Retail",
    services: ["AI CCTV Surveillance", "Video Analytics", "Enterprise Networking"],
    year: 2024,
    description:
      "Mall-wide surveillance and footfall analytics deployment across common areas, parking and tenant corridors.",
    challenge:
      "Mall management needed accurate footfall data for tenant leasing decisions and stronger loss-prevention coverage across common areas.",
    solution:
      "We installed a dense IP camera network with people-counting analytics feeding a management dashboard, alongside a resilient backbone network connecting all levels.",
    implementation:
      "Deployment was phased across mall operating hours with all cabling and camera work completed overnight.",
    outcome:
      "Mall management now has real-time footfall data by zone and time of day, directly informing tenant mix and marketing decisions.",
    technologies: ["People-counting analytics", "IP camera network", "Redundant core network"],
    image: "/images/projects/retail-1.svg",
    gallery: ["/images/projects/retail-1.svg"],
  },
];

export const projectCategories = [
  "Corporate",
  "Residential",
  "Industrial",
  "Healthcare",
  "Education",
  "Retail",
] as const;
