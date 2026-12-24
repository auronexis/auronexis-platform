import {
  COMPANY_NAME,
  LEGAL_ROUTES,
  MARKETING_ROUTES,
  PRIMARY_CONTACT_EMAILS,
  SECURITY_EMAIL,
  SUPPORT_EMAIL,
} from "@/lib/company/contact";
import { PILOT_OFFER } from "@/lib/marketing/pilot-offer";
import { LAUNCH_OFFER } from "@/lib/marketing/launch-offer";

export const MARKETING_NAV = [
  { label: "Features", href: MARKETING_ROUTES.features },
  { label: "Solutions", href: MARKETING_ROUTES.solutions },
  { label: "Use cases", href: MARKETING_ROUTES.useCases },
  { label: "Enterprise", href: MARKETING_ROUTES.enterprise },
  { label: "Pricing", href: MARKETING_ROUTES.pricing },
  { label: "Security", href: MARKETING_ROUTES.security },
  { label: "Documentation", href: MARKETING_ROUTES.documentation },
] as const;

export const MARKETING_STATS = [
  { value: "6", label: "Solution areas", detail: "Health, risk, incident, SLA, executive dashboard, and automated client reporting." },
  { value: "3", label: "Public plan tiers", detail: "Professional, Business, and Enterprise subscriptions." },
  { value: "EU", label: "Deployment posture", detail: "EU-capable hosting with enterprise security controls." },
  { value: "24/7", label: "Portfolio visibility", detail: "Continuous operational dashboards — not 24/7 human support." },
] as const;

export const MARKETING_LOGO_CLOUD = [
  { name: "Managed service providers", category: "Operations" },
  { name: "IT consultancies", category: "Delivery" },
  { name: "Automation agencies", category: "AI workflows" },
  { name: "Multi-client service firms", category: "Portfolio" },
] as const;

export const MARKETING_TESTIMONIALS = [
  {
    quote:
      "Teams need one portfolio view for client health, overdue reports, and SLA risk — not another generic CRM.",
    role: "Operations leadership",
    organizationType: "Representative priority",
  },
  {
    quote:
      "Executive briefings should separate verified facts from recommendations before they reach clients.",
    role: "Delivery leadership",
    organizationType: "Representative priority",
  },
  {
    quote:
      "Procurement reviews go faster when AI usage, audit trails, and plan limits are documented.",
    role: "Client success leadership",
    organizationType: "Representative priority",
  },
] as const;

export const PLAN_COMPARISON_ROWS = [
  { feature: "AI copilot", professional: true, business: true, enterprise: "Unlimited credits" },
  { feature: "Automation builder & connectors", professional: true, business: true, enterprise: true },
  {
    feature: "Operational automation engine",
    professional: "—",
    business: true,
    enterprise: true,
  },
  { feature: "Risk & incident modules", professional: "—", business: true, enterprise: true },
  { feature: "SLA tracking", professional: "—", business: true, enterprise: true },
  { feature: "Profitability", professional: true, business: true, enterprise: true },
  { feature: "Priority support", professional: "—", business: "—", enterprise: true },
  { feature: "Custom limits", professional: "—", business: "—", enterprise: true },
] as const;

export type MarketingFeature = {
  title: string;
  description: string;
  problem: string;
  workflow: string;
  outcome: string;
  enterpriseValue: string;
  ctaLabel: string;
  ctaHref: string;
  planNote?: string;
};

