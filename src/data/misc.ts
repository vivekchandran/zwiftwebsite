import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  PackageCheck,
  Headset,
  Settings2,
  Briefcase,
  Wrench,
  Zap,
  Handshake,
} from "lucide-react";

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "1500+", label: "Projects Delivered" },
  { value: "700+", label: "Business Clients" },
  { value: "4", label: "Locations" },
  { value: "24×7", label: "Technical Support" },
  { value: "98%", label: "Client Retention" },
];

export interface WhyChoosePoint {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const whyChooseUs: WhyChoosePoint[] = [
  {
    icon: BadgeCheck,
    title: "Certified Engineers",
    description: "Manufacturer-certified engineers design and deploy every project, not subcontracted labour.",
  },
  {
    icon: PackageCheck,
    title: "Premium Products",
    description: "We partner with established manufacturers, not unverified low-cost alternatives.",
  },
  {
    icon: Headset,
    title: "Dedicated Support",
    description: "A named support contact and technical desk available around the clock.",
  },
  {
    icon: Settings2,
    title: "Customised Solutions",
    description: "Every design starts from your site and risk profile, not a standard package.",
  },
  {
    icon: Briefcase,
    title: "Enterprise Experience",
    description: "Fifteen years delivering infrastructure for corporates, hospitals and institutions.",
  },
  {
    icon: Wrench,
    title: "Preventive Maintenance",
    description: "Scheduled inspections that catch issues before they cause downtime.",
  },
  {
    icon: Zap,
    title: "Quick Response",
    description: "Defined SLAs and a regional engineer network for fast on-site attendance.",
  },
  {
    icon: Handshake,
    title: "Reliable Partnerships",
    description: "Clients who signed on a decade ago remain clients today.",
  },
];

export interface JobOpening {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export const jobOpenings: JobOpening[] = [
  {
    title: "Network Engineer",
    department: "Engineering",
    location: "Kochi, Kerala",
    type: "Full-time",
    description:
      "Design and deploy enterprise LAN/WAN, WiFi and firewall infrastructure for corporate and institutional clients.",
  },
  {
    title: "CCTV & Security Systems Engineer",
    department: "Engineering",
    location: "Trivandrum, Kerala",
    type: "Full-time",
    description:
      "Install and commission IP surveillance, access control and video analytics systems across client sites.",
  },
  {
    title: "AMC & Support Engineer",
    department: "Technical Support",
    location: "Bangalore, Karnataka",
    type: "Full-time",
    description:
      "Deliver preventive maintenance visits and respond to support tickets for clients on active AMC contracts.",
  },
  {
    title: "Project Manager — Infrastructure",
    department: "Project Management",
    location: "Riyadh, Saudi Arabia",
    type: "Full-time",
    description:
      "Own delivery of multi-site networking and security projects from site survey through commissioning.",
  },
  {
    title: "Pre-Sales Solutions Consultant",
    department: "Sales",
    location: "Kochi, Kerala",
    type: "Full-time",
    description:
      "Translate client requirements into technical proposals spanning networking, surveillance and access control.",
  },
];
