export interface BlogPost {
  slug: string;
  title: string;
  category: "Networking" | "CCTV" | "Cybersecurity" | "Physical Security" | "Smart Buildings" | "Enterprise Infrastructure";
  excerpt: string;
  content: string[];
  date: string;
  author: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "choosing-right-enterprise-wifi-design",
    title: "Why Enterprise WiFi Projects Fail Without a Proper RF Survey",
    category: "Networking",
    excerpt:
      "Most WiFi complaints trace back to a single missing step: a proper RF survey before access points are ever mounted.",
    content: [
      "Enterprise WiFi is judged not by the access points installed but by the experience at the farthest desk from the nearest one. Coverage maps built on floor plans alone routinely miss the building materials, interference sources and device density that determine real-world performance.",
      "A predictive survey gives a starting design. An on-site survey, conducted with the actual access point hardware, validates that design against real walls, furniture and equipment. Skipping this step is the single most common reason enterprise WiFi projects underperform after handover.",
      "At Zwift, every enterprise WiFi deployment begins with a site survey — not a proposal. That sequencing is deliberate: a design built on assumptions costs more to fix after installation than a survey costs to run before it.",
    ],
    date: "2026-05-12",
    author: "Zwift Engineering Team",
    readTime: "5 min read",
  },
  {
    slug: "ai-cctv-vs-traditional-surveillance",
    title: "AI-Enabled Surveillance: What It Actually Changes on the Ground",
    category: "CCTV",
    excerpt:
      "AI cameras don't just record — they interpret. Here's what that means for how security teams actually operate.",
    content: [
      "Traditional CCTV answers one question well: what happened after the fact. AI-enabled surveillance answers a different, more useful question: what is happening right now that needs attention.",
      "Line-crossing detection, loitering alerts and people-counting analytics shift surveillance from a passive archive to an active operational tool. For a facilities or security team managing dozens of cameras, this is the difference between reviewing hours of footage and receiving a single relevant alert.",
      "The technology is only as good as its deployment. Analytics tuned for a retail floor will generate false alerts on a factory perimeter. Getting value from AI surveillance starts with configuring it against the actual environment it's protecting.",
    ],
    date: "2026-04-02",
    author: "Zwift Engineering Team",
    readTime: "4 min read",
  },
  {
    slug: "structured-cabling-decades-not-years",
    title: "Structured Cabling: Designing for Decades, Not Years",
    category: "Enterprise Infrastructure",
    excerpt:
      "Cabling is the one part of your infrastructure you can't easily replace later. That makes the design decision worth getting right the first time.",
    content: [
      "Every other piece of network infrastructure — switches, access points, firewalls — gets replaced on a refresh cycle. Structured cabling is different. Once it's inside walls, ceilings and conduit, it stays for the life of the building.",
      "That reality should shape the design decision from day one: category of cable, pathway capacity, and documentation standards all need to account for requirements the building doesn't have yet.",
      "Certified installation and testing matter as much as the cable itself. A Cat6A run that fails certification testing is a liability disguised as an asset, and the cost of finding that out is always higher after the walls are closed.",
    ],
    date: "2026-02-18",
    author: "Zwift Engineering Team",
    readTime: "4 min read",
  },
  {
    slug: "access-control-beyond-locked-doors",
    title: "Access Control Is a Data System, Not Just a Locked Door",
    category: "Physical Security",
    excerpt:
      "Modern access control does more than restrict entry — it creates an auditable record of who was where, and when.",
    content: [
      "The value of an access control system isn't only in the doors it locks. It's in the record it creates: which credential opened which door, at what time, and whether that access was authorised.",
      "For regulated environments — hospitals, financial institutions, data centres — that audit trail is often the deciding factor in a compliance review, not the hardware itself.",
      "Designing access control well means mapping zones by actual risk, not by convenience, and integrating with visitor management and time-attendance systems so the data earns its keep across departments.",
    ],
    date: "2026-01-22",
    author: "Zwift Engineering Team",
    readTime: "5 min read",
  },
  {
    slug: "network-segmentation-security-basics",
    title: "Network Segmentation: The Cybersecurity Basic Most Networks Skip",
    category: "Cybersecurity",
    excerpt:
      "A flat network means one compromised device can reach everything. Segmentation is the fix most organisations already have the hardware to implement.",
    content: [
      "Most enterprise switches already support VLANs. Most firewalls already support zone-based policies. The gap between having this capability and actually using it is where a large share of network risk lives.",
      "Segmenting IoT devices, guest WiFi, surveillance systems and core business traffic into separate zones limits how far a single compromised device can reach — a camera on its own VLAN cannot be used as a stepping stone into finance systems.",
      "This is not a large capital project. It is a configuration and design exercise that pays for itself the first time it contains an incident instead of letting it spread.",
    ],
    date: "2025-12-10",
    author: "Zwift Engineering Team",
    readTime: "4 min read",
  },
  {
    slug: "smart-buildings-converged-infrastructure",
    title: "Smart Buildings Start with Converged Infrastructure, Not More Devices",
    category: "Smart Buildings",
    excerpt:
      "Adding sensors to a building doesn't make it smart. Connecting them onto infrastructure designed to carry them does.",
    content: [
      "Smart building initiatives often begin with a list of devices — occupancy sensors, smart lighting, meeting room panels — without a plan for the network that will carry all of them reliably.",
      "Converged infrastructure means a single, well-segmented network designed with enough capacity and redundancy to support security, IoT and business systems together, rather than three separate ad-hoc networks competing for the same switch ports.",
      "The building that feels 'smart' to occupants is usually the one where the underlying network was designed first, and the devices were selected to fit it — not the other way around.",
    ],
    date: "2025-11-05",
    author: "Zwift Engineering Team",
    readTime: "5 min read",
  },
];

export const blogCategories = [
  "Networking",
  "CCTV",
  "Cybersecurity",
  "Physical Security",
  "Smart Buildings",
  "Enterprise Infrastructure",
] as const;