export const FEATURES: readonly MarketingFeature[] = [
  {
    title: "Portfolio operations workspace",
    description: "One workspace for client health, alerts, reports, and delivery metrics.",
    problem: "Client signals are scattered across spreadsheets, inboxes, and disconnected tools.",
    workflow: "Monitor portfolio health, overdue work, and executive priorities from a single dashboard.",
    outcome: "Leadership sees what changed, which clients need attention, and what to do next.",
    enterpriseValue: "Faster operational decisions with role-based visibility and a complete activity history.",
    ctaLabel: "Explore executive dashboards",
    ctaHref: "/features/executive-dashboards",
  },
  {
    title: "Automated client reporting",
    description: "Templates, schedules, PDF export, and secure client portal delivery for agencies.",
    problem: "Recurring client reports are manual, inconsistent, and hard to prove on time.",
    workflow: "Draft, generate, publish, and schedule reports with client portal visibility controls.",
    outcome: "Predictable delivery and a published record of value for every client.",
    enterpriseValue: "Client-ready reporting with version history and portal-only publication rules.",
    ctaLabel: "See automated client reporting for agencies",
    ctaHref: "/solutions/ai-reporting",
  },
  {
    title: "Risk & incident management",
    description: "Track operational risks, NIS2-oriented incidents, and SLA breaches with audit trails.",
    problem: "Operational issues are tracked informally and escalate without portfolio context.",
    workflow: "Log risks and incidents, tie them to clients, and resolve with traceable status changes.",
    outcome: "Fewer surprises and a clear record for client and leadership reviews.",
    enterpriseValue: "Governance-ready risk and incident history with role-based access.",
    ctaLabel: "Review NIS2 incident management",
    ctaHref: "/solutions/incident-management",
    planNote: "Available on Business and Enterprise plans.",
  },
  {
    title: "Automation Workflows",
    description: "Build triggers, actions, and execution history without leaving the platform.",
    problem: "Repeatable operational work still depends on manual follow-up across teams.",
    workflow: "Define triggers and actions, monitor execution history, and connect delivery events.",
    outcome: "More consistent operations with less manual coordination.",
    enterpriseValue: "Repeatable automation with a full execution log for every run.",
    ctaLabel: "View automation features",
    ctaHref: "/features/automation",
    planNote:
      "Automation builder and connectors are included in every plan. The event-driven automation engine is included in Business and Enterprise.",
  },
  {
    title: "Integrations & Connectors",
    description: "Connect supported CRM, ticketing, messaging, and productivity systems through available connectors and integration workflows.",
    problem: "Client data lives in external systems that operations teams still reconcile by hand.",
    workflow: "Connect approved systems through the available connectors and use them in your automation workflows.",
    outcome: "Less copying between delivery tools and your client overview.",
    enterpriseValue: "A clear connector overview and integration workflows built for multi-client operations teams.",
    ctaLabel: "Browse integrations",
    ctaHref: "/integrations",
  },
  {
    title: "Predictive Intelligence",
    description: "Health scores, forecasts, and early warning signals for client portfolios.",
    problem: "Client deterioration is noticed too late to protect delivery quality and client relationships.",
    workflow: "Use adoption, success, and operational signals to surface priority clients and changes.",
    outcome: "Earlier intervention on at-risk clients and clearer executive narratives.",
    enterpriseValue: "Rule-based health scoring with evidence for every finding, plus optional AI assistance.",
    ctaLabel: "Explore AI Copilot",
    ctaHref: "/features/ai-copilot",
    planNote: "Advanced AI narrative features depend on your plan.",
  },
];

export const USE_CASES = [
  {
    title: "Marketing & digital agencies",
    description: "Show retainer clients the value of your work with a monthly report drafted from your data, and see which accounts are cooling off.",
    href: "/use-cases/marketing-agencies",
  },
  {
    title: "MSPs & IT service providers",
    description: "Keep incident records per contract, and track and report SLA performance (response and resolution times) for every client.",
    href: "/use-cases/msps",
  },
  {
    title: "Web & software agencies",
    description: "Keep maintenance and support contracts in view: incidents, risks, response times, and the next client update.",
    href: "/use-cases/software-agencies",
  },
  {
    title: "Recruitment & staffing firms",
    description: "See the status of every hiring client at a glance and send each one a regular update. A tool for your team, not an outsourcing service.",
    href: "/industries/recruitment",
  },
] as const;

