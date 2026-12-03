export type ProjectCategory =
  | "Websites & Digital Experiences"
  | "Custom Software"
  | "AI & Automation"
  | "Computer Vision & Intelligence"
  | "Business Systems"
  | "E-commerce & Commerce"
  | "Proposals & Concepts"
  | "Aethel Labs";

export type ProjectStatus =
  | "delivered"
  | "in-progress"
  | "concept"
  | "planned"
  | "proposal";

export type PortfolioGroup =
  | "client-work"
  | "systems-in-development"
  | "aethel-labs";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectVideoItem {
  src: string;
  poster?: string;
  title: string;
  caption?: string;
}

export interface Project {
  title: string;
  slug: string;
  indexCode: string;
  categories: ProjectCategory[];
  portfolioGroup: PortfolioGroup;
  status: ProjectStatus;
  client?: string;
  industry: string;
  location?: string;
  year: number;
  summary: string;
  problemSummary: string;
  builtSummary: string;
  valueSummary: string;
  overview: string;
  challenge: string;
  understanding?: string;
  architecture?: string[];
  approach: string;
  solution: string;
  features?: string[];
  outcome?: string;
  technologies: string[];
  coverImage?: string;
  coverCaption?: string;
  gallery?: ProjectGalleryItem[];
  videos?: ProjectVideoItem[];
  credits?: { role: string; detail: string }[];
  relatedSlugs?: string[];
  featured: boolean;
  featuredOrder?: number;
  published: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Websites & Digital Experiences",
  "Custom Software",
  "AI & Automation",
  "Computer Vision & Intelligence",
  "Business Systems",
  "E-commerce & Commerce",
  "Proposals & Concepts",
  "Aethel Labs",
];

export const PROJECT_STATUS_META: Record<
  ProjectStatus,
  { label: string; description: string }
> = {
  delivered: {
    label: "Delivered",
    description: "Completed engagement handed over to client.",
  },
  "in-progress": {
    label: "In Progress",
    description: "Active engineering or implementation underway.",
  },
  concept: {
    label: "Concept",
    description: "Architectural specification or R&D prototype.",
  },
  planned: {
    label: "Planned",
    description: "Scoped engagement scheduled for upcoming build.",
  },
  proposal: {
    label: "Proposal",
    description: "Proposed technical direction, not live client work.",
  },
};

export const PORTFOLIO_GROUPS: {
  id: PortfolioGroup;
  label: string;
  eyebrow: string;
  description: string;
}[] = [
  {
    id: "client-work",
    label: "Client Work",
    eyebrow: "PART I // CLIENT ENGAGEMENTS",
    description:
      "Delivered systems and active digital engagements built directly around client operations.",
  },
  {
    id: "systems-in-development",
    label: "Systems in Development",
    eyebrow: "PART II // ENGINEERING BUILDS & CONCEPTS",
    description:
      "Software platforms, ERP workflows, AI assistants, and architectural concepts currently in engineering.",
  },
  {
    id: "aethel-labs",
    label: "Aethel Labs",
    eyebrow: "PART III // INTERNAL R&D & PROTOTYPES",
    description:
      "Internal engineering tools, calibration kernels, and technical experiments kept separate from client engagements.",
  },
];

/**
 * Structured project registry. Administrators can toggle `published`, `featured`,
 * `featuredOrder`, `status`, or edit project entries without touching layout code.
 */
