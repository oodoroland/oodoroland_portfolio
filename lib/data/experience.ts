export interface ExperienceStat {
  prefix?: string;
  target: number;
  suffix?: string;
  caption: string;
}

export interface ExperienceEntry {
  key: string;
  hash: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  badge: string;
  context: string;
  bullets: string[];
  tags: string[];
  stat?: ExperienceStat;
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    key: "locoomo",
    hash: "f3a09e2",
    role: "Backend Engineer",
    company: "Locoomo",
    period: "2026 · 2mo",
    badge: "CONTRACT · REMOTE",
    context: "Cloud warehousing & last-mile logistics platform, Lagos pilot · sole backend engineer",
    bullets: [
      "Built a **modular-monolith NestJS/TypeORM backend** — event-sourced order state machine with an append-only audit log, meeting a 7-year regulatory retention requirement",
      "Designed **PostGIS-backed proximity search** and pessimistic capacity locking for pickup/drop-off hubs, preventing overbooked physical capacity",
      "Integrated Paystack behind a provider-agnostic adapter with HMAC-SHA512 **webhook verification** and a reconciliation poller that recovers dropped webhook payments",
      "Built a **transactional outbox** with a scheduled poller for notification delivery — durable retry, no external queue required",
      "Enforced module boundaries with **dependency-cruiser** across 10 feature modules — verified in CI, not just documented",
    ],
    tags: ["NestJS", "TypeORM", "PostGIS", "Paystack", "Cloudinary", "dependency-cruiser"],
  },
  {
    key: "servyst",
    hash: "8c14d0b",
    role: "Co-Founder & Tech Lead",
    company: "Servyst",
    period: "2025 · now",
    current: true,
    badge: "CURRENT",
    context: "AI-powered service marketplace, Nigeria · sole technical decision-maker · built alongside contract work",
    bullets: [
      "Designed and built the full **backend API and React/Next.js frontend** from zero — dashboards, marketplace, booking, and Paystack escrow held until work is confirmed complete",
      "Designed the **GPT-4o system prompt** and integration logic for AI-driven provider recommendations by service type, location, and profile data",
      "Built a dispute resolution and rating system processed before escrow release — **zero manual reconciliation**",
      "Provisioned and hardened the production VPS: Nginx, SSL/TLS, fail2ban, SSH hardening — **zero downtime incidents** to date",
      "Implemented Redis for performance-critical requests; owns all architecture, infrastructure, and product decisions",
    ],
    tags: ["React", "Next.js", "Node.js", "GPT-4o", "Paystack", "Redis", "Nginx"],
  },
  {
    key: "triibe",
    hash: "5b7e441",
    role: "Full-Stack Developer",
    company: "TRIIBE",
    period: "2025–26",
    badge: "FULL-TIME",
    context: "EdTech platform, remote · full-time · sole technical lead, directed one junior developer",
    bullets: [
      "Inherited a static HTML/CSS site; made the call to **migrate to a MERN stack** and led the full rebuild — directed one junior developer through review and architecture",
      "Designed the data model: social feed, course management, job board (**{{268}} active listings**), progress tracking, role-based dashboards",
      "Integrated Flutterwave and Paystack with webhook validation and idempotency keys, preventing duplicate charges across concurrent requests",
      "Provisioned and hardened a Contabo VPS from scratch — disabled root login and password SSH auth",
    ],
    tags: ["MERN", "Flutterwave", "Paystack", "Contabo VPS", "Sentry"],
    stat: { target: 268, caption: "ACTIVE JOB LISTINGS" },
  },
  {
    key: "loubbyai",
    hash: "2d9a1f6",
    role: "Full-Stack Developer",
    company: "LoubbyAI",
    period: "2025 · 6mo",
    badge: "CONTRACT",
    context: "AI-powered career platform · ~100-person company across engineering, product, and operations",
    bullets: [
      "Owned end-to-end delivery of an **AI job application feature** — resume and job description scored by GPT-4o, specific weaknesses surfaced",
      "Built an **AI resume editor** behind a payment gate — GPT-4o suggestions shown inline with reasoning, updating in real time",
      "Owned an agent marketplace onboarding flow: registration, Google OAuth, phone OTP, separate onboarding for sellers and buyers",
      "Built a school leavers job board frontend, matching Figma to production pixel-accurately",
    ],
    tags: ["GPT-4o", "Google OAuth", "OTP", "Figma → prod"],
  },
  {
    key: "factory",
    hash: "0a3c88d",
    role: "Full-Stack Developer",
    company: "The Factory Place",
    period: "2023–24",
    badge: "CONTRACT",
    context: "Internal factory management system · greenfield build",
    bullets: [
      "Joined with no existing web presence; built the full application from a Figma design — data modelling, UI, backend APIs, internal tooling",
      "Provisioned and configured a Hostinger VPS end to end, independently",
      "Reduced API response time by **{{20}}%** through endpoint profiling and targeted query optimisation",
      "Mentored one intern through the build phase while handling production fixes independently",
    ],
    tags: ["Figma → prod", "Hostinger VPS", "Query tuning"],
    stat: { prefix: "−", target: 20, suffix: "%", caption: "API RESPONSE TIME" },
  },
];
