/**
 * Configurable public catalog data (development placeholders).
 * Replace with MySQL database queries via Prisma in Phase 05.
 * No fabricated business statistics, fake testimonials, or unverified claims.
 */

export interface ServiceDetail {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  enabled: boolean;
  highlights: string[];
  idealFor: string[];
  workflow: string[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: "residential",
    title: "Residential Solar Systems",
    eyebrow: "Home Energy",
    summary:
      "Clean, quiet rooftop solar arrays engineered around your household electricity consumption, roof geometry, and future energy needs.",
    enabled: true,
    highlights: [
      "Custom array layout after rooftop shading assessment",
      "Clean conduit routing and weather-sealed mounting hardware",
      "Support for on-grid, off-grid, and hybrid inverter options",
      "Documented commissioning report and warranty records",
    ],
    idealFor: ["Single-family homes", "Two-storey residences", "Villas & apartments with rooftop access"],
    workflow: ["Electricity bill review", "Site inspection", "System proposal & quotation", "Installation & commissioning"],
  },
  {
    slug: "commercial",
    title: "Commercial Solar Solutions",
    eyebrow: "Business Energy",
    summary:
      "Scalable rooftop installations designed for offices, retail spaces, schools, clinics, and hospitality properties seeking long-term energy predictability.",
    enabled: true,
    highlights: [
      "Load-profile analysis matching daytime commercial demand",
      "Engineered three-phase inverter synchronization",
      "Minimal disruption scheduling during installation",
      "Optional annual maintenance contracts (AMC)",
    ],
    idealFor: ["Offices & showrooms", "Hotels & guesthouses", "Schools & healthcare clinics"],
    workflow: ["Load & tariff assessment", "Structural roof review", "Commercial quotation", "Scheduled installation & handover"],
  },
  {
    slug: "industrial",
    title: "Industrial Solar Installations",
    eyebrow: "Industrial Scale",
    summary:
      "High-capacity rooftop and ground-mount solar engineering built with rigorous electrical safety, protection switchgear, and lifecycle maintenance.",
    enabled: true,
    highlights: [
      "Engineering design for large-span steel and concrete roofs",
      "Protection devices, earthing, and surge suppression",
      "Phased commissioning and monitoring handoff",
      "Dedicated preventive inspection schedules",
    ],
    idealFor: ["Factories & warehouses", "Cold storage facilities", "Agricultural processing plants"],
    workflow: ["Technical feasibility study", "Engineering drawings & BOQ", "Project scheduling", "Commissioning & AMC"],
  },
  {
    slug: "on-grid",
    title: "On-Grid Solar Systems",
    eyebrow: "System Architecture",
    summary:
      "Grid-tied solar systems that supply your property directly during daylight hours and export surplus generation to the national electricity grid.",
    enabled: true,
    highlights: [
      "Lower upfront cost with no battery bank required",
      "Direct daytime self-consumption of solar energy",
      "Compatible with Sri Lankan utility interconnection schemes",
      "Compact wall-mounted string or micro-inverter design",
    ],
    idealFor: ["Properties with stable grid supply", "Daytime-heavy electricity usage", "Fastest indicative investment recovery"],
    workflow: ["Consumption review", "Roof inspection", "Utility interconnection prep", "Installation & testing"],
  },
  {
    slug: "off-grid",
    title: "Off-Grid Solar Systems",
    eyebrow: "System Architecture",
    summary:
      "Self-contained solar energy systems paired with dedicated battery storage to deliver independent electricity where grid access is unavailable or unreliable.",
    enabled: true,
    highlights: [
      "Independent generation and battery energy storage",
      "Custom sizing based on essential load autonomy",
      "Robust charge controller and inverter protection",
      "Expandable battery capacity as demand grows",
    ],
    idealFor: ["Remote estates & cabins", "Agricultural pump/site loads", "Locations with limited grid access"],
    workflow: ["Essential load audit", "Autonomy & battery sizing", "System installation", "Load testing & training"],
  },
  {
    slug: "hybrid",
    title: "Hybrid Solar Systems",
    eyebrow: "System Architecture",
    summary:
      "Combines solar generation, lithium battery backup, and national grid connectivity in one intelligent system for energy continuity during outages.",
    enabled: true,
    highlights: [
      "Uninterrupted switchover for critical circuits during power cuts",
      "Smart charging from solar surplus or grid when configured",
      "Compatible with grid export where approved",
      "Expandable storage architecture",
    ],
    idealFor: ["Homes & offices needing backup power", "Critical IT & medical equipment", "Properties preparing for future EV loads"],
    workflow: ["Critical load mapping", "Inverter & battery selection", "Backup DB integration", "Commissioning & failover test"],
  },
  {
    slug: "maintenance",
    title: "Solar Maintenance & Inspection",
    eyebrow: "After-Sales Care",
    summary:
      "Structured preventive maintenance, fault diagnosis, inverter troubleshooting, and annual maintenance contracts to protect system reliability and safety.",
    enabled: true,
    highlights: [
      "Visual & electrical inspection of panels, strings, and isolators",
      "Inverter status, firmware, and error-log diagnostics",
      "Battery health and terminal inspection (for storage systems)",
      "Written service report with before-and-after documentation",
    ],
    idealFor: ["Existing residential solar owners", "Commercial rooftop arrays", "Systems showing reduced output or fault alerts"],
    workflow: ["Service request", "Technician dispatch", "Inspection & checklist", "Completion report"],
  },
  {
    slug: "panel-cleaning",
    title: "Solar Panel Cleaning",
    eyebrow: "Panel Care",
    summary:
      "Gentle, non-abrasive solar panel cleaning tailored to remove environmental dust, bird droppings, and salt-air residue without damaging panel glass.",
    enabled: true,
    highlights: [
      "Soft-brush & purified water cleaning approach",
      "Zero harsh chemicals or abrasive pads",
      "Safe rooftop access and harness practices",
      "Optional recurring cleaning schedules",
    ],
    idealFor: ["Coastal & dusty urban roofs", "Low-tilt commercial arrays", "Seasonal maintenance before peak sun months"],
    workflow: ["Slot booking", "Safety setup", "Gentle cleaning", "Post-clean visual check"],
  },
];