export const PROJECTS: Project[] = [
  {
    title: "ML Hospital",
    slug: "ml-hospital",
    indexCode: "01",
    categories: [
      "Websites & Digital Experiences",
      "Business Systems",
      "AI & Automation",
    ],
    portfolioGroup: "client-work",
    status: "delivered",
    client: "ML Hospital",
    industry: "Healthcare",
    year: 2026,
    summary:
      "A digital presence and streamlined WhatsApp appointment-booking experience designed for a multi-specialty healthcare practice.",
    problemSummary:
      "Patients relied on phone calls to discover available specialists and request consultation slots.",
    builtSummary:
      "A custom Next.js healthcare portal with specialty doctor profiles, slot selection, and direct WhatsApp enquiry routing.",
    valueSummary:
      "Gives patients a direct, low-friction path to doctor discovery and appointment requests while easing front-desk call load.",
    overview:
      "ML Hospital needed a clear digital front door across its clinical departments—cardiology, orthopaedics, neurology, pulmonology, and pediatrics—without forcing patients through complex portals.",
    challenge:
      "Prospective outpatients struggled to verify specialist availability and consultation timings online, routing routine scheduling questions to busy reception telephone lines.",
    understanding:
      "Patients searching for a doctor on mobile devices want three things in under a minute: verified specialist credentials, clear consultation windows, and an immediate confirmation channel on an app they already use.",
    architecture: [
      "Structured doctor directory mapped by clinical specialty",
      "Sub-3-step mobile-first consultation slot selector",
      "WhatsApp Cloud API booking dispatch and hospital notification routing",
      "Hospital staff schedule handoff workflow",
    ],
    approach:
      "We structured information hierarchy around doctor discovery first, removing generic clinic filler and connecting booking requests directly to WhatsApp confirmation workflows.",
    solution:
      "Delivered a responsive Next.js web experience paired with a structured consultation slot selector and WhatsApp booking dispatch flow.",
    features: [
      "Department-indexed specialist directory",
      "Morning and evening slot request selector",
      "Pre-filled WhatsApp consultation dispatch",
      "Mobile-optimized clinical contact and directions flow",
    ],
    outcome:
      "Delivered and handed over as ML Hospital's digital front door, providing structured online doctor discovery and direct WhatsApp appointment intake.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WhatsApp Cloud API"],
    coverImage: "/images/case-ml-hospital.jpg",
    coverCaption:
      "Product interface view showcasing specialist doctor discovery and appointment slot scheduling.",
    credits: [
      { role: "Client", detail: "ML Hospital" },
      { role: "Engineering", detail: "Aethelsolutions Private Limited" },
    ],
    relatedSlugs: ["whatsapp-automation-agent", "viyana", "napc-landing-page"],
    featured: true,
    featuredOrder: 1,
    published: true,
  },
  {
    title: "Radio Warehouse",
    slug: "radio-warehouse",
    indexCode: "02",
    categories: [
      "Websites & Digital Experiences",
      "Custom Software",
      "E-commerce & Commerce",
    ],
    portfolioGroup: "systems-in-development",
    status: "in-progress",
    client: "Radio Warehouse",
    industry: "Automotive & Audio Engineering",
    year: 2026,
    summary:
      "Reimagining the digital presentation of an automotive audio and modification specialist with an interactive vehicle soundstage configurator.",
    problemSummary:
      "Customers found it difficult to understand how multi-component audio upgrades and accessories fit together inside a specific vehicle cabin.",
    builtSummary:
      "An interactive exploded-view vehicle build configurator coupled with component specification inspection and WhatsApp build enquiries.",
    valueSummary:
      "Bridges the gap between enthusiast expectations and workshop installation by translating vehicle builds into structured technical specifications.",
    overview:
      "As Radio Warehouse expanded beyond car audio retail into full automotive soundstage tuning and vehicle modification, its digital presentation needed to communicate technical craft rather than a static parts list.",
    challenge:
      "Explaining how Android head units, component speakers, tweeters, multi-channel amplifiers, subwoofers, and acoustic damping work together typically required lengthy manual workshop consultations.",
    understanding:
      "Car owners want to see where each acoustic component sits inside the cabin architecture and submit a complete vehicle configuration before visiting the workshop.",
    architecture: [
      "Vehicle model and soundstage tier selection layer",
      "Interactive node-based cabin placement and acoustic staging viewer",
      "Structured component specification store (amplification, head units, speakers)",
      "Pre-filled WhatsApp build specification dispatch to workshop technicians",
    ],
    approach:
      "We organized the interface around an interactive exploded vehicle view where customers inspect individual hardware nodes and assemble a build spec step by step.",
    solution:
      "Currently engineering a custom Next.js product and configurator experience featuring interactive cabin component mapping and technician enquiry handoff.",
    features: [
      "Node-by-node soundstage and accessory explorer",
      "Component compatibility & placement overview",
      "Interactive audio component showcase",
      "Direct WhatsApp custom build quote dispatch",
    ],
    outcome:
      "Active engineering underway across the interactive configurator interface and component specification catalog.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    coverImage: "/images/case-radio-warehouse.jpg",
    coverCaption:
      "Interactive automotive audio build configurator and cabin acoustic placement workspace.",
    credits: [
      { role: "Client", detail: "Radio Warehouse" },
      { role: "System Engineering", detail: "Aethelsolutions Private Limited" },
    ],
    relatedSlugs: ["bride-and-beyond", "jaya-traders", "plantaris"],
    featured: true,
    featuredOrder: 2,
    published: true,
  },
  {
    title: "Plantaris",
    slug: "plantaris",
    indexCode: "03",
    categories: [
      "Computer Vision & Intelligence",
      "AI & Automation",
      "Custom Software",
    ],
    portfolioGroup: "systems-in-development",
    status: "in-progress",
    client: "Plantaris",
    industry: "Footwear Technology & Computer Vision",
    year: 2026,
    summary:
      "Exploring smartphone computer vision and optical A4 calibration to support personalized 3D foot measurement and footwear fit recommendations.",
    problemSummary:
      "Capturing metric foot dimensions with an ordinary smartphone camera fails when distance, angle, and lens perspective distort measurements.",
    builtSummary:
      "A computer vision calibration pipeline using standard A4 paper as a physical ground-truth reference to reconstruct foot geometry and arch profile.",
    valueSummary:
      "Establishes a practical path toward accurate digital footwear sizing without requiring dedicated retail 3D scanning hardware.",
    overview:
      "Plantaris is a specialized computer vision engagement exploring how handheld smartphone photography can translate physical foot anatomy into digital fit intelligence.",
    challenge:
      "Without a known planar scale reference, 2D photographs cannot reliably yield millimeter-level length, width, ball girth, or arch contour measurements across different phone cameras.",
    understanding:
      "By anchoring each capture against an accessible physical standard—an everyday A4 sheet—planar homography and perspective rectification can normalize scale prior to segmentation.",
    architecture: [
      "A4 reference border detection and homography perspective correction",
      "Foot contour segmentation and landmark extraction",
      "Arch morphology and dimensional parameter estimation",
      "Footwear last-matching recommendation logic",
    ],
    approach:
      "We broke the problem into deterministic optical calibration followed by geometric contour analysis and footwear sizing mapping.",
    solution:
      "Designing and testing an optical calibration and 3D foot modeling pipeline tailored to smartphone capture workflows.",
    features: [
      "A4 planar optical ground-truth calibration",
      "Perspective skew and scale normalization",
      "Length, width, and arch morphology modeling",
      "Fit profile matching against footwear lasts",
    ],
    outcome:
      "Currently in active research and pipeline development focusing on optical calibration stability under everyday lighting.",
    technologies: ["Computer Vision", "Optical Homography", "3D Modeling", "Python", "Next.js"],
    coverImage: "/images/case-plantaris.jpg",
    coverCaption:
      "Plantaris calibration workspace illustrating A4 reference capture, foot mesh dimensions, and fit matching.",
    credits: [
      { role: "Engagement", detail: "Plantaris Client System" },
      { role: "Computer Vision & Architecture", detail: "Aethelsolutions Private Limited" },
    ],
    relatedSlugs: ["aethel-optical-calibration", "viyana", "radio-warehouse"],
    featured: true,
    featuredOrder: 3,
    published: true,
  },
  {
    title: "Viyana AI Sales Agent",
    slug: "viyana",
    indexCode: "04",
    categories: ["AI & Automation", "Custom Software", "Business Systems"],
    portfolioGroup: "systems-in-development",
    status: "in-progress",
    industry: "Conversational Commerce & Sales Automation",
    year: 2026,
    summary:
      "An intelligent WhatsApp sales assistant designed to manage customer conversations, catalogue enquiries, lead qualification, and structured follow-ups.",
    problemSummary:
      "Sales teams lose warm inbound WhatsApp enquiries when product questions, catalog lookups, and follow-up reminders are handled manually.",
    builtSummary:
      "A conversational AI sales agent architecture built for WhatsApp to answer catalogue queries, track buyer intent, and trigger timely follow-ups.",
    valueSummary:
      "Keeps every inbound prospect conversation responsive and structured inside CRM workflows without increasing manual coordinator workload.",
    overview:
      "Viyana is engineered for businesses whose primary customer relationship channel is WhatsApp, turning unstructured chat threads into guided product conversations and qualified leads.",
    challenge:
      "High-intent buyers frequently ask multi-part questions about availability, pricing, and specifications outside office hours, leaving leads cold by the next business day.",
    understanding:
      "An effective sales assistant must stay grounded in verified product catalogue data, recognize when to hand off complex negotiations to a human rep, and maintain clean lead state.",
    architecture: [
      "WhatsApp Business API webhook ingestion & session state",
      "Grounded catalogue retrieval for product & specification Q&A",
      "Structured lead qualification and CRM state tracking",
      "Automated follow-up scheduling and human escalation handoff",
    ],
    approach:
      "Rather than deploying an open-ended chatbot, we designed constrained tool-calling workflows anchored directly to business catalogue records and lead pipelines.",
    solution:
      "In active development as an intelligent WhatsApp sales engine integrating conversational comprehension with structured catalogue and follow-up state.",
    features: [
      "Natural catalogue & specification lookup on WhatsApp",
      "Structured customer intent & lead qualification",
      "Automated follow-up cadence management",
      "Seamless human sales rep escalation",
    ],
    outcome:
      "Core conversational state engine and catalogue enquiry workflows are actively in engineering.",
    technologies: ["LLM Orchestration", "WhatsApp Business API", "TypeScript", "Next.js"],
    relatedSlugs: [
      "whatsapp-automation-agent",
      "aethel-conversational-router",
      "ml-hospital",
    ],
    featured: true,
    featuredOrder: 4,
    published: true,
  },
  {
    title: "WhatsApp Automation Agent",
    slug: "whatsapp-automation-agent",
    indexCode: "05",
    categories: ["AI & Automation", "Business Systems"],
    portfolioGroup: "client-work",
    status: "delivered",
    industry: "Business Operations & Messaging",
    year: 2026,
    summary:
      "Automated WhatsApp enquiry handling, structured message routing, and client notification workflows for operational teams.",
    problemSummary:
      "Routine customer confirmations, intake messages, and enquiry sorting consumed repetitive staff hours across disconnected chat windows.",
    builtSummary:
      "A deterministic WhatsApp automation workflow connecting web enquiry triggers with structured client messaging and internal notifications.",
    valueSummary:
      "Ensures consistent, immediate customer responses and clean internal routing without manual copy-pasting.",
    overview:
      "Built for service businesses needing dependable automated communication directly over WhatsApp without complex enterprise CRM overhead.",
    challenge:
      "Customer enquiries arriving across web forms and chat frequently waited for manual copy-pasting before acknowledgment messages or internal assignments were sent.",
    approach:
      "We focused on deterministic state transitions: structured payload capture, automated confirmation templates, and rule-based staff dispatch.",
    solution:
      "Delivered a production WhatsApp automation pipeline handling intake notifications, confirmation dispatches, and enquiry routing.",
    features: [
      "Automated client acknowledgement templates",
      "Structured enquiry payload forwarding",
      "Deterministic trigger routing from web intake",
    ],
    outcome:
      "Delivered and integrated into active client notification and intake workflows.",
    technologies: ["WhatsApp Cloud API", "Node.js", "TypeScript", "Webhooks"],
    relatedSlugs: ["viyana", "ml-hospital", "aethel-conversational-router"],
    featured: false,
    published: true,
  },
  {
    title: "NAPC Landing Page",
    slug: "napc-landing-page",
    indexCode: "06",
    categories: ["Websites & Digital Experiences"],
    portfolioGroup: "client-work",
    status: "delivered",
    client: "NAPC",
    industry: "Corporate Web Presence",
    year: 2026,
    summary:
      "A focused corporate landing page designed to present organizational offerings cleanly and capture direct business enquiries.",
    problemSummary:
      "Needed a crisp, authoritative digital touchpoint summarizing core credentials and providing a direct contact path.",
    builtSummary:
      "A fast, responsive Next.js landing page built around clear editorial typography and direct enquiry routing.",
    valueSummary:
      "Provides stakeholders and prospective partners with an immediately accessible, credible overview on desktop and mobile.",
    overview:
      "A concise web engagement focused on communicating NAPC's identity and services clearly without unnecessary complexity.",
    challenge:
      "Translating core business credentials into a single cohesive page that loads quickly and guides visitors straight to contact channels.",
    approach:
      "Direct information architecture, legible typographic hierarchy, and clean responsive layout across screen sizes.",
    solution:
      "Delivered a responsive landing experience ready for immediate stakeholder sharing and business outreach.",
    outcome: "Delivered as a clean, production-ready web presence.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    relatedSlugs: ["ml-hospital", "jaya-traders", "master-pcm-academy"],
    featured: false,
    published: true,
  },
  {
    title: "Jaya Traders",
    slug: "jaya-traders",
    indexCode: "07",
    categories: ["Websites & Digital Experiences", "E-commerce & Commerce"],
    portfolioGroup: "client-work",
    status: "in-progress",
    client: "Jaya Traders",
    industry: "Trading & Commercial Distribution",
    year: 2026,
    summary:
      "Digital presence, content architecture, and online commerce enablement supporting wholesale and retail product visibility.",
    problemSummary:
      "Reliance on offline buyer outreach limited product discovery and structured trade enquiry volume.",
    builtSummary:
      "Ongoing digital marketing, structured product content presentation, and digital storefront groundwork.",
    valueSummary:
      "Strengthens trade visibility and creates clear digital channels for buyer enquiries.",
    overview:
      "An active commercial engagement aligning Jaya Traders' product catalog and digital communications for consistent online discovery.",
    challenge:
      "Structuring diverse trade offerings into clear buyer-friendly content and predictable enquiry funnels.",
    approach:
      "Iterative content structuring and digital channel alignment tailored to commercial trade buyers.",
    solution:
      "Ongoing digital engagement combining structured catalog communication and web presence development.",
    technologies: ["Web Strategy", "Content Architecture", "Next.js"],
    relatedSlugs: ["bride-and-beyond", "napc-landing-page", "radio-warehouse"],
    featured: false,
    published: true,
  },
  {
    title: "Bride and Beyond",
    slug: "bride-and-beyond",
    indexCode: "08",
    categories: ["E-commerce & Commerce", "Websites & Digital Experiences"],
    portfolioGroup: "systems-in-development",
    status: "planned",
    client: "Bride and Beyond",
    industry: "Bridal & Jewellery E-commerce",
    year: 2026,
    summary:
      "Curated bridal and fine jewellery e-commerce storefront designed around visual detail, collection discovery, and high-trust buyer enquiries.",
    problemSummary:
      "High-consideration jewellery purchases require refined visual presentation and direct consultation paths rather than generic template storefronts.",
    builtSummary:
      "Scoped e-commerce architecture featuring curated collection showcases, high-detail product views, and assisted WhatsApp/custom order enquiries.",
    valueSummary:
      "Positions craftsmanship front and center while connecting online browsing with personal bridal styling consultations.",
    overview:
      "A planned e-commerce build crafted specifically for bridal jewellery collections where detail, trust, and personal consultation drive conversion.",
    challenge:
      "Balancing full digital storefront convenience with the consultative experience bridal shoppers expect when evaluating jewellery.",
    approach:
      "Editorial product presentation paired with clean filtering, collection storytelling, and direct consultation triggers.",
    solution:
      "Scoped digital commerce platform combining structured collection browsing with guided buyer enquiry flows.",
    technologies: ["Next.js", "TypeScript", "E-commerce Architecture"],
    relatedSlugs: ["radio-warehouse", "jaya-traders", "napc-landing-page"],
    featured: false,
    published: true,
  },
  {
    title: "Mispah Pentecostal Church",
    slug: "mispah-church",
    indexCode: "09",
    categories: ["Websites & Digital Experiences"],
    portfolioGroup: "client-work",
    status: "planned",
    client: "Mispah Pentecostal Church",
    industry: "Community & Faith Organization",
    year: 2026,
    summary:
      "A welcoming digital home for the congregation featuring service timings, community announcements, sermon access, and outreach contact.",
    problemSummary:
      "New visitors and congregation members lacked a central, easy-to-update web hub for worship schedules and community events.",
    builtSummary:
      "Scoped church website focused on accessible service information, outreach programs, and clear location details.",
    valueSummary:
      "Helps newcomers connect easily and keeps members informed across mobile and desktop.",
    overview:
      "A planned community-focused website built around clarity, warmth, and straightforward access to service schedules and fellowship updates.",
    challenge:
      "Making weekly service schedules, ministry initiatives, and location details effortlessly clear for first-time visitors on mobile phones.",
    approach:
      "Simple editorial navigation with readable schedules, direct location links, and low-maintenance content updates.",
    solution:
      "Planned digital presence engineered for long-term clarity and effortless community communication.",
    technologies: ["Next.js", "Tailwind CSS", "Responsive Web"],
    relatedSlugs: ["master-pcm-academy", "napc-landing-page"],
    featured: false,
    published: true,
  },
  {
    title: "Master PCM Academy",
    slug: "master-pcm-academy",
    indexCode: "10",
    categories: ["Websites & Digital Experiences", "Custom Software"],
    portfolioGroup: "client-work",
    status: "planned",
    client: "Master PCM Academy",
    industry: "Education & Academic Coaching",
    year: 2026,
    summary:
      "An academic web platform structuring Physics, Chemistry, and Mathematics course batches, faculty profiles, and student admission enquiries.",
    problemSummary:
      "Parents and students comparing coaching cohorts needed clearer batch schedules, syllabus breakdowns, and a direct enquiry workflow.",
    builtSummary:
      "Planned education portal organizing subject tracks, cohort timings, and structured student admission enquiries.",
    valueSummary:
      "Simplifies admission discovery for families and structures incoming student leads for academic coordinators.",
    overview:
      "A planned educational web platform for Master PCM Academy focused on clarity for science students and parents evaluating structured PCM coaching.",
    challenge:
      "Presenting multi-subject timetables, batch tracks, and faculty focus areas cleanly on mobile devices where most students browse.",
    approach:
      "Subject-centric navigation separating Physics, Chemistry, and Mathematics tracks with direct admission enquiry routing.",
    solution:
      "Planned Next.js education site with structured batch schedules and parent enquiry capture.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    relatedSlugs: ["mispah-church", "ml-hospital", "napc-landing-page"],
    featured: false,
    published: true,
  },
  {
    title: "QR Restaurant Ordering System",
    slug: "restaurant-ordering",
    indexCode: "11",
    categories: [
      "Custom Software",
      "Business Systems",
      "E-commerce & Commerce",
    ],
    portfolioGroup: "systems-in-development",
    status: "in-progress",
    industry: "Hospitality & Food Service Software",
    year: 2026,
    summary:
      "Custom table-side QR menu, instant order submission, and kitchen dispatch coordination built for dine-in restaurant operations.",
    problemSummary:
      "Peak dining hours strain floor staff when menu browsing, order taking, and kitchen ticket relay happen manually across busy tables.",
    builtSummary:
      "A browser-based QR ordering workflow linking table identifiers directly to structured live order queues and kitchen ticket management.",
    valueSummary:
      "Speeds up table turnaround and reduces manual order transcription errors during rush periods without requiring customers to install an app.",
    overview:
      "Engineered for modern restaurants looking to streamline dine-in ordering using fast web QR workflows integrated directly with kitchen operations.",
    challenge:
      "Diners abandon clunky PDF menus or app downloads; they expect immediate mobile menu browsing, customization options, and reliable kitchen relay.",
    understanding:
      "Table-aware QR links allow diners to browse categorized dishes in seconds while feeding clean, itemized orders into a unified kitchen queue.",
    architecture: [
      "Table-encoded QR URL resolution without login barriers",
      "Fast mobile digital menu with modifiers & cart state",
      "Live kitchen order ticket dispatch and status updates",
      "Floor staff & billing synchronization view",
    ],
    approach:
      "Focused on zero-install browser speed for diners and clear order state visibility for kitchen and service teams.",
    solution:
      "Currently developing the core ordering web app, menu schema, and kitchen dispatch console.",
    features: [
      "Zero-app QR table ordering flow",
      "Itemized modifier and add-on selection",
      "Real-time kitchen order ticket queue",
      "Table billing summary coordination",
    ],
    technologies: ["Next.js", "TypeScript", "Real-Time State Sync", "PostgreSQL"],
    relatedSlugs: ["fleet-management", "viyana", "bride-and-beyond"],
    featured: false,
    published: true,
  },
  {
    title: "Unclelin Transport Fleet ERP",
    slug: "fleet-management",
    indexCode: "12",
    categories: ["Business Systems", "Custom Software"],
    portfolioGroup: "systems-in-development",
    status: "in-progress",
    client: "Unclelin Transport",
    industry: "Logistics & Fleet Operations",
    year: 2026,
    summary:
      "Custom transport operations ERP unifying vehicle dispatch logs, trip documentation, driver assignments, and fleet maintenance tracking.",
    problemSummary:
      "Spreadsheet-based trip logs and paper maintenance records created blind spots across vehicle availability, compliance renewals, and route billing.",
    builtSummary:
      "A tailored fleet ERP organizing dispatch manifests, vehicle maintenance intervals, driver rosters, and operational billing workflows.",
    valueSummary:
      "Gives transport managers centralized visibility over fleet readiness, active trips, and operational records in one bespoke system.",
    overview:
      "Built specifically around Unclelin Transport's daily dispatch reality rather than forcing their fleet team into rigid generic enterprise software.",
    challenge:
      "Off-the-shelf logistics tools rarely match regional fleet billing structures, multi-leg trip tracking, and preventive service reminders without heavy manual workarounds.",
    understanding:
      "Transport coordinators need rapid dispatch entry, clear vehicle status at a glance, and automated alerts before insurance, fitness, or service deadlines lapse.",
    architecture: [
      "Central vehicle & driver registry with document expiry alerts",
      "Trip dispatch & manifest logging workflow",
      "Preventive maintenance & service ledger",
      "Operational billing & route expense reconciliation",
    ],
    approach:
      "Mapped the exact daily dispatch workflow first, designing compact operational forms and clear status dashboards around real fleet records.",
    solution:
      "In active development as a bespoke web ERP uniting fleet registries, dispatch workflows, and maintenance tracking.",
    features: [
      "Centralized vehicle & compliance tracking",
      "Trip dispatch and driver assignment logs",
      "Maintenance history and service scheduling",
      "Structured route & trip billing records",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    relatedSlugs: ["restaurant-ordering", "legal-management", "whatsapp-automation-agent"],
    featured: false,
    published: true,
  },
  {
    title: "Legal Case Management System",
    slug: "legal-management",
    indexCode: "13",
    categories: ["Business Systems", "Proposals & Concepts", "Custom Software"],
    portfolioGroup: "systems-in-development",
    status: "concept",
    industry: "Legal Technology",
    year: 2026,
    summary:
      "Architectural concept for organizing legal case dockets, court hearing calendars, client matter timelines, and indexed case documents.",
    problemSummary:
      "Advocates and legal teams juggle scattered PDFs, hearing date reminders, and client status updates across emails and messaging apps.",
    builtSummary:
      "A structured system specification uniting matter dockets, chronological hearing logs, document indexing, and role-scoped access.",
    valueSummary:
      "Establishes a single source of truth for case timelines and preparation materials across legal teams.",
    overview:
      "Designed as a dedicated legal operations concept focused on speed of matter retrieval, strict chronological clarity, and audit-friendly document indexing.",
    challenge:
      "Court adjournments, evidence filings, and client briefs move quickly; misplacing a single filing version or hearing note creates avoidable operational risk.",
    approach:
      "Architected a matter-centric data model organizing every case around docket metadata, hearing milestones, and tagged document bundles.",
    solution:
      "Documented system architecture and workflow specification prepared for legal practice deployment.",
    features: [
      "Matter-centric docket & party registry",
      "Chronological hearing date & stage tracker",
      "Indexed case document & brief repository",
      "Role-scoped team collaboration notes",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Document Indexing"],
    relatedSlugs: ["fleet-management", "restaurant-ordering", "aethel-conversational-router"],
    featured: false,
    published: true,
  },
  {
    title: "Planar Optical Calibration Kernel",
    slug: "aethel-optical-calibration",
    indexCode: "LAB-01",
    categories: ["Aethel Labs", "Computer Vision & Intelligence"],
    portfolioGroup: "aethel-labs",
    status: "concept",
    industry: "Aethel Labs // Computer Vision R&D",
    year: 2026,
    summary:
      "Internal Aethel Labs prototype testing homography-based planar reference calibration for metric estimation from handheld mobile cameras.",
    problemSummary:
      "Mobile vision applications need reliable millimeter scale calibration without forcing end users to own specialized depth sensors.",
    builtSummary:
      "An internal experimental vision kernel validating corner detection, distortion rectification, and pixel-to-millimeter mapping against standard paper references.",
    valueSummary:
      "Serves as reusable foundational R&D informing client computer vision systems such as Plantaris.",
    overview:
      "An internal engineering experiment within Aethel Labs exploring robust perspective correction under consumer lighting and camera angles.",
    challenge:
      "Low-contrast shadows and slight camera tilt easily destabilize naive edge detectors in consumer mobile environments.",
    approach:
      "Isolated planar calibration test harnesses to benchmark quadrangle stability before integrating into client pipelines.",
    solution:
      "Internal R&D prototype module actively refined for Aethel Labs computer vision systems.",
    technologies: ["Python", "OpenCV", "Homography Rectification"],
    relatedSlugs: ["plantaris", "aethel-conversational-router"],
    featured: false,
    published: true,
  },
  {
    title: "Deterministic Intake & Agent Router",
    slug: "aethel-conversational-router",
    indexCode: "LAB-02",
    categories: ["Aethel Labs", "AI & Automation", "Custom Software"],
    portfolioGroup: "aethel-labs",
    status: "in-progress",
    industry: "Aethel Labs // Internal Orchestration",
    year: 2026,
    summary:
      "Internal Aethel Labs orchestration toolkit converting unstructured web and WhatsApp enquiries into typed operational payloads.",
    problemSummary:
      "Client automation projects repeatedly needed dependable validation, schema enforcement, and safe fallback routing across messaging channels.",
    builtSummary:
      "An internal TypeScript routing kernel standardizing webhook verification, structured extraction, and human-in-the-loop escalation.",
    valueSummary:
      "Accelerates delivery reliability across Aethel's client automation engagements while enforcing strict payload validation.",
    overview:
      "Maintained inside Aethel Labs as our internal engineering backbone for conversational intake and deterministic business workflow routing.",
    challenge:
      "Raw LLM text outputs cannot safely drive downstream databases or client notifications without strict schema boundaries and fallback guards.",
    approach:
      "Separated conversational parsing from deterministic execution rules with explicit state logging.",
    solution:
      "Internal routing library under active development and integration across internal and client communication pipelines.",
    technologies: ["TypeScript", "Next.js API Routes", "Schema Validation", "Webhooks"],
    relatedSlugs: ["viyana", "whatsapp-automation-agent", "aethel-optical-calibration"],
    featured: false,
    published: true,
  },
];

/* =========================================================================
   REUSABLE SELECTORS FOR ADMIN-CONTROLLED PUBLISHING & RENDERING
   ========================================================================= */

export function getPublishedProjects(): Project[] {
  return PROJECTS.filter((p) => p.published);
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects()
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function getRelatedProjects(project: Project, limit = 3): Project[] {
  const published = getPublishedProjects().filter((p) => p.slug !== project.slug);
  if (project.relatedSlugs && project.relatedSlugs.length > 0) {
    const explicit = project.relatedSlugs
      .map((slug) => published.find((p) => p.slug === slug))
      .filter((p): p is Project => Boolean(p));
    if (explicit.length >= limit) return explicit.slice(0, limit);
    const rest = published.filter((p) => !explicit.some((e) => e.slug === p.slug));
    return [...explicit, ...rest].slice(0, limit);
  }
  const byCategory = published.filter((p) =>
    p.categories.some((c) => project.categories.includes(c))
  );
  const rest = published.filter((p) => !byCategory.some((c) => c.slug === p.slug));
  return [...byCategory, ...rest].slice(0, limit);
}

export function getNextProject(slug: string): Project | undefined {
  const published = getPublishedProjects();
  if (published.length === 0) return undefined;
  const idx = published.findIndex((p) => p.slug === slug);
  if (idx === -1) return published[0];
  return published[(idx + 1) % published.length];
}
