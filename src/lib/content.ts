// Central content for the Daccotta site.
// Anything marked `sample: true` is placeholder content and must be replaced
// with real, approved client material before launch.

export const site = {
  name: "Daccotta",
  domain: "daccotta.com",
  tagline:
    "We ideate, design, build and scale the automations that run your business.",
  description:
    "Daccotta is an agentic implementation company. We ideate, design, build and scale AI automations, apps and integrations for startups and growing businesses — and we maintain them after launch.",
  email: "siddharthguptaatwork@gmail.com",
  // TODO: replace with the Cal.com booking link; falls back to email until then.
  bookingUrl:
    "mailto:siddharthguptaatwork@gmail.com?subject=Free%20solution%20consultation",
};

// Companies individual team members have worked at/with. Shown subtly as "Team members from".
export const socials = {
  x: "https://x.com/siddgupta007",
  linkedin: "https://www.linkedin.com/in/siddharthgupta007/",
};

export const clients = [
  "Creator Engine",
  "MAKE / DO",
  "Times of India",
  "Cybership",
];

// Partner programmes, as stated by Daccotta.
export const partners = [
  "Anthropic",
  "OpenAI",
  "Microsoft for Startups",
  "Hermes",
];

export const stats = [
  { value: "11+", label: "Projects" },
  { value: "20+", label: "Team" },
  { value: "4", label: "Countries" },
];

export const countries = ["Germany", "United States", "Canada", "India"];

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Method", href: "/method" },
  { label: "Company", href: "/company" },
  { label: "Insights", href: "/insights" },
];

export type Service = {
  slug: string;
  index: string;
  name: string;
  short: string;
  summary: string;
  lead?: boolean;
  outcomes: string[];
  deliverables: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "ai-automation",
    index: "01",
    name: "AI Automation",
    short: "Agents that run the work behind your business.",
    summary:
      "We map the workflows that eat your team's week, then replace them with agents that read, decide and act inside the tools you already use. People stay in the loop for judgment; agents take the repetition.",
    lead: true,
    outcomes: [
      "Hours of manual ops work returned to the team each week",
      "Faster response and cycle times on every automated workflow",
      "A live dashboard of every agent, run and exception",
    ],
    deliverables: [
      "Workflow audit and automation roadmap",
      "Production agents with human-in-the-loop review",
      "Monitoring, alerting and weekly improvement cycles",
      "Runbooks and team enablement",
    ],
    stack: ["Claude", "OpenAI", "n8n", "Temporal", "Python", "Postgres"],
  },
  {
    slug: "ai-agents",
    index: "02",
    name: "AI Agents & LLM Apps",
    short: "Copilots, assistants and agentic products.",
    summary:
      "Customer-facing assistants, internal knowledge agents and AI-native product features — grounded in your data, evaluated before they ship, and observable after.",
    outcomes: [
      "Answers grounded in your own documents and systems",
      "Evaluation suites that catch regressions before users do",
      "Cost and latency budgets set and held",
    ],
    deliverables: [
      "Retrieval and tool-use architecture",
      "Evaluation harness and guardrails",
      "Chat, voice or embedded UI",
      "Usage analytics and feedback loops",
    ],
    stack: ["Claude", "MCP", "pgvector", "TypeScript", "Python"],
  },
  {
    slug: "web-apps",
    index: "03",
    name: "Web Apps",
    short: "Platforms, portals and internal tools.",
    summary:
      "Fast, accessible web products built on a modern stack — from internal ops consoles to customer platforms — designed and engineered by one team.",
    outcomes: [
      "From brief to production in weeks, shipped weekly after",
      "Core Web Vitals in the green",
      "A codebase your own team can own",
    ],
    deliverables: [
      "Product design",
      "Frontend and backend engineering",
      "Auth, billing and admin",
      "CI/CD and hosting",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node", "Postgres", "Vercel"],
  },
  {
    slug: "mobile-apps",
    index: "04",
    name: "Mobile Apps",
    short: "iOS and Android, one codebase.",
    summary:
      "Cross-platform apps with native feel, offline support and on-device AI where it matters — through to App Store and Play Store release.",
    outcomes: [
      "One codebase across iOS and Android",
      "Release pipelines from day one",
      "Crash-free sessions tracked",
    ],
    deliverables: [
      "UX and UI design",
      "React Native / Expo build",
      "Push, payments and analytics",
      "Store submission",
    ],
    stack: ["React Native", "Expo", "Swift", "Kotlin"],
  },
  {
    slug: "integrations",
    index: "05",
    name: "Integrations",
    short: "Your systems, finally talking to each other.",
    summary:
      "CRMs, ERPs, payment rails, data warehouses and the long tail of SaaS — connected with reliable, monitored pipelines instead of brittle scripts.",
    outcomes: [
      "One source of truth across tools",
      "Retries, alerts and audit logs built in",
      "No more copy-paste between systems",
    ],
    deliverables: [
      "Systems map",
      "API and webhook integrations",
      "Data sync and ETL",
      "Monitoring",
    ],
    stack: ["REST", "GraphQL", "Webhooks", "Salesforce", "HubSpot", "Stripe"],
  },
  {
    slug: "hardware",
    index: "06",
    name: "Hardware & IoT",
    short: "AI that reaches the physical world.",
    summary:
      "When a project needs the physical world, we bring in specialist hardware partners and wire their sensors and devices into your software and agents.",
    outcomes: [
      "Real-world data flowing into your agents",
      "Edge inference where latency matters",
      "Fleet monitoring and OTA updates",
    ],
    deliverables: [
      "Delivered with hardware partners",
      "Device-to-cloud connectivity",
      "Agents acting on sensor data",
      "Device dashboards",
    ],
    stack: ["ESP32", "Raspberry Pi", "MQTT", "Edge AI"],
  },
];