export interface ProductItem {
  id: string;
  category: "panels" | "inverters" | "batteries";
  name: string;
  brand: string;
  rating: string;
  warrantyNote: string;
  summary: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "panel-mono-550",
    category: "panels",
    name: "Monocrystalline Solar Module (Placeholder)",
    brand: "Tier-1 Brand (Confirm)",
    rating: "550 Wp",
    warrantyNote: "Confirm manufacturer warranty",
    summary: "High-efficiency monocrystalline module suitable for residential and commercial pitched roofs.",
  },
  {
    id: "panel-bifacial-580",
    category: "panels",
    name: "N-Type Bifacial Solar Module (Placeholder)",
    brand: "Tier-1 Brand (Confirm)",
    rating: "580 Wp",
    warrantyNote: "Confirm manufacturer warranty",
    summary: "Dual-glass module engineered for durability and commercial flat/industrial roof arrays.",
  },
  {
    id: "inv-ongrid-5kw",
    category: "inverters",
    name: "Grid-Tie String Inverter (Placeholder)",
    brand: "Approved Brand (Confirm)",
    rating: "5 kW Single-Phase",
    warrantyNote: "Confirm warranty terms",
    summary: "Compact MPPT string inverter with monitoring interface for residential on-grid installations.",
  },
  {
    id: "inv-hybrid-8kw",
    category: "inverters",
    name: "Hybrid Inverter (Placeholder)",
    brand: "Approved Brand (Confirm)",
    rating: "8 kW",
    warrantyNote: "Confirm warranty terms",
    summary: "Supports solar PV, lithium battery storage, and grid interaction with backup load output.",
  },
  {
    id: "bat-lfp-5kwh",
    category: "batteries",
    name: "LiFePO4 Wall-Mount Battery (Placeholder)",
    brand: "Approved Brand (Confirm)",
    rating: "5.12 kWh",
    warrantyNote: "Confirm cycle & year warranty",
    summary: "Lithium iron phosphate storage module for hybrid and off-grid backup applications.",
  },
  {
    id: "bat-lfp-10kwh",
    category: "batteries",
    name: "Modular LiFePO4 Battery Stack (Placeholder)",
    brand: "Approved Brand (Confirm)",
    rating: "10.24 kWh",
    warrantyNote: "Confirm cycle & year warranty",
    summary: "Expandable energy storage unit designed for larger residential or office backup demands.",
  },
];

export interface SolarPackage {
  slug: string;
  name: string;
  systemType: "On-Grid" | "Hybrid" | "Off-Grid";
  capacity: string;
  target: string;
  priceLabel: string;
  features: string[];
}

export const SOLAR_PACKAGES: SolarPackage[] = [
  {
    slug: "home-starter-3kw",
    name: "Residential Starter (Sample)",
    systemType: "On-Grid",
    capacity: "3 kWp",
    target: "Small to medium households",
    priceLabel: "Request Quotation",
    features: ["Rooftop solar array", "Grid-tie inverter", "Mounting rails & protection", "Commissioning report"],
  },
  {
    slug: "home-hybrid-5kw",
    name: "Residential Backup (Sample)",
    systemType: "Hybrid",
    capacity: "5 kWp + 5 kWh Battery",
    target: "Homes needing outage backup",
    priceLabel: "Request Quotation",
    features: ["Rooftop solar array", "Hybrid inverter", "LiFePO4 battery module", "Critical-load changeover"],
  },
  {
    slug: "commercial-10kw",
    name: "Commercial Entry (Sample)",
    systemType: "On-Grid",
    capacity: "10 kWp",
    target: "Offices, shops & clinics",
    priceLabel: "Request Quotation",
    features: ["Three-phase inverter", "Commercial roof mounting", "DC/AC surge protection", "Optional AMC plan"],
  },
];

