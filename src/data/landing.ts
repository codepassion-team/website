/** Business content for the landing page. Keep destination URLs and claims here. */
export const company = {
  name: "CodePassion",
  legalName: "Code Passion Co., Ltd.",
  description:
    "We design and develop business software, from system architecture to integration with the tools you already use.",
  phone: "+66 88 638 4566",
  phoneUrl: "tel:+66886384566",
  academyUrl: "https://academy.codepassion.co/",
  contactUrl: "https://line.me/ti/p/@codepassion",
};

export const chapters = [
  {
    key: "stack",
    layer: "FULL STACK",
    eyebrow: "SOFTWARE DEVELOPMENT & ARCHITECTURE",
    lines: ["Software built", "around how you work."],
    mobileLines: ["Software built", "around how you work."],
    description:
      "We design, build and connect your systems, from infrastructure and data to applications and AI agents.",
    action: "Talk about your project",
    href: "#contact",
    details: [
      "AI Agent",
      "Application",
      "Workflow Automation",
      "Data transformation",
      "Infrastructure",
    ],
  },
  {
    key: "agent",
    layer: "AI AGENT",
    eyebrow: "01 / THE AI AGENT LAYER",
    lines: ["AI agents.", "Connected to work."],
    mobileLines: ["AI agents for", "your workflows."],
    description:
      "Connect AI agents to your business tools and data, with defined tasks, permissions and human review where needed.",
    action: "Discuss your use case",
    href: "#contact",
    details: ["Business tools", "Task execution", "Human review"],
  },
  {
    key: "application",
    layer: "APPLICATION",
    eyebrow: "02 / THE APPLICATION LAYER",
    lines: ["Built around", "your work."],
    mobileLines: ["Built around", "your work."],
    description:
      "Web applications and business tools designed around the tasks your team and customers need to complete.",
    action: "Explore our expertise",
    href: "#expertise",
    details: ["Web applications", "Business tools", "User experience"],
  },
  {
    key: "automation",
    layer: "WORKFLOW AUTOMATION",
    eyebrow: "03 / THE WORKFLOW AUTOMATION LAYER",
    lines: ["Connect steps.", "Cut repeat work."],
    mobileLines: ["Connect steps.", "Cut repeat work."],
    description:
      "Connect actions across your existing tools through APIs and workflows, from receiving a request to updating the next system.",
    action: "Explore our expertise",
    href: "#expertise",
    details: ["APIs", "Workflows", "System integration"],
  },
  {
    key: "data",
    layer: "DATA TRANSFORMATION",
    eyebrow: "04 / THE DATA LAYER",
    lines: ["Different sources.", "Usable data."],
    mobileLines: ["Different sources.", "Usable data."],
    description:
      "Map fields, validate inputs and transform data into formats your connected systems can use.",
    action: "Explore our expertise",
    href: "#expertise",
    details: ["Field mapping", "Validation", "Data exchange"],
  },
  {
    key: "infrastructure",
    layer: "INFRASTRUCTURE",
    eyebrow: "05 / THE FOUNDATION",
    lines: ["A foundation", "you can build on."],
    mobileLines: ["A foundation", "you can build on."],
    description:
      "Plan cloud infrastructure, deployment and monitoring around how your software needs to run and be maintained.",
    action: "Talk about your system",
    href: "#contact",
    details: ["Cloud", "Deployment", "Monitoring"],
  },
];

export const services = [
  {
    number: "01",
    title: "Plan your system architecture.",
    category: "Solution architecture",
    description:
      "We help you make architecture decisions early and turn business requirements into a technical plan.",
    details: [
      "System design",
      "Architecture roadmaps",
      "Cloud & infrastructure",
    ],
    symbol: "architecture",
  },
  {
    number: "02",
    title: "Develop your software.",
    category: "Software development",
    description:
      "We develop web applications and enterprise platforms around the people who use them.",
    details: [
      "Web applications",
      "Enterprise platforms",
      "UX & interface design",
    ],
    symbol: "development",
  },
  {
    number: "03",
    title: "Integrate your systems.",
    category: "Systems integration",
    description:
      "We connect applications, data, and workflows through APIs and automation.",
    details: [
      "APIs & integrations",
      "LINE business solutions",
      "Data & automation",
    ],
    symbol: "integration",
  },
];