export const method = [
  {
    index: "01",
    name: "Ideate",
    time: "Free consultation",
    body: "We start with a free solution consultation: how your business runs today, where the hours go, and which ideas are worth automating first.",
  },
  {
    index: "02",
    name: "Design",
    time: "Week 1–2",
    body: "We design the workflow, the agent and the screens around how your team actually works — and agree what success looks like.",
  },
  {
    index: "03",
    name: "Build",
    time: "Week 2–6",
    body: "We build it into the tools you already use, ship in small weekly releases, and test it on your real work before it goes live.",
  },
  {
    index: "04",
    name: "Scale",
    time: "Ongoing",
    body: "We maintain, monitor and improve what we build, then scale it to the next workflow. You are never left holding a system nobody runs.",
  },
];

export const principles = [
  {
    name: "Own the outcome",
    body: "We are measured on what runs in your business, not on hours billed or decks delivered.",
  },
  {
    name: "Ship weekly",
    body: "Small releases, every week. You see progress in your tools, not in a status report.",
  },
  {
    name: "Built for you",
    body: "Every system is shaped around your team, data and edge cases — not a template.",
  },
  {
    name: "Agents with humans",
    body: "Agents take the repetition; people keep the judgment. Every agent has a human owner.",
  },
];

export const departments = [
  {
    name: "Startups",
    items: [
      "Ops and support agents",
      "Internal tools and dashboards",
      "MVP web and mobile apps",
    ],
  },
  {
    name: "Production houses",
    items: [
      "Thumbnail and edit pipelines",
      "Client briefs to task boards",
      "Asset delivery tracking",
    ],
  },
  {
    name: "Ad and billboard vendors",
    items: [
      "Site availability and booking",
      "Proof-of-display reports",
      "Invoice and renewal reminders",
    ],
  },
  {
    name: "Salons and studios",
    items: [
      "WhatsApp booking assistant",
      "Reminders and no-show follow-up",
      "Reviews and rebooking",
    ],
  },
  {
    name: "Consultants and advisors",
    items: [
      "Client intake and scheduling",
      "Session notes to action plans",
      "Follow-up sequences",
    ],
  },
  {
    name: "Agencies",
    items: [
      "Lead research and outreach",
      "Reporting on autopilot",
      "Content production flows",
    ],
  },
];