export const PUBLIC_PRICING_PLANS = [
  {
    name: "Professional",
    /** Fallback only — public pages prefer catalog display helpers when available. */
    price: "€179",
    period: "/ month",
    productPath: "professional" as const,
    description: "For growing agencies with client portal delivery, integrations, automation workflows, and AI-assisted reporting.",
    highlights: ["Up to 25 clients · 3 team members", "Client portal", "Integrations", "Automation builder", "AI report assistant"],
    featured: false,
  },
  {
    name: "Business",
    price: "€599",
    period: "/ month",
    productPath: "business" as const,
    description: "For established agencies with compliance, white-label, and higher operational limits.",
    highlights: [
      "Up to 100 clients · 10 team members",
      "SLA tracking per contract",
      "Risk & incident management",
      "Operational automation engine",
      "White label",
      "Compliance center",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "€1,799",
    period: "/ month",
    productPath: "enterprise" as const,
    description: "For large portfolios and custom requirements. Contact Sales for tailored agreements when needed.",
    highlights: ["Custom client limits", "Dedicated onboarding", "Priority support", "Plan overrides"],
    featured: false,
  },
] as const;

/**
 * Public Free plan card — mirrors the starter (unpaid baseline) limits in
 * src/lib/plans/features.ts and Terms section 10b. Keep all three in sync.
 */
export const PUBLIC_FREE_PLAN = {
  name: "Free",
  price: "€0",
  period: "/ month",
  description: "For freelancers and small teams starting with a few clients. No time limit and no credit card.",
  highlights: [
    "Up to 5 clients · 1 team member",
    "Client records and activity feed",
    "Client reports with PDF export",
    "Client portal",
  ],
} as const;

/** Copy-only footnote for public pricing pages — invite-only programs are not listed here. */
export const PUBLIC_PRICING_NOTE =
  "All prices in EUR per month. VAT is calculated at checkout from your company's billing details. Contact sales for custom enterprise agreements.";
export const INVITE_ONLY_PROGRAMS_NOTE = "Founding customer terms are by invitation only.";

export const SECURITY_HIGHLIGHTS = [
  "Encryption in transit (TLS) and encryption at rest provided by our infrastructure providers.",
  "Role-based access control with permissions scoped to your workspace.",
  "Audit logging for sensitive actions and compliance workflows.",
  "Auroranexis uses EU-capable infrastructure. Specific data-residency requirements are confirmed for applicable enterprise arrangements.",
  `Security contact: ${SECURITY_EMAIL} for responsible disclosure.`,
] as const;

export const COMPLIANCE_READINESS = [
  {
    framework: "GDPR",
    status: "Supported",
    detail: "Platform supports GDPR workflows and privacy documentation — not a certification claim.",
  },
  {
    framework: "SOC 2",
    status: "Readiness",
    detail: "Designed to support compliance workflows; no SOC 2 certification claim is made.",
  },
  {
    framework: "ISO 27001",
    status: "Readiness",
    detail: "Aligned with ISO 27001 principles; no certification claimed.",
  },
  {
    framework: "NIS2",
    status: "Readiness",
    detail: "Incident and risk workflows support operator obligations; not certified.",
  },
  {
    framework: "DORA",
    status: "Readiness",
    detail: "Incident and resilience workflows support operator obligations; roadmap aligned with financial-sector needs.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Who is Auroranexis for?",
    answer: `${COMPANY_NAME} is built for service businesses that look after many clients at once: marketing and digital agencies, MSPs and IT service providers, and recruitment and staffing firms. It is software your own team uses, not an outsourcing service.`,
  },
  {
    question: "Is there launch pricing?",
    answer: `Yes. ${LAUNCH_OFFER.sentence} ${LAUNCH_OFFER.howItApplies}`,
  },
  {
    question: "Where is data hosted?",
    answer: "Production deployments use EU-capable infrastructure (Supabase, Vercel). Specific residency is confirmed during enterprise onboarding.",
  },
  {
    question: "Do you claim SOC 2 or ISO certifications?",
    answer: "No. We describe readiness posture only and do not claim certifications we have not obtained.",
  },
  {
    question: "How do I get support?",
    answer: `Visit ${MARKETING_ROUTES.support} or email ${SUPPORT_EMAIL}. Security issues go to ${SECURITY_EMAIL}.`,
  },
] as const;

export const PILOT_PROGRAM = {
  duration: "6 weeks",
  steps: [
    {
      title: "Apply in two minutes",
      description: `Tell us about your service business, how many clients you manage and what you want to fix. ${PILOT_OFFER.applyTerms}`,
    },
    {
      title: "Get a reply by email",
      description: "We review every application and reply by email with the pilot terms in writing. No calls or meetings needed.",
    },
    {
      title: "Set up with your own clients",
      description: "We help you set up the workspace with your first clients: health scores, SLAs, open incidents and the first client report.",
    },
    {
      title: "Six weeks, then you decide",
      description: "Weekly written check-ins during the pilot. At the end you choose whether to continue on a public plan.",
    },
  ],
  discount: `Pilot terms are agreed in writing by email before the pilot starts. ${PILOT_OFFER.applyTerms}`,
  targets: [
    "Agencies",
    "MSPs and IT providers",
    "Accounting firms",
    "Facility and property managers",
    "Recruitment firms",
    "Outsourcing providers",
  ],
  includes: [
    "Dedicated onboarding and workspace setup",
    "Weekly written check-ins by email",
    "Priority support channel",
    "Approved pricing terms for the pilot period",
    "Roadmap influence through structured written feedback",
    "Early access to upcoming modules",
  ],
  requirements: [
    "An email invitation from Auroranexis or an approved application",
    "Active client portfolio (minimum 3 managed clients)",
    "Designated operations owner for the pilot",
    "Willingness to provide structured feedback",
    "Agreement to pilot terms and acceptable use policy",
  ],
  benefits: [
    "Dedicated onboarding",
    "Roadmap influence",
    "Pilot terms agreed in writing",
    "Early access to new capabilities",
  ],
  emails: PRIMARY_CONTACT_EMAILS.map((entry) => entry.email),
} as const;

export const CONTACT_EMAILS = PRIMARY_CONTACT_EMAILS;

export const STATUS_COMPONENTS_STATIC = [
  { name: "Platform", status: "operational" as const, detail: "Application and web services" },
  { name: "API", status: "operational" as const, detail: "REST API and public endpoints" },
  { name: "Billing", status: "operational" as const, detail: "Subscription billing available" },
  { name: "AI", status: "operational" as const, detail: "AI generation and insights" },
  { name: "Connectors", status: "operational" as const, detail: "OAuth and sync infrastructure" },
  { name: "Automation", status: "operational" as const, detail: "Workflow engine and executions" },
  { name: "Queue", status: "operational" as const, detail: "Background job processing" },
  { name: "Cron", status: "operational" as const, detail: "Scheduled jobs and maintenance" },
  { name: "Database", status: "operational" as const, detail: "Supabase PostgreSQL" },
  { name: "Observability", status: "operational" as const, detail: "Monitoring and error tracking" },
] as const;

export const HELP_TOPICS = [
  { title: "FAQ", href: MARKETING_ROUTES.faq, description: "Billing, security, AI, reports, and enterprise questions." },
  { title: "AI literacy", href: "/docs/ai-literacy", description: "How generative, rule-based, and predictive AI features work — and their limits." },
  { title: "Getting started", href: "/docs/getting-started", description: "Account setup and first workspace." },
  { title: "Documentation hub", href: "/docs", description: "Module guides and API reference." },
  { title: "Release notes", href: "/docs/release-notes", description: "Product updates and changes." },
  { title: "System status", href: MARKETING_ROUTES.status, description: "Platform component health." },
  { title: "Launch pricing", href: "/pricing#launch-pricing", description: "Launch prices for the first customers." },
  { title: "Contact support", href: MARKETING_ROUTES.contact, description: "Reach sales, support, or security." },
] as const;

export const LEGAL_NAV = [
  { label: "Imprint", href: LEGAL_ROUTES.imprint },
  { label: "Privacy", href: LEGAL_ROUTES.privacy },
  { label: "Terms", href: LEGAL_ROUTES.terms },
  { label: "Refund Policy", href: LEGAL_ROUTES.refundPolicy },
  { label: "Cookies", href: LEGAL_ROUTES.cookies },
  { label: "Security Policy", href: LEGAL_ROUTES.securityPolicy },
  { label: "Sub-processors", href: LEGAL_ROUTES.subprocessors },
  { label: "DPA", href: LEGAL_ROUTES.dataProcessingAgreement },
  { label: "Acceptable Use", href: LEGAL_ROUTES.acceptableUse },
] as const;