export const products = [
  {
    id: "sekweb",
    name: "Sekweb",
    category: "AI website builder",
    description: "An AI website builder for creating your business website.",
    href: "https://sekweb.site",
    action: "Explore Sekweb",
    badge: "Live",
  },
  {
    id: "memberconnex",
    name: "MemberConnex",
    category: "Membership management",
    description: "Manage your membership program through LINE OA.",
    href: "https://connex.codepassion.co",
    action: "Explore MemberConnex",
    badge: "Beta",
  },
  {
    id: "workery",
    name: "Workery",
    category: "A CodePassion product",
    description:
      "Contact our team for product details and to discuss whether Workery suits your business.",
    href: "#contact",
    action: "Ask about Workery",
  },
  {
    id: "workengine",
    name: "WorkEngine 0.3",
    category: "Software Architecture Framework",
    description:
      "A software architecture framework for designing and building business applications.",
    href: "#contact",
    action: "Explore WorkEngine",
  },
  {
    id: "line-oa-customer-portal",
    name: "LINE OA Customer Portal",
    category: "Customer portal on LINE OA",
    description:
      "Let customers check job status, request documents, and get service updates through the LINE they already use.",
    href: "/line-oa/",
    action: "See the LINE OA Customer Portal",
    featured: true,
  },
];

export type ProjectGroup =
  "corporate" | "ecommerce" | "healthcare" | "events" | "platforms";

export type Project = {
  slug: string;
  name: string;
  domain: string;
  number: string;
  category: string;
  group: ProjectGroup;
  kind: "client" | "product" | "internal";
  featured: boolean;
  /** Shown as a screenshot only: no live preview and no link. */
  imageOnly?: boolean;
  /** Left off /portfolios/ (shown on the home list only). */
  hideOnWorkPage?: boolean;
  /** No screenshot yet: the card and gallery show a placeholder image. */
  placeholder?: boolean;
  /** Year the project was built, from its repo; left out when unknown. */
  year?: number;
  description: string;
  tags: string[];
};

export const projectGroups: { id: ProjectGroup; label: string }[] = [
  { id: "corporate", label: "Corporate" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "healthcare", label: "Healthcare" },
  { id: "events", label: "Events" },
  { id: "platforms", label: "Platforms & systems" },
];