export const engagements = [
  {
    name: "Consultation",
    term: "Free",
    body: "A free solution consultation. We map one workflow with you and tell you honestly what an agent or app can do for it.",
    points: [
      "No cost, no commitment",
      "A clear plan for your first automation",
      "Scope and timeline, tailored to you",
    ],
  },
  {
    name: "Custom build",
    term: "Per project",
    body: "We ideate, design and build the solution around your business. Every build is scoped and quoted individually.",
    points: [
      "Shaped around your tools and team",
      "Weekly releases you can see",
      "Tested on your real work",
    ],
    featured: true,
  },
  {
    name: "Maintain & scale",
    term: "Ongoing",
    body: "We maintain and monitor what we built, fix what breaks and keep adding the next automation.",
    points: [
      "Monitoring and fixes",
      "Regular improvements",
      "Next workflows, scaled in",
    ],
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  /** How the work was delivered — keeps attribution honest. */
  context: string;
  period: string;
  sector: string;
  title: string;
  service: string;
  metric: { value: string; label: string };
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  /** Hard problems we hit and how we solved them. */
  deepDive?: { title: string; body: string }[];
  stack: string[];
  sample?: true;
};

// gudswap is real work; entries marked `sample: true` are illustrative and should be replaced.
// Employer work (Times of India, Cybership, MAKE / DO) is intentionally NOT shown as case studies —
// those brands appear only as a quiet "Team members from" line.
export const cases: CaseStudy[] = [
  {
    slug: "donation-pickup-platform",
    client: "gudswap",
    context: "Backend and frontend built by a Daccotta team member.",
    period: "Oct – Dec 2024",
    sector: "Sustainability · Consumer",
    title:
      "A serverless platform for clothing-donation pickups and society drives",
    service: "Web Apps · Integrations",
    metric: { value: "3", label: "core flows, fully self-serve" },
    summary:
      "Residents book a pickup or organise a drive for their housing society. The landing page updates itself with impact stats and seasonal campaigns.",
    challenge:
      "Pickups and drives were organised by hand, and the site needed fresh campaigns and impact numbers without a developer redeploying every time.",
    approach: [
      "Built the API on AWS Lambda: pickup registration, society drives and contact",
      "Connected AWS RDS Postgres with a shared schema across services",
      "Served landing-page content as JSON, with hero themes that switch for Diwali and New Year",
      "Calculated impact (kg saved, water saved, CO₂ prevented) from donation counts",
      "Designed and built the frontend: landing, pickup request and about",
    ],
    results: [
      { value: "Serverless", label: "AWS Lambda + RDS" },
      { value: "Auto", label: "seasonal campaigns" },
      { value: "Live", label: "impact stats on the homepage" },
    ],
    stack: [
      "AWS Lambda",
      "Express",
      "TypeScript",
      "Postgres (RDS)",
      "Next.js",
      "shadcn/ui",
      "Framer Motion",
    ],
  },
  {
    slug: "production-house-pipeline",
    context: "Illustrative example of the kind of system we build.",
    period: "Sample",
    stack: ["Next.js", "Claude", "n8n", "Postgres", "Google Drive API"],
    client: "Sample: Video production house",
    sector: "Media production",
    title: "A thumbnail and edit pipeline for a studio serving big creators",
    service: "AI Automation",
    metric: { value: "60%", label: "less coordination time" },
    summary:
      "Briefs, drafts, revisions and delivery, moved out of chat threads into one automated pipeline.",
    challenge:
      "Editors and designers lost hours chasing briefs, versions and approvals across WhatsApp, email and Drive.",
    approach: [
      "Mapped the brief-to-delivery flow for thumbnails and edits",
      "Built an intake agent that turns client messages into structured tasks",
      "Automated version tracking, approvals and delivery links",
      "Maintained and extended it as the studio grew",
    ],
    results: [
      { value: "60%", label: "less coordination time" },
      { value: "2×", label: "projects per editor" },
      { value: "4 wks", label: "to go live" },
    ],
    sample: true,
  },
  {
    slug: "billboard-vendor-ops",
    context: "Illustrative example of the kind of system we build.",
    period: "Sample",
    stack: ["Next.js", "Postgres", "Claude", "Stripe", "WhatsApp API"],
    client: "Sample: Billboard advertising vendor",
    sector: "Outdoor advertising",
    title:
      "Booking, proof-of-display and invoicing on autopilot for a billboard vendor",
    service: "AI Automation · Web Apps",
    metric: { value: "12 hrs", label: "saved every week" },
    summary:
      "One dashboard for site availability, with agents that send proofs and invoices automatically.",
    challenge:
      "Availability lived in spreadsheets, and proof-of-display photos and invoices were sent by hand.",
    approach: [
      "Built a site inventory and booking dashboard",
      "Agent compiles proof-of-display reports from field photos",
      "Automated invoices and renewal reminders",
    ],
    results: [
      { value: "12 hrs", label: "saved every week" },
      { value: "0", label: "missed renewals" },
      { value: "1", label: "dashboard instead of 6 sheets" },
    ],
    sample: true,
  },
  {
    slug: "salon-booking-assistant",
    context: "Illustrative example of the kind of system we build.",
    period: "Sample",
    stack: ["WhatsApp API", "Claude", "Google Calendar", "Supabase"],
    client: "Sample: Beauty salon",
    sector: "Local business",
    title: "A WhatsApp booking assistant that fills a salon's calendar",
    service: "AI Agents & LLM Apps",
    metric: { value: "35%", label: "fewer no-shows" },
    summary:
      "Customers book, reschedule and get reminders on WhatsApp, without staff answering the phone.",
    challenge:
      "Staff answered booking calls mid-appointment, and no-shows left gaps in the day.",
    approach: [
      "WhatsApp booking agent connected to the calendar",
      "Reminders and easy rescheduling",
      "Review and rebooking follow-ups",
    ],
    results: [
      { value: "35%", label: "fewer no-shows" },
      { value: "24/7", label: "booking availability" },
      { value: "3 wks", label: "to go live" },
    ],
    sample: true,
  },
  {
    slug: "career-advisor-workflow",
    context: "Illustrative example of the kind of system we build.",
    period: "Sample",
    stack: ["Cal.com", "Claude", "Notion API", "Stripe", "n8n"],
    client: "Sample: Career advisor",
    sector: "Professional services",
    title: "Intake, sessions and follow-ups automated for a career advisor",
    service: "AI Automation · Integrations",
    metric: { value: "8 hrs", label: "back every week" },
    summary:
      "From first enquiry to session notes and action plans, the admin now runs itself.",
    challenge:
      "Scheduling, note-taking and follow-up emails took more time than the advising itself.",
    approach: [
      "Intake form and scheduling flow",
      "Agent turns session notes into action plans",
      "Automated follow-up sequences",
    ],
    results: [
      { value: "8 hrs", label: "back every week" },
      { value: "100%", label: "clients get a written plan" },
      { value: "2 wks", label: "to go live" },
    ],
    sample: true,
  },
];

export const posts = [
  {
    slug: "agents-need-owners",
    title: "Every agent needs a human owner",
    date: "2026-12-10",
    tag: "Field notes",
    excerpt:
      "The agents that survive production are the ones with a named person accountable for them. Here is how we set that up.",
  },
  {
    slug: "pilots-that-die",
    title: "Why most AI pilots die in week six",
    date: "2026-11-24",
    tag: "Point of view",
    excerpt:
      "Pilots fail at the handover, not the demo. Shipping weekly into real systems is the fix.",
  },
  {
    slug: "evals-before-features",
    title: "Write the evals before the features",
    date: "2026-11-02",
    tag: "Engineering",
    excerpt:
      "A 200-case evaluation set is the cheapest insurance an LLM product can buy.",
  },
];

export const roles = [
  {
    title: "Forward-Deployed AI Engineer",
    team: "Engineering",
    location: "Remote",
  },
  {
    title: "Full-Stack Engineer (Next.js)",
    team: "Engineering",
    location: "Remote",
  },
  { title: "Automation Strategist", team: "Delivery", location: "Remote" },
  { title: "Product Designer", team: "Design", location: "Remote" },
];

export const stack = [
  "Claude",
  "OpenAI",
  "MCP",
  "n8n",
  "Temporal",
  "Next.js",
  "React Native",
  "Python",
  "Postgres",
  "AWS",
  "Vercel",
  "Stripe",
];
