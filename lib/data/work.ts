export interface WorkStage {
  title: string;
  meta: string;
  desc: string;
  bullets: string[];
  stack: string[];
}

export const WORK_STAGES: WorkStage[] = [
  {
    title: "Client Acquisition System",
    meta: "oodoroland.com · 2025 – Present",
    desc: "A production-grade freelance operating system — booking, proposals, invoices, and payments in one pipeline, with no manual step between a client's approval and a payment request.",
    bullets: [
      "A **multi-step booking engine** with real-time calendar availability, timezone detection, call type selection, and a contextual intake form — integrated with Google Calendar for automatic invite delivery",
      "A **proposal and approval system**: scoped proposals are created for a client, who approves with one click via a private link — the invoice is auto-generated and sent via Resend with zero manual handoff",
      "A **unified payment flow** combining Stripe (international) and Paystack (NGN), with automatic currency routing based on the proposal's currency",
      "A **script marketplace** with free and paid checkout, Cloudflare R2 signed download URLs, and a review system triggered on purchase confirmation",
      "Deployed on an Ubuntu VPS with Nginx, PM2, and GitHub Actions CI/CD — zero-downtime deploys, automated daily backups",
    ],
    stack: ["Next.js", "Node.js", "Stripe", "Paystack", "Resend", "Cloudflare R2", "Ubuntu VPS", "GitHub Actions"],
  },
  {
    title: "Kriwheel",
    meta: "Nigerian tricycle rider community & safety platform",
    desc: "A community platform for keke napep riders — real-time road incident reporting with a verified-reward incentive model, built mobile-first for low-end Android devices on slow connections.",
    bullets: [
      "The full platform from scratch — riders report road hazards, police checkpoints, and accidents in real time; nearby riders receive the alert immediately",
      "A **verified reporting incentive system** — riders earn per verified incident report, creating a self-sustaining data quality loop where the community validates submissions before rewards are released",
      "A **mobile-optimised rider UI** as the primary surface, built for performance and offline resilience on low-end Android devices and slow connections",
      "An admin dashboard for report verification, reward management, rider management, and incident analytics",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    title: "Cross Border Logistics",
    meta: "crossborderlogisticsinc.com",
    desc: "An end-to-end logistics management platform for a cross-border freight and shipping company, with role-based dashboards for admin, staff, and customer.",
    bullets: [
      "A **shipment tracking system** with real-time status updates across the full logistics lifecycle — order placed, in transit, customs clearance, out for delivery, delivered",
      "Role-based dashboards for three distinct user types: admin (full operations visibility), staff (assigned shipment handling), and customer (their own shipment history and live tracking)",
      "An order management system covering shipment creation, freight cost calculation, document uploads, and status progression",
      "**JWT authentication with role-based access control** — each role sees only the data and actions relevant to it, with no cross-role data exposure",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "EJS", "JWT"],
  },
];