// Descriptions state only what each site visibly is; tech tags come from the
// project's own repo in codepassion-team.
export const projects: Project[] = [
  {
    slug: "kantana",
    name: "Kantana Holdings",
    domain: "kantanaholdings.com",
    category: "Corporate",
    number: "01",
    year: 2024,
    group: "corporate",
    kind: "client",
    featured: true,
    description: "Corporate website for the Kantana group.",
    tags: ["Corporate website", "Astro"],
  },
  {
    slug: "ddg",
    name: "DDG Jewelry",
    domain: "ddgjewelry.com",
    category: "Jewelry",
    number: "02",
    year: 2024,
    group: "ecommerce",
    kind: "client",
    featured: true,
    description: "Website for a diamond and 18K jewelry maker and wholesaler.",
    tags: ["Online store", "Astro", "LINE LIFF"],
  },
  {
    slug: "trp",
    name: "Teeraporn Hospital",
    domain: "trphospital.com",
    category: "Hospital",
    number: "03",
    year: 2026,
    group: "healthcare",
    kind: "client",
    featured: true,
    description: "Hospital website.",
    tags: ["Healthcare website"],
  },
  {
    slug: "naturalhome",
    name: "Natural Home",
    domain: "naturalhome.co.th",
    category: "Property",
    number: "04",
    year: 2023,
    group: "corporate",
    kind: "client",
    featured: true,
    description: "Website for a home builder.",
    tags: ["Corporate website", "Next.js"],
  },
  {
    slug: "smartsme",
    // Site returned Cloudflare 522 on 2026-11-25; no screenshot to show.
    hideOnWorkPage: true,
    name: "Smart SME Expo",
    domain: "smartsmeexpo.com",
    category: "Exhibition",
    number: "05",
    year: 2025,
    group: "events",
    kind: "client",
    featured: true,
    description: "Website for a trade exhibition.",
    tags: ["Event website"],
  },
  {
    slug: "franchise-expo",
    name: "Franchise Expo Thailand",
    domain: "www.franchiseexpothailand.com",
    category: "Exhibition",
    number: "06",
    group: "events",
    kind: "client",
    featured: true,
    description: "Website for a franchise exhibition.",
    tags: ["Event website"],
  },
  {
    slug: "movie-school",
    name: "Movie School",
    domain: "movie-school.c9n.co",
    category: "Event",
    number: "07",
    year: 2026,
    group: "events",
    kind: "client",
    featured: false,
    description:
      "Event website with free seat booking, for a cinema event on 26 Nov 2026.",
    tags: ["Seat booking", "Astro", "Cloudflare Workers", "Google Apps Script"],
  },
  {
    slug: "mindscix",
    name: "MindSciX 2026",
    domain: "mindsciencex2026.c9n.co",
    category: "Event",
    number: "08",
    year: 2026,
    group: "events",
    kind: "client",
    featured: false,
    description:
      "Registration website for the MindSciX 2026 Thailand Research & Innovation Forum.",
    tags: ["Event registration", "Astro"],
  },
  {
    slug: "kcp",
    name: "KCP",
    domain: "www.kcpmaster.com",
    category: "Corporate",
    number: "09",
    year: 2024,
    group: "corporate",
    kind: "client",
    featured: false,
    description: "Corporate website for KCP.",
    tags: ["Corporate website", "Astro"],
  },
  {
    slug: "lawnextstep",
    name: "LawNextStep E-Filing",
    domain: "efiling.lawnextstep.com",
    category: "E-filing system",
    number: "10",
    year: 2025,
    group: "platforms",
    kind: "client",
    featured: false,
    description: "Web application for filing legal documents online.",
    tags: ["Web application", "Next.js"],
  },
  {
    slug: "nnm",
    name: "Nong Niaw Market Dashboard",
    domain: "nnm.codepassion.co",
    category: "Market management",
    number: "11",
    year: 2025,
    group: "platforms",
    kind: "internal",
    imageOnly: true,
    featured: false,
    description: "Management system for Nong Niaw Market.",
    tags: ["Dashboard", "Next.js"],
  },
  {
    slug: "memberconnex",
    name: "MemberConnex",
    domain: "connex.codepassion.co",
    category: "Membership platform",
    number: "12",
    year: 2026,
    group: "platforms",
    kind: "product",
    featured: false,
    description: "Membership management through LINE OA.",
    tags: ["LINE OA", "Next.js", "Elysia"],
  },
  {
    slug: "academy",
    name: "CodePassion Academy",
    domain: "academy.codepassion.co",
    category: "Learning platform",
    number: "13",
    year: 2026,
    group: "platforms",
    kind: "product",
    featured: false,
    description: "AI courses for business owners, executives and developers.",
    tags: ["Course website", "Astro"],
  },
  {
    slug: "apo-crm",
    name: "APO CRM",
    domain: "",
    category: "Partner CRM",
    number: "14",
    year: 2025,
    group: "platforms",
    kind: "internal",
    imageOnly: true,
    featured: false,
    // Screenshot taken from a local run with fictional mock data.
    description:
      "Partner management system for Asian Palm Oil: partners, seedling requests and rewards.",
    tags: ["CRM", "Next.js", "Elysia", "Supabase"],
  },
  {
    slug: "smiley",
    name: "Smiley Assistance",
    domain: "smiley.c9n.co",
    category: "Membership app",
    number: "15",
    year: 2026,
    group: "platforms",
    kind: "client",
    imageOnly: true,
    featured: false,
    description: "24-hour roadside assistance membership app on LINE.",
    tags: ["LINE app", "Next.js", "Elysia", "Supabase"],
  },
  {
    slug: "twhe",
    name: "Thailand Wellness & Healthcare Expo 2025",
    domain: "thailandwellnessexpo.com",
    category: "Exhibition",
    number: "16",
    year: 2025,
    group: "events",
    kind: "client",
    imageOnly: true,
    featured: false,
    // The live domain redirects elsewhere; shots of /home from a local run.
    description: "Website for the Thailand Wellness & Healthcare Expo 2025.",
    tags: ["Event website", "Astro"],
  },
  {
    slug: "aestec",
    name: "Aestec Clinic Discovery",
    domain: "aestec-clinic-discovery.vercel.app",
    category: "Clinic finder",
    number: "17",
    year: 2025,
    group: "healthcare",
    kind: "client",
    imageOnly: true,
    featured: false,
    description: "Clinic finder with a map for Aestec partner clinics.",
    tags: ["Clinic finder", "Next.js"],
  },
  {
    slug: "muztea",
    name: "MUZ Tea",
    domain: "preview.muzbrand.com",
    category: "Brand website",
    number: "18",
    year: 2025,
    group: "corporate",
    kind: "client",
    imageOnly: true,
    featured: false,
    // The live muzbrand.com is no longer our build; screenshot from a local run.
    description: "Brand website for MUZ instant milk tea and coffee.",
    tags: ["Brand website", "Next.js", "Firebase"],
  },
  {
    slug: "dentalland",
    name: "Dental Land Chiang Rai",
    domain: "dentalland-chiangrai.com",
    category: "Dental clinic",
    number: "19",
    group: "healthcare",
    kind: "client",
    featured: false,
    description: "Website for Dental Land, a dental clinic in Chiang Rai.",
    tags: ["Healthcare website"],
  },
  {
    slug: "uoe",
    name: "UOE4289 System",
    domain: "",
    category: "Recruitment system",
    number: "20",
    year: 2019,
    group: "platforms",
    kind: "internal",
    imageOnly: true,
    // Screenshots from a local run with fictional mock data.
    featured: false,
    description:
      "Recruitment system for UOE4289: candidates, CVs and client companies.",
    tags: ["Recruitment system", "Laravel"],
  },
  {
    slug: "rid",
    name: "RID MIS",
    domain: "",
    category: "Government system",
    number: "21",
    year: 2025,
    group: "platforms",
    kind: "internal",
    imageOnly: true,
    featured: false,
    // Screenshots taken from a local run with fictional mock data.
    description:
      "Central information system for the irrigation revolving fund of the Royal Irrigation Department.",
    tags: ["Government system", "Next.js", "Supabase"],
  },
  {
    slug: "htm",
    name: "HappyCard HTM",
    domain: "",
    category: "Delivery management",
    number: "22",
    year: 2019,
    group: "platforms",
    kind: "internal",
    imageOnly: true,
    featured: false,
    // Admin screens from a local run with fictional mock data; the track and
    // login pages from the live htm.codepassion.co.
    description:
      "Delivery management and parcel tracking system for happycard.io.",
    tags: ["Delivery system", "Laravel"],
  },
  {
    slug: "ipipac",
    name: "IP IPAC Booking",
    domain: "",
    category: "Booking system",
    number: "23",
    year: 2022,
    group: "platforms",
    kind: "internal",
    imageOnly: true,
    // Screenshots from a local run (Firebase Emulator) with fictional mock data.
    featured: false,
    description:
      "Booking system for access to the IP IPAC patent and science journal databases.",
    tags: ["Booking system", "Next.js", "Firebase"],
  },
];

