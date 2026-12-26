// Central content for the Daccotta site.
// Anything marked `sample: true` is placeholder content and must be replaced
// with real, approved client material before launch.

export const site = {
  name: "Daccotta",
  domain: "daccotta.com",
  tagline: "We ideate, design, build and scale the automations that run your business.",
  description:
    "Daccotta is an agentic implementation company. We ideate, design, build and scale AI automations, apps and integrations for startups and growing businesses — and we maintain them after launch.",
  email: "siddharthguptaatwork@gmail.com",
  // TODO: replace with the Cal.com booking link; falls back to email until then.
  bookingUrl: "mailto:siddharthguptaatwork@gmail.com?subject=Free%20solution%20consultation",
};

// Companies the team has built for (names only, set as text — no third-party logo files).
export const socials = {
  x: "https://x.com/siddgupta007",
  linkedin: "https://www.linkedin.com/in/siddharthgupta007/",
};

export const clients = ["Creator Engine", "MAKE / DO", "Times of India", "Cybership"];

// Partner programmes, as stated by Daccotta.
export const partners = ["Anthropic", "OpenAI", "Microsoft for Startups", "Hermes"];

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
    deliverables: ["Product design", "Frontend and backend engineering", "Auth, billing and admin", "CI/CD and hosting"],
    stack: ["Next.js", "React", "TypeScript", "Node", "Postgres", "Vercel"],
  },
  {
    slug: "mobile-apps",
    index: "04",
    name: "Mobile Apps",
    short: "iOS and Android, one codebase.",
    summary:
      "Cross-platform apps with native feel, offline support and on-device AI where it matters — through to App Store and Play Store release.",
    outcomes: ["One codebase across iOS and Android", "Release pipelines from day one", "Crash-free sessions tracked"],
    deliverables: ["UX and UI design", "React Native / Expo build", "Push, payments and analytics", "Store submission"],
    stack: ["React Native", "Expo", "Swift", "Kotlin"],
  },
  {
    slug: "integrations",
    index: "05",
    name: "Integrations",
    short: "Your systems, finally talking to each other.",
    summary:
      "CRMs, ERPs, payment rails, data warehouses and the long tail of SaaS — connected with reliable, monitored pipelines instead of brittle scripts.",
    outcomes: ["One source of truth across tools", "Retries, alerts and audit logs built in", "No more copy-paste between systems"],
    deliverables: ["Systems map", "API and webhook integrations", "Data sync and ETL", "Monitoring"],
    stack: ["REST", "GraphQL", "Webhooks", "Salesforce", "HubSpot", "Stripe"],
  },
  {
    slug: "hardware",
    index: "06",
    name: "Hardware & IoT",
    short: "AI that reaches the physical world.",
    summary:
      "When a project needs the physical world, we bring in specialist hardware partners and wire their sensors and devices into your software and agents.",
    outcomes: ["Real-world data flowing into your agents", "Edge inference where latency matters", "Fleet monitoring and OTA updates"],
    deliverables: ["Delivered with hardware partners", "Device-to-cloud connectivity", "Agents acting on sensor data", "Device dashboards"],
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
  { name: "Own the outcome", body: "We are measured on what runs in your business, not on hours billed or decks delivered." },
  { name: "Ship weekly", body: "Small releases, every week. You see progress in your tools, not in a status report." },
  { name: "Built for you", body: "Every system is shaped around your team, data and edge cases — not a template." },
  { name: "Agents with humans", body: "Agents take the repetition; people keep the judgment. Every agent has a human owner." },
];

export const departments = [
  { name: "Startups", items: ["Ops and support agents", "Internal tools and dashboards", "MVP web and mobile apps"] },
  { name: "Production houses", items: ["Thumbnail and edit pipelines", "Client briefs to task boards", "Asset delivery tracking"] },
  { name: "Ad and billboard vendors", items: ["Site availability and booking", "Proof-of-display reports", "Invoice and renewal reminders"] },
  { name: "Salons and studios", items: ["WhatsApp booking assistant", "Reminders and no-show follow-up", "Reviews and rebooking"] },
  { name: "Consultants and advisors", items: ["Client intake and scheduling", "Session notes to action plans", "Follow-up sequences"] },
  { name: "Agencies", items: ["Lead research and outreach", "Reporting on autopilot", "Content production flows"] },
];

