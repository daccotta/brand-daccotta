// Central content for the Daccotta site.
// Anything marked `sample: true` is placeholder content and must be replaced
// with real, approved client material before launch.

export const site = {
  name: "Daccotta",
  domain: "daccotta.com",
  tagline: "We build the agents that run your business.",
  description:
    "Daccotta is an agentic implementation company. We design, ship and operate AI automations, apps and integrations — and we own the outcome.",
  email: "hello@daccotta.com", // TODO: confirm lead inbox
  bookingUrl: "#", // TODO: Cal.com / Calendly link
};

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
      "Sensors, devices and edge compute wired into your software and agents — prototypes through to small production runs.",
    outcomes: ["Real-world data flowing into your agents", "Edge inference where latency matters", "Fleet monitoring and OTA updates"],
    deliverables: ["Prototyping", "Firmware", "Edge and cloud connectivity", "Device dashboards"],
    stack: ["ESP32", "Raspberry Pi", "MQTT", "Edge AI"],
  },
];

export const method = [
  {
    index: "01",
    name: "Map",
    time: "Week 1–2",
    body: "We sit with your team, trace how work actually moves, and find the five workflows where an agent pays back fastest.",
  },
  {
    index: "02",
    name: "Ship",
    time: "Week 2–6",
    body: "A working agent in production against your real systems — then a new release every week. No slideware, no pilots that die.",
  },
  {
    index: "03",
    name: "Run",
    time: "Ongoing",
    body: "We operate what we build: monitoring, evaluations, incident response and cost control. We are on the hook for it working.",
  },
  {
    index: "04",
    name: "Compound",
    time: "Every quarter",
    body: "Each workflow we automate makes the next one cheaper. We review results with you and pick the next targets.",
  },
];

export const principles = [
  { name: "Own the outcome", body: "We are measured on what runs in production, not on hours billed or decks delivered." },
  { name: "Ship weekly", body: "Small releases, every week. You see progress in your tools, not in a status report." },
  { name: "Built for you", body: "Every system is shaped around your team, data and edge cases — not a template." },
  { name: "Agents with humans", body: "Agents take the repetition; people keep the judgment. Every agent has a human owner." },
];

export const departments = [
  { name: "Operations", items: ["Order and ticket routing", "Vendor intake", "Report generation"] },
  { name: "Finance", items: ["Invoice processing", "Reconciliation", "Spend analysis"] },
  { name: "Sales", items: ["Lead research", "CRM hygiene", "Proposal drafts"] },
  { name: "Support", items: ["Ticket triage", "Knowledge agents", "Conversation QA"] },
  { name: "Marketing", items: ["Content production", "Localisation", "Campaign reporting"] },
  { name: "People", items: ["Candidate screening", "Onboarding flows", "Policy Q&A"] },
];

export const engagements = [
  {
    name: "Sprint",
    term: "4–6 weeks",
    body: "One high-value workflow mapped, built and in production. The fastest way to see what we do.",
    points: ["Fixed scope and price", "Production agent at the end", "Handover or move to Run"],
  },
  {
    name: "Run",
    term: "Monthly",
    body: "We operate and improve your agents and ship new automations every month.",
    points: ["Monitoring and on-call", "Weekly releases", "Quarterly roadmap review"],
    featured: true,
  },
  {
    name: "Embedded team",
    term: "Quarterly",
    body: "A dedicated pod of engineers and a lead working inside your org on a larger programme.",
    points: ["Dedicated pod", "Your tools, your rituals", "Knowledge transfer built in"],
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  title: string;
  service: string;
  metric: { value: string; label: string };
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  sample: true;
};

// SAMPLE case studies — illustrative only. Replace with real, approved work.
export const cases: CaseStudy[] = [
  {
    slug: "logistics-ops-agents",
    client: "Sample: Logistics operator",
    sector: "Logistics",
    title: "Ops agents that route 2,000 shipment exceptions a week",
    service: "AI Automation",
    metric: { value: "70%", label: "less manual triage" },
    summary: "Exception emails, carrier portals and a TMS, unified behind one agent that reads, classifies and acts.",
    challenge:
      "An eight-person ops team spent most of each day reading carrier emails and re-keying updates into the TMS.",
    approach: [
      "Mapped 14 exception types and their resolution paths",
      "Built a classification and action agent with human approval for edge cases",
      "Connected email, carrier APIs and the TMS",
      "Moved to Run: weekly releases and exception review",
    ],
    results: [
      { value: "70%", label: "less manual triage" },
      { value: "6 min", label: "median time to resolution" },
      { value: "5 wks", label: "to production" },
    ],
    sample: true,
  },
  {
    slug: "fintech-support-copilot",
    client: "Sample: Fintech scale-up",
    sector: "Financial services",
    title: "A support copilot grounded in 4,000 policy documents",
    service: "AI Agents & LLM Apps",
    metric: { value: "3×", label: "faster first response" },
    summary: "Agents draft answers with citations; humans approve in one click.",
    challenge: "Support volume tripled after launch while policy answers lived across wikis, PDFs and Slack.",
    approach: [
      "Indexed policies with retrieval and freshness checks",
      "Built an evaluation suite of 600 real tickets",
      "Shipped a copilot inside the existing helpdesk",
    ],
    results: [
      { value: "3×", label: "faster first response" },
      { value: "92%", label: "drafts accepted" },
      { value: "0", label: "new tools for agents to learn" },
    ],
    sample: true,
  },
  {
    slug: "retail-integration-platform",
    client: "Sample: Retail brand",
    sector: "Retail",
    title: "One integration layer across store, warehouse and CRM",
    service: "Integrations",
    metric: { value: "12", label: "systems connected" },
    summary: "Replaced 30 brittle scripts with monitored pipelines and a single customer record.",
    challenge: "Orders, stock and customer data drifted between twelve systems, with nightly CSV fixes.",
    approach: ["Systems map and data contracts", "Event-driven sync with retries and alerts", "Ops console for exceptions"],
    results: [
      { value: "12", label: "systems connected" },
      { value: "99.9%", label: "sync success rate" },
      { value: "0", label: "nightly CSV fixes" },
    ],
    sample: true,
  },
  {
    slug: "field-service-mobile",
    client: "Sample: Field services company",
    sector: "Industrial",
    title: "A mobile app and edge sensors for 300 field technicians",
    service: "Mobile Apps · Hardware",
    metric: { value: "40%", label: "fewer repeat visits" },
    summary: "Offline-first app, sensor readings on site and an agent that drafts the job report.",
    challenge: "Technicians filled paper forms and repeat visits were common because readings were missed.",
    approach: ["Offline-first React Native app", "Bluetooth sensor kit", "Report-drafting agent"],
    results: [
      { value: "40%", label: "fewer repeat visits" },
      { value: "15 min", label: "saved per job" },
      { value: "300", label: "technicians live" },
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