// Embedded pages unavailable in browser validation; keep a direct-first option.
export const unavailablePreviews = ["smartsmeexpo.com"];

export const courses = [
  {
    name: "AI Fluency for Executives & SME",
    audience: "For business leaders",
    summary:
      "Put AI to work in your business. Explore practical workflows and build an agent you can use beyond the classroom.",
    slug: "ai-fluency-for-executives",
    number: "01",
  },
  {
    name: "AI Coding with Claude",
    audience: "For developers",
    summary:
      "Work with Claude Code across the software lifecycle, from planning and project context to testing and delivery.",
    slug: "ai-coding-with-claude",
    number: "02",
  },
  {
    name: "AI Coding Agent with Codex",
    audience: "For developers",
    summary:
      "Build an engineering workflow with Codex, including project instructions, sandbox boundaries, and approval policies.",
    slug: "ai-coding-agent-codex",
    number: "03",
  },
  {
    name: "AI Coding Agent",
    audience: "For developers & tech leads",
    summary:
      "Learn the principles behind effective coding agents and choose a workflow that fits your team and tools.",
    slug: "ai-coding-agent",
    number: "04",
  },
];

export const certificates = [
  {
    name: "ISO/IEC 29110",
    image: "/certifications/iso-29110.png",
    detail: "Software engineering process",
  },
  {
    name: "WCAG 2.2",
    image: "/certifications/wcag.png",
    detail: "Web accessibility standards",
  },
];