export const engagements = [
  {
    name: "Consultation",
    term: "Free",
    body: "A free solution consultation. We map one workflow with you and tell you honestly what an agent or app can do for it.",
    points: ["No cost, no commitment", "A clear plan for your first automation", "Scope and timeline, tailored to you"],
  },
  {
    name: "Custom build",
    term: "Per project",
    body: "We ideate, design and build the solution around your business. Every build is scoped and quoted individually.",
    points: ["Shaped around your tools and team", "Weekly releases you can see", "Tested on your real work"],
    featured: true,
  },
  {
    name: "Maintain & scale",
    term: "Ongoing",
    body: "We maintain and monitor what we built, fix what breaks and keep adding the next automation.",
    points: ["Monitoring and fixes", "Regular improvements", "Next workflows, scaled in"],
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

// Real work by the Daccotta team, from the team's work records (Notion: WorkEx Report).
// Internal ticket IDs, colleague names and internal system names are deliberately left out.
export const cases: CaseStudy[] = [
  {
    slug: "newsroom-analytics-warehouse",
    client: "The Times of India",
    context: "Built in-house by a Daccotta team member as architect and primary engineer (≈84% of commits).",
    period: "Jul – Nov 2026",
    sector: "Media · Data",
    title: "One warehouse for six newsroom systems, tracing every article from draft to print",
    service: "AI Automation · Integrations",
    metric: { value: "122", label: "tables synced nightly, zero failures" },
    summary:
      "A raw → silver → gold data warehouse that follows each article through drafting, the CMS and the printed page, so editors and leadership can finally measure the newsroom.",
    challenge:
      "Six newsroom databases had no shared IDs and no documentation. Dashboard counts didn't match the CMS, and nobody could say where an article came from or how much it changed between draft and print.",
    approach: [
      "Catalogued all six source systems and documented 246 tables as a self-serve data catalogue",
      "Traced the count mismatch to timezone conversion, duplicate indexing and index gaps (≈0.01% error over 30K rows)",
      "Built a medallion warehouse: 123 raw tables, 8 dimensions, 8 facts and ≈20 gold views over 111 migrations",
      "Shipped a 12-month backfill plus nightly incremental sync, scaled from 34 to 122 tables",
      "Bridged IDs across systems and built a 600K+ event content-lifecycle dataset",
      "Added a Next.js dashboard (15 API routes), Slack alerting, Kubernetes deployment and 97 tests",
    ],
    results: [
      { value: "6", label: "newsroom systems unified" },
      { value: "600K+", label: "article lifecycle events traced" },
      { value: "100%", label: "reconciliation after recovering ≈3.4K missing articles" },
    ],
    deepDive: [
      {
        title: "A nightly job that died silently",
        body: "A new log table with no backfill tried an unbounded four-week pull, blew the 250 MB heap and crashed before alerting could fire. We capped cursors at two days, batched by bytes (4 MB) as well as rows, and alerted on crash. Three straight production runs came back clean.",
      },
      {
        title: "Timeouts and lost rows on 12M-row tables",
        body: "Offset and timestamp paging timed out and skipped records. We moved to indexed keyset pagination, added indexes on five source tables, plus retries and persisted cursors. Result: 122 of 122 tables syncing nightly in ≈23 minutes, with zero timeouts.",
      },
      {
        title: "Articles missing from the fact table",
        body: "Incremental transforms keyed on source timestamps missed backfilled rows. Switching to ingestion time and an article-log trigger recovered ≈3,387 articles; a month of data then reconciled exactly, 120,544 to 120,544.",
      },
    ],
    stack: ["Node.js", "TypeScript", "MariaDB", "Metabase API", "Zod", "Vitest", "Next.js", "Recharts", "Docker", "Kubernetes", "Slack"],
  },
  {
    slug: "live-stream-ocr-agent",
    client: "MAKE / DO",
    context: "Designed and built by the Daccotta team.",
    period: "2026",
    sector: "Esports · Live media",
    title: "Computer vision plus an AI agent that scores live FIFA streams in real time",
    service: "AI Automation · AI Agents",
    metric: { value: "4 hrs", label: "of continuous live stream, unattended" },
    summary:
      "A pipeline that watches a YouTube stream, reads the scoreboard frame by frame and lets an agent turn raw readings into clean scores, rounds and winners on a live dashboard.",
    challenge:
      "Tournament scores were tracked by hand while matches streamed. That was slow, error-prone and impossible to scale across long broadcasts.",
    approach: [
      "Sampled the live YouTube stream frame by frame",
      "Detected scoreboard regions with YOLOv8",
      "Read scores, rounds and timers with EasyOCR",
      "Added an agentic layer (Claude Haiku) to validate readings, resolve noise and decide state changes",
      "Pushed confirmed updates (score, round, winner, timestamps) to a live dashboard",
    ],
    results: [
      { value: "240 min", label: "continuous live processing" },
      { value: "4-stage", label: "vision → OCR → agent → dashboard" },
      { value: "Real-time", label: "scores, rounds and winners" },
    ],
    stack: ["YOLOv8", "EasyOCR", "Claude Haiku", "NestJS", "TypeScript", "Zod", "Redis", "Postgres"],
  },
  {
    slug: "election-data-pipeline",
    client: "The Times of India",
    context: "Pipeline built and owned in-house by a Daccotta team member for the data-journalism portal.",
    period: "Nov 2026",
    sector: "Media · Data journalism",
    title: "Seventy years of election results, scraped, validated and map-ready",
    service: "AI Automation · Integrations",
    metric: { value: "148K", label: "validated result rows" },
    summary:
      "A rerunnable scrape → transform → validate → push pipeline that turns decades of inconsistent Election Commission pages and PDFs into chart- and map-ready data.",
    challenge:
      "Historical assembly results were spread across old web pages and PDFs in four different layouts. Onboarding a state was manual, and matching by name could quietly merge two real constituencies.",
    approach: [
      "Scraped the legacy site, the new API and PDF/XLSX archives",
      "Transformed everything into auditable raw → silver CSV stages",
      "Validated against three independent sources before anything reached production",
      "Pushed in batched transactions with a run log, behind company SSO",
      "Turned onboarding a new state into one command, with a 427-line SOP",
      "Generated constituency GeoJSON maps for every state",
    ],
    results: [
      { value: "70+ yrs", label: "of results, 1951–2024" },
      { value: "6", label: "states delivered to production" },
      { value: "100%", label: "constituency map match (287 / 287)" },
    ],
    deepDive: [
      {
        title: "Stopping a data-loss path early",
        body: "A direct-SQL export deleted real data for ≈27 seats in a test environment. We stopped that approach and switched to matching on seat number for every state after.",
      },
      {
        title: "PDFs that fight back",
        body: "Footer text parsed as phantom candidates, missing sex markers, two-member seats from the 1950s and a fourth PDF layout were all handled centrally. One state's mismatches dropped from 29 to 1, and 69 phantom rows were removed.",
      },
    ],
    stack: ["Node 20", "Express", "Sequelize", "MySQL", "Python", "pdfplumber", "Playwright", "S3"],
  },
  {
    slug: "realtime-auction-and-events",
    client: "MAKE / DO",
    context: "Designed and built by the Daccotta team.",
    period: "2025 – 2026",
    sector: "Sports · Events",
    title: "A real-time player auction and an interactive event platform",
    service: "Web Apps",
    metric: { value: "10K+", label: "players in the live auction pool" },
    summary:
      "Two real-time products: a three-phase live auction for 100+ teams, and a next-generation event platform with games, check-ins and approvals built for 1,000+ concurrent users.",
    challenge:
      "Live auctions and in-person events break when hundreds of people act at the same second. Admins also need to pause, skip or correct things without stopping the room.",
    approach: [
      "Built a three-phase auction (key, live and open pool) on realtime subscriptions",
      "Gave admins realtime controls: resume, upload, skip turns",
      "Built event activities: QR scans, video, image upload, music, coupons, puzzles and quizzes",
      "Added a notification system with approvals",
      "Re-architected the event system to scale past 1,000 concurrent users",
    ],
    results: [
      { value: "100+", label: "teams bidding live" },
      { value: "10K+", label: "player pool" },
      { value: "1,000+", label: "concurrent event users" },
    ],
    stack: ["React", "TypeScript", "Supabase Realtime", "Prisma", "Zod", "Framer Motion"],
  },
  {
    slug: "commerce-ops-platform",
    client: "Cybership",
    context: "Built as part of the Cybership engineering team, with a Daccotta team member on full-stack and on-call.",
    period: "Feb 2025 – Jun 2026",
    sector: "E-commerce · Logistics",
    title: "Permissions, integrations and automation rules for a commerce fulfilment platform",
    service: "Integrations · AI Automation",
    metric: { value: "RBAC", label: "custom roles on every API route" },
    summary:
      "Core platform work for a fulfilment SaaS: role-based access end to end, new sales-channel and support integrations, rule-based automation and on-call reliability.",
    challenge:
      "A growing merchant base needed fine-grained permissions, more sales channels and fewer manual operations, without slowing down a platform already in production.",
    approach: [
      "Designed role-based access control with custom permission creation, wired into every API route",
      "Integrated TikTok Shop as a sales channel",
      "Connected customer forms to Slack for faster support",
      "Built automation rules and inventory cycle counts",
      "Denormalised hot database paths and revamped dialog UI",
      "Covered on-call with Grafana and Prometheus, Shopify reconciliation and automated GitHub changelogs",
    ],
    results: [
      { value: "2", label: "new integrations: TikTok Shop and Slack" },
      { value: "RBAC", label: "end to end, with custom roles" },
      { value: "On-call", label: "observability and reconciliation" },
    ],
    stack: ["Next.js", "TypeScript", "Postgres", "Railway", "Grafana", "Prometheus", "Shopify API", "TikTok Shop API", "Slack API"],
  },
  {
    slug: "donation-pickup-platform",
    client: "gudswap",
    context: "Backend and frontend built by a Daccotta team member.",
    period: "Oct – Dec 2024",
    sector: "Sustainability · Consumer",
    title: "A serverless platform for clothing-donation pickups and society drives",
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
    stack: ["AWS Lambda", "Express", "TypeScript", "Postgres (RDS)", "Next.js", "shadcn/ui", "Framer Motion"],
  },
];

export const posts = [
  {
    slug: "agents-need-owners",
    title: "Every agent needs a human owner",
    date: "2026-12-10",
    tag: "Field notes",
    excerpt: "The agents that survive production are the ones with a named person accountable for them. Here is how we set that up.",
  },
  {
    slug: "pilots-that-die",
    title: "Why most AI pilots die in week six",
    date: "2026-11-24",
    tag: "Point of view",
    excerpt: "Pilots fail at the handover, not the demo. Shipping weekly into real systems is the fix.",
  },
  {
    slug: "evals-before-features",
    title: "Write the evals before the features",
    date: "2026-11-02",
    tag: "Engineering",
    excerpt: "A 200-case evaluation set is the cheapest insurance an LLM product can buy.",
  },
];

export const roles = [
  { title: "Forward-Deployed AI Engineer", team: "Engineering", location: "Remote" },
  { title: "Full-Stack Engineer (Next.js)", team: "Engineering", location: "Remote" },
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
