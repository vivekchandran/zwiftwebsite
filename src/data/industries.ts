import type { LucideIcon } from "lucide-react";
import {
  Building2,
  HeartPulse,
  GraduationCap,
  Factory,
  ShoppingBag,
  UtensilsCrossed,
  Warehouse,
  Home,
  Landmark,
  BadgeDollarSign,
} from "lucide-react";

export interface Industry {
  slug: string;
  name: string;
  icon: LucideIcon;
  description: string;
  needs: string[];
}

export const industries: Industry[] = [
  {
    slug: "corporate",
    name: "Corporate Offices",
    icon: Building2,
    description:
      "Enterprise networking, access control and surveillance for headquarters, regional offices and business parks.",
    needs: ["Structured cabling", "Enterprise WiFi", "Access control", "AMC support"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    description:
      "Always-on network and surveillance infrastructure for hospitals and clinics where uptime is non-negotiable.",
    needs: ["24×7 monitoring", "Redundant networking", "Access control", "Preventive maintenance"],
  },
  {
    slug: "education",
    name: "Education",
    icon: GraduationCap,
    description:
      "Campus-wide security and connectivity for schools, colleges and universities.",
    needs: ["Campus WiFi", "Perimeter surveillance", "Visitor management", "Structured cabling"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    description:
      "Rugged surveillance and networking for factory floors, warehouses and production lines.",
    needs: ["Industrial networking", "Perimeter security", "Video analytics", "AMC support"],
  },
  {
    slug: "retail",
    name: "Retail",
    icon: ShoppingBag,
    description:
      "Loss prevention, footfall analytics and reliable connectivity across single and multi-outlet retail chains.",
    needs: ["IP surveillance", "People counting", "POS network integration", "Central monitoring"],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    icon: UtensilsCrossed,
    description:
      "Guest-ready networking and discreet security for hotels, resorts and restaurants.",
    needs: ["Guest WiFi", "Access control", "Surveillance", "Video door phones"],
  },
  {
    slug: "warehousing",
    name: "Warehousing & Logistics",
    icon: Warehouse,
    description:
      "Wide-area coverage and rugged infrastructure for warehouses, yards and distribution centres.",
    needs: ["Long-range surveillance", "Industrial WiFi", "Access control", "Perimeter fencing integration"],
  },
  {
    slug: "residential",
    name: "Residential Communities",
    icon: Home,
    description:
      "Gated community and apartment security — from entry gates to individual villas.",
    needs: ["Video door phones", "Boom barriers", "Community surveillance", "Visitor management"],
  },
  {
    slug: "government",
    name: "Government",
    icon: Landmark,
    description:
      "Compliance-driven security and networking infrastructure for government and public sector premises.",
    needs: ["Access control", "Surveillance", "Network audits", "Security consultation"],
  },
  {
    slug: "financial-institutions",
    name: "Financial Institutions",
    icon: BadgeDollarSign,
    description:
      "High-assurance security systems for banks, NBFCs and financial services offices.",
    needs: ["Vault surveillance", "Biometric access", "Firewall deployment", "24×7 monitoring"],
  },
];