export const customerLogos = [
  { file: "ktn.png", name: "Kantana" },
  { file: "ddg.png", name: "DDG Jewelry" },
  { file: "tlt.png", name: "Toyota Leasing Thailand" },
  { file: "amt.png", name: "Amity" },
  { file: "pmg.png", name: "PMG Corporation" },
  { file: "rid.png", name: "Royal Irrigation Department" },
  { file: "989.png", name: "989 HR Solution" },
  { file: "aes.png", name: "AESTEC" },
  { file: "fias.png", name: "Fynncorp" },
  { file: "hap.png", name: "happycard.io" },
  { file: "lns.png", name: "Law Nextstep" },
  { file: "per.png", name: "Permit+" },
  { file: "qas.png", name: "Qashup" },
  { file: "muz.png", name: "MUZ" },
  { file: "sml.png", name: "Smiley Assistance" },
  { file: "kcp.png", name: "KCP" },
  { file: "apo.png", name: "APO" },
  { file: "nnm.png", name: "NNM" },
  { file: "trp.png", name: "Teeraporn" },
  { file: "sss.png", name: "ThaiHealth" },
  { file: "ipac.png", name: "IPAC" },
  { file: "am.png", name: "aommoney" },
  { file: "koph.png", name: "Koph" },
  { file: "top.png", name: "Totop" },
  { file: "mom.png", name: "Mummily" },
  { file: "dtl.png", name: "Dental Land" },
  { file: "bbq.png", name: "BAR-BQ Resort" },
  { file: "local.png", name: "The Local" },
  { file: "uoe.png", name: "UOE4289" },
  { file: "ppg.png", name: "Plodpai Guard" },
  { file: "pir.png", name: "Pi-R-Square" },
  { file: "tpa.png", name: "Thai Programmer Association" },
  { file: "dte.png", name: "Digital Tech Entrepreneur Association" },
  { file: "des.png", name: "Design Alternative" },
  { file: "avos.png", name: "AIVOS" },
];

export const channels = [
  {
    name: "YouTube",
    label: "@code-passion",
    href: "https://www.youtube.com/@code-passion",
  },
  { name: "LINE OA", label: "@codepassion", href: company.contactUrl },
  {
    name: "Facebook",
    label: "CodePassion",
    href: "https://www.facebook.com/codepassion.co",
  },
  {
    name: "TikTok",
    label: "@codepassion",
    href: "https://www.tiktok.com/@codepassion",
  },
];

/** Names carried over from the technology section at https://codepassion.co/. */
export const technologyLayers = [
  {
    number: "01",
    name: "Infrastructure",
    description: "Cloud, deployment & hosting",
    items: [
      "AWS",
      "Google Cloud",
      "DigitalOcean",
      "Coolify",
      "Supabase",
      "Cloudflare",
    ],
  },
  {
    number: "02",
    name: "Presentation",
    description: "Frontend frameworks & API gateway",
    items: ["NestJS", "Next.js", "Supabase", "n8n"],
  },
  {
    number: "03",
    name: "Application",
    description: "Runtime & application logic",
    items: ["Nginx", "Flutter", "WordPress", "Astro"],
  },
  {
    number: "04",
    name: "Domain",
    description: "Data persistence & query layer",
    items: ["TypeORM", "Drizzle ORM"],
  },
];

/** Original logo URLs from the current company website. */
export const technologyLogos: Record<string, string> = {
  AWS: "https://img.icons8.com/color/96/amazon-web-services.png",
  "Google Cloud": "https://cdn.simpleicons.org/googlecloud/4285F4",
  DigitalOcean: "https://cdn.simpleicons.org/digitalocean/0080FF",
  Coolify: "https://cdn.simpleicons.org/coolify/6D28D9",
  Supabase: "https://cdn.simpleicons.org/supabase/3FCF8E",
  Cloudflare: "https://cdn.simpleicons.org/cloudflare/F38020",
  NestJS: "https://cdn.simpleicons.org/nestjs/E0234E",
  "Next.js": "https://cdn.simpleicons.org/nextdotjs/171717",
  n8n: "https://cdn.simpleicons.org/n8n/FF6D5A",
  Nginx: "https://cdn.simpleicons.org/nginx/009639",
  Flutter: "https://cdn.simpleicons.org/flutter/02569B",
  WordPress: "https://cdn.simpleicons.org/wordpress/21759B",
  Astro: "https://cdn.simpleicons.org/astro/FF5D01",
  TypeORM: "https://cdn.simpleicons.org/typeorm/3FCF8E",
  "Drizzle ORM": "https://cdn.simpleicons.org/drizzle/C5F74F",
};
