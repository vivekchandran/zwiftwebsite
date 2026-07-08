import type { LucideIcon } from "lucide-react";
import {
  Camera,
  Network,
  Wifi,
  Cable,
  KeyRound,
  Fingerprint,
  DoorOpen,
  Server,
  ShieldCheck,
  Building2,
  ScanEye,
  Wrench,
  ClipboardCheck,
  Search,
  ShieldAlert,
  Router,
} from "lucide-react";

export interface Solution {
  slug: string;
  name: string;
  icon: LucideIcon;
  category: "Surveillance" | "Networking" | "Access & Security" | "Infrastructure" | "Advisory";
  summary: string;
  details: string[];
}

export const solutions: Solution[] = [
  {
    slug: "ai-cctv-surveillance",
    name: "AI CCTV Surveillance",
    icon: ScanEye,
    category: "Surveillance",
    summary:
      "Intelligent camera systems that detect, classify and alert — turning raw footage into actionable information.",
    details: [
      "Perimeter intrusion and line-crossing detection",
      "People counting and heat-mapping for retail and hospitality",
      "License plate and facial recognition where permitted",
      "Central monitoring integration with existing control rooms",
    ],
  },
  {
    slug: "ip-cameras",
    name: "IP Cameras",
    icon: Camera,
    category: "Surveillance",
    summary:
      "Enterprise-grade IP camera deployments engineered around resolution, coverage and low-light performance.",
    details: [
      "Site-specific lens and placement engineering",
      "4K, PTZ, panoramic and thermal camera options",
      "NVR and cloud-hybrid recording architectures",
      "Bandwidth and storage sizing for long retention periods",
    ],
  },
  {
    slug: "enterprise-networking",
    name: "Enterprise Networking",
    icon: Network,
    category: "Networking",
    summary:
      "Resilient, segmented networks built to carry security, voice and business traffic without compromise.",
    details: [
      "LAN/WAN design and core-distribution-access architecture",
      "VLAN segmentation and redundant routing",
      "Switch stacking and high-availability uplinks",
      "Bandwidth planning for multi-site organisations",
    ],
  },
  {
    slug: "wifi-solutions",
    name: "WiFi Solutions",
    icon: Wifi,
    category: "Networking",
    summary:
      "Enterprise wireless coverage designed through RF site surveys, not guesswork.",
    details: [
      "Predictive and on-site RF surveys",
      "Seamless roaming across large campuses",
      "Guest, staff and IoT network isolation",
      "Centralised controller-based management",
    ],
  },
  {
    slug: "structured-cabling",
    name: "Structured Cabling",
    icon: Cable,
    category: "Infrastructure",
    summary:
      "Certified copper and fiber cabling systems designed for decades of reliable performance.",
    details: [
      "Cat6/Cat6A/Cat7 certified installations",
      "Testing, labelling and as-built documentation",
      "Compliance with TIA/EIA and international standards",
      "Manufacturer-backed warranty on cabling systems",
    ],
  },
  {
    slug: "fiber-optics",
    name: "Fiber Optics",
    icon: Router,
    category: "Infrastructure",
    summary:
      "Single-mode and multi-mode fiber backbones connecting buildings, floors and campuses.",
    details: [
      "OM3/OM4/OS2 fiber design and splicing",
      "OTDR testing and certification",
      "Long-haul inter-building and campus links",
      "Fiber-to-the-desk and data centre interconnects",
    ],
  },
  {
    slug: "access-control",
    name: "Access Control",
    icon: KeyRound,
    category: "Access & Security",
    summary:
      "Role-based physical access systems that govern who enters, where, and when.",
    details: [
      "Card, PIN, biometric and mobile credential access",
      "Multi-door, multi-floor and elevator integration",
      "Visitor management and time-attendance integration",
      "Anti-passback and interlocking for high-security zones",
    ],
  },
  {
    slug: "biometric-systems",
    name: "Biometric Systems",
    icon: Fingerprint,
    category: "Access & Security",
    summary:
      "Fingerprint, facial and multi-factor biometric verification for secure environments.",
    details: [
      "Fingerprint and facial recognition terminals",
      "Attendance and payroll system integration",
      "Contactless verification for high-traffic entries",
      "Encrypted biometric template storage",
    ],
  },
  {
    slug: "video-door-phones",
    name: "Video Door Phones",
    icon: DoorOpen,
    category: "Access & Security",
    summary:
      "Video intercom systems for residential communities, offices and gated premises.",
    details: [
      "Apartment and villa intercom networks",
      "Mobile app integration for remote answering",
      "Integration with gate barriers and access control",
      "Multi-tenant panel and master station configurations",
    ],
  },
  {
    slug: "data-center-cabling",
    name: "Data Center Cabling",
    icon: Server,
    category: "Infrastructure",
    summary:
      "High-density cabling and containment systems engineered for data centre uptime.",
    details: [
      "Hot/cold aisle containment planning",
      "High-density fiber and copper patching",
      "Structured pathways and cable management",
      "TIA-942 aligned design practices",
    ],
  },
  {
    slug: "server-rooms",
    name: "Server Rooms",
    icon: Building2,
    category: "Infrastructure",
    summary:
      "Purpose-built server room environments covering power, cooling, racks and access control.",
    details: [
      "Precision cooling and redundant power design",
      "Rack elevation planning and cable pathways",
      "Environmental monitoring and access control",
      "Fire suppression coordination with civil teams",
    ],
  },
  {
    slug: "network-racks",
    name: "Network Racks",
    icon: Server,
    category: "Infrastructure",
    summary:
      "Rack and enclosure systems for telecom rooms, MDF/IDFs and edge closets.",
    details: [
      "Open frame and enclosed cabinet options",
      "Vertical/horizontal cable management",
      "Power distribution unit (PDU) integration",
      "Labelling standards for long-term maintainability",
    ],
  },
  {
    slug: "firewall-deployment",
    name: "Firewall Deployment",
    icon: ShieldCheck,
    category: "Networking",
    summary:
      "Perimeter and internal firewall architectures that protect enterprise networks.",
    details: [
      "Next-generation firewall sizing and deployment",
      "Site-to-site and remote access VPN configuration",
      "Traffic segmentation and intrusion prevention policies",
      "High-availability firewall pairs for mission-critical sites",
    ],
  },
  {
    slug: "smart-office-solutions",
    name: "Smart Office Solutions",
    icon: Building2,
    category: "Advisory",
    summary:
      "Converged building technology — network, security and automation working as one system.",
    details: [
      "Unified network for AV, access control and IoT devices",
      "Meeting room and occupancy sensor integration",
      "Centralised management dashboards",
      "Scalable design for future floor expansions",
    ],
  },
  {
    slug: "video-analytics",
    name: "Video Analytics",
    icon: ScanEye,
    category: "Surveillance",
    summary:
      "Software-driven insight layered on top of existing or new camera infrastructure.",
    details: [
      "Queue management and footfall analytics",
      "PPE and safety compliance detection",
      "Anomaly and loitering detection",
      "Dashboard reporting for operations teams",
    ],
  },
  {
    slug: "preventive-maintenance",
    name: "Preventive Maintenance",
    icon: Wrench,
    category: "Advisory",
    summary:
      "Scheduled inspection programmes that catch faults before they become downtime.",
    details: [
      "Quarterly and monthly inspection schedules",
      "Firmware and system health checks",
      "Camera, cabling and rack condition audits",
      "Detailed maintenance reporting",
    ],
  },
  {
    slug: "annual-maintenance-contracts",
    name: "Annual Maintenance Contracts",
    icon: ClipboardCheck,
    category: "Advisory",
    summary:
      "Structured AMC plans that keep security and network infrastructure running at full readiness.",
    details: [
      "Comprehensive and non-comprehensive AMC tiers",
      "Guaranteed response and resolution SLAs",
      "Priority access to the 24×7 support desk",
      "Annual health reports and upgrade recommendations",
    ],
  },
  {
    slug: "site-survey",
    name: "Site Survey",
    icon: Search,
    category: "Advisory",
    summary:
      "On-ground technical assessment that grounds every proposal in real site conditions.",
    details: [
      "Coverage, connectivity and cabling path assessment",
      "RF survey for wireless deployments",
      "Risk and vulnerability walkthroughs",
      "Detailed survey report with recommendations",
    ],
  },
  {
    slug: "network-audits",
    name: "Network Audits",
    icon: ClipboardCheck,
    category: "Advisory",
    summary:
      "Independent review of existing network and security infrastructure against best practice.",
    details: [
      "Topology and configuration review",
      "Bandwidth utilisation and bottleneck analysis",
      "Security posture and vulnerability assessment",
      "Prioritised remediation roadmap",
    ],
  },
  {
    slug: "security-consultation",
    name: "Security Consultation",
    icon: ShieldAlert,
    category: "Advisory",
    summary:
      "Strategic advisory that aligns security investment with actual operational risk.",
    details: [
      "Risk assessment and threat modelling",
      "Technology roadmap and budget planning",
      "Standards and compliance alignment",
      "Vendor-neutral technology recommendations",
    ],
  },
];

export const solutionCategories = [
  "Surveillance",
  "Networking",
  "Access & Security",
  "Infrastructure",
  "Advisory",
] as const;
