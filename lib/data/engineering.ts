export interface EngineeringLayer {
  key: string;
  number: string;
  title: string;
  peek: string;
  intro: string;
  context: string;
  tags: string[];
}

export const ENGINEERING_LAYERS: EngineeringLayer[] = [
  {
    key: "frontend",
    number: "01",
    title: "Frontend",
    peek: "React.js · Next.js · Tailwind CSS",
    intro: "Interfaces built for the people who use them.",
    context:
      "Provider and customer dashboards for Servyst, a mobile-first rider UI for Kriwheel built for low-end Android devices on slow connections, and Figma-to-production delivery accurate to the pixel at LoubbyAI and The Factory Place.",
    tags: ["React.js", "Next.js", "Tailwind CSS", "Styled Components", "HTML5", "CSS3"],
  },
  {
    key: "backend",
    number: "02",
    title: "Backend",
    peek: "Node.js · NestJS · JWT · RBAC",
    intro: "APIs and services that hold up under real traffic - and the auth layer guarding them.",
    context:
      "The modular-monolith NestJS backend at Locoomo, the escrow-based marketplace API at Servyst, and OAuth/OTP onboarding flows built at LoubbyAI.",
    tags: [
      "Node.js",
      "Express.js",
      "NestJS",
      "TypeScript",
      "RESTful API Design",
      "JWT",
      "RBAC",
      "Google OAuth",
      "OTP",
      "Data Encryption",
    ],
  },
  {
    key: "data",
    number: "03",
    title: "Data",
    peek: "PostgreSQL · MongoDB · Redis · PostGIS",
    intro: "Schemas and queries designed for correctness first, speed second - speed still matters.",
    context:
      "PostGIS-backed proximity search at Locoomo, Redis caching for high-frequency reads at TRIIBE and Servyst, and roughly a 20% API latency reduction through query tuning at The Factory Place.",
    tags: ["PostgreSQL", "MongoDB", "Redis", "PostGIS", "Query Optimisation", "Data Modelling"],
  },
  {
    key: "infra",
    number: "04",
    title: "Infrastructure",
    peek: "Nginx · SSL/TLS · fail2ban · CI/CD",
    intro: "The part most engineers hand off. I provision it, harden it, and carry the pager.",
    context:
      "Production VPS provisioning and hardening for Servyst, TRIIBE, The Factory Place, and my own client acquisition system - Nginx, SSL/TLS, fail2ban, SSH hardening - with zero downtime incidents to date.",
    tags: [
      "VPS Provisioning",
      "Nginx",
      "SSL/TLS",
      "fail2ban",
      "SSH hardening",
      "DNS",
      "Firewall config",
      "PM2",
      "Docker",
      "GitHub Actions CI/CD",
      "Sentry",
    ],
  },
  {
    key: "arch",
    number: "05",
    title: "Architecture",
    peek: "Event sourcing · Outbox · Idempotency",
    intro: "Decisions that hold up after the demo - enforced in CI, not just in a doc.",
    context:
      "The event-sourced order state machine and CI-enforced module boundaries at Locoomo; the escrow release logic and GPT-4o provider-matching system at Servyst; provider-agnostic payment adapters across Paystack, Stripe, and Flutterwave.",
    tags: [
      "Event-sourced state machines",
      "Modular-monolith design",
      "Transactional outbox",
      "Webhook idempotency & reconciliation",
      "dependency-cruiser boundaries",
      "Payment architecture",
      "GPT-4o system design",
    ],
  },
];