export interface ProjectSample {
  slug: string;
  title: string;
  location: string;
  propertyType: string;
  systemType: string;
  capacity: string;
  summary: string;
  scope: string[];
}

export const SAMPLE_PROJECTS: ProjectSample[] = [
  {
    slug: "colombo-residential-5kw-hybrid",
    title: "Sample Residential Hybrid Installation",
    location: "Colombo District (Sample Entry)",
    propertyType: "Residential",
    systemType: "Hybrid",
    capacity: "5 kWp",
    summary:
      "Placeholder project card demonstrating the gallery layout. Replace with verified client installation photography and approved project specs.",
    scope: ["Site shading assessment", "Rooftop array mounting", "Hybrid inverter & backup DB", "Final commissioning"],
  },
  {
    slug: "kandy-commercial-15kw-ongrid",
    title: "Sample Commercial Rooftop Array",
    location: "Kandy District (Sample Entry)",
    propertyType: "Commercial",
    systemType: "On-Grid",
    capacity: "15 kWp",
    summary:
      "Placeholder commercial entry showing how completed systems, capacity, and location details appear once published from the Admin Dashboard.",
    scope: ["Load profile review", "Three-phase inverter setup", "Cable tray & safety signage", "Client handover"],
  },
  {
    slug: "gampaha-maintenance-program",
    title: "Sample Preventive Maintenance Service",
    location: "Gampaha District (Sample Entry)",
    propertyType: "Industrial",
    systemType: "Maintenance",
    capacity: "50 kWp",
    summary:
      "Placeholder maintenance showcase representing scheduled cleaning, electrical inspection, and documented service reporting.",
    scope: ["Panel dust cleaning", "Isolator & earthing check", "Inverter diagnostics", "Written service report"],
  },
];

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Systems",
    question: "What is the difference between On-Grid, Off-Grid, and Hybrid solar?",
    answer:
      "On-Grid systems connect directly to the national electricity grid without batteries. Off-Grid systems operate independently using battery storage. Hybrid systems combine solar panels, batteries for backup during outages, and grid connectivity.",
  },
  {
    id: "faq-2",
    category: "Calculator",
    question: "Are the Solar Savings Calculator results guaranteed?",
    answer:
      "No. Calculator figures are indicative estimates based on your inputs and configurable assumptions such as average sun hours, shading loss, and tariff settings. Final system sizing and pricing require a professional site inspection.",
  },
  {
    id: "faq-3",
    category: "Process",
    question: "What happens after I request a quotation?",
    answer:
      "Our team reviews your property details and electricity usage, schedules a site inspection if required, and prepares a tailored quotation with system sizing, warranty terms, and payment milestones.",
  },
  {
    id: "faq-4",
    category: "Maintenance",
    question: "How often should solar panels be cleaned and inspected?",
    answer:
      "Cleaning frequency depends on local dust, trees, bird activity, and coastal conditions. Many properties schedule visual inspections and gentle cleaning periodically to keep systems clean and electrically sound.",
  },
  {
    id: "faq-5",
    category: "Billing",
    question: "Do you store my credit or debit card details?",
    answer:
      "No. This platform never stores payment card details directly. Approved online payments, when enabled, are handled through a secure third-party payment gateway.",
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: "choosing-on-grid-vs-hybrid-solar",
    title: "Choosing Between On-Grid and Hybrid Solar in Sri Lanka",
    category: "Solar Basics",
    readTime: "4 min read",
    excerpt:
      "A practical guide to deciding whether battery backup is right for your home or office before requesting a quotation.",
    content: [
      "Selecting the right solar architecture starts with two questions: how reliable is your grid supply, and which appliances must stay running during an outage?",
      "On-Grid systems keep upfront investment lower by removing battery storage. They work well when your primary objective is reducing daytime electricity consumption and exporting surplus energy where utility rules allow.",
      "Hybrid systems add a lithium battery bank and dedicated backup output so essential loads remain powered during interruptions. A qualified technician can help map your critical circuits during a site inspection.",
    ],
  },
  {
    slug: "why-preventive-solar-maintenance-matters",
    title: "Why Preventive Solar Maintenance Protects Long-Term Reliability",
    category: "Maintenance",
    readTime: "3 min read",
    excerpt:
      "Routine cleaning and electrical inspections help catch connector wear, inverter alerts, and shading changes early.",
    content: [
      "Solar arrays have no moving parts, yet outdoor exposure to tropical rain, dust, salt air, and heat means periodic inspection is still essential.",
      "During a preventive visit, technicians clean the glass surface with soft tools and inspect DC/AC isolators, conduit seals, mounting fasteners, and inverter error logs.",
      "Keeping documented service reports also makes warranty tracking straightforward throughout the life of your system.",
    ],
  },
];
