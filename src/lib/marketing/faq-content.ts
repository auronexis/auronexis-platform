import {
  MARKETING_ROUTES,
  SECURITY_EMAIL,
  SUPPORT_EMAIL,
} from "@/lib/company/contact";
import { COMPANY_NAME } from "@/lib/company/company-information";
import { LAUNCH_OFFER, LAUNCH_OFFER_HREF } from "@/lib/marketing/launch-offer";

export type FaqTopic = {
  id: string;
  title: string;
  items: ReadonlyArray<{ question: string; answer: string }>;
};

export const FAQ_TOPICS: readonly FaqTopic[] = [
  {
    id: "general",
    title: "General",
    items: [
      {
        question: "Who is Auroranexis for?",
        answer: `${COMPANY_NAME} is built for MSPs, IT agencies, consultancies, and automation firms that manage multiple client operations from a single portfolio.`,
      },
      {
        question: "How do I get started?",
        answer: `Create a workspace from the signup page, invite your team, and connect your first clients. Documentation is available at ${MARKETING_ROUTES.documentation}.`,
      },
      {
        question: "Is there launch pricing?",
        answer: `Yes. ${LAUNCH_OFFER.sentence} ${LAUNCH_OFFER.howItApplies} Details: ${LAUNCH_OFFER_HREF}.`,
      },
    ],
  },
  {
    id: "billing",
    title: "Billing",
    items: [
      {
        question: "What plans are available?",
        answer: `Professional, Business, and Enterprise are the public self-serve tiers. See ${MARKETING_ROUTES.pricing} for plan comparison. Enterprise pricing is negotiated for custom limits and onboarding.`,
      },
      {
        question: "How is billing handled?",
        answer: "Subscriptions are processed through Mollie. Workspace owners and billing admins manage plans, invoices, and cancellations in Settings → Billing.",
      },
      {
        question: "Can I change plans later?",
        answer: "Yes. Plan upgrades and downgrades apply to the entire workspace. Usage limits update after the subscription change is processed.",
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    items: [
      {
        question: "How do you handle encryption?",
        answer: "Data is encrypted in transit with TLS. Underlying cloud platform stores (for example database and object storage providers) typically provide encryption at rest as configured for the production project — see the Security Policy for access controls and operational practices. We do not claim application-layer encryption at rest beyond provider platform controls.",
      },
      {
        question: "How do I report a security issue?",
        answer: `Email ${SECURITY_EMAIL} with reproduction steps and impact assessment, or read ${MARKETING_ROUTES.vulnerabilityDisclosure}. Do not include live credentials in your initial report.`,
      },
      {
        question: "Do you claim SOC 2 or ISO certifications?",
        answer: "No. We describe readiness posture only and do not claim certifications we have not obtained.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Data privacy",
    items: [
      {
        question: "Where is data hosted?",
        answer: "Production deployments use EU-capable infrastructure (Supabase, Vercel). Specific residency is confirmed during enterprise onboarding.",
      },
      {
        question: "Does Auroranexis support GDPR workflows?",
        answer: `The platform provides operational support for data subject request tracking, retention policy simulation, a published DPA draft for external legal review, and related privacy documentation. This is not a certification that your organization is GDPR-compliant. See ${MARKETING_ROUTES.compliance} and the privacy policy.`,
      },
      {
        question: "Who can access client data?",
        answer: "Access is scoped by organization and role. Workspace owners configure permissions for staff, admins, and viewers.",
      },
    ],
  },
  {
    id: "ai",
    title: "OpenAI and AI",
    items: [
      {
        question: "How does Auroranexis use AI?",
        answer:
          "AI assists with executive report drafting, AI Copilot workflows, and structured summaries. Source operational data remains visible so reviewers can validate outputs before publication. See /features/ai-copilot.",
      },
      {
        question: "Does AI usage depend on my plan?",
        answer: "Yes. AI copilot credits and advanced narrative features depend on your subscription tier. Usage is visible in Settings → Usage.",
      },
      {
        question: "Are prompts stored in logs?",
        answer: "Request logs record metadata for governance and billing. Raw prompts and responses are not exposed in customer-facing surfaces.",
      },
    ],
  },
  {
    id: "client-portal",
    title: "Client portal",
    items: [
      {
        question: "What can clients see in the portal?",
        answer: "You control portal visibility per report, incident, and status update. Clients see only what your team publishes to their portal workspace.",
      },
      {
        question: "Can the portal be white-labeled?",
        answer: "Professional and higher plans support white-label branding. Configure logos, colors, and domain settings in workspace branding. Branded PDF export customization requires Business or Enterprise.",
      },
      {
        question: "How do clients access the portal?",
        answer: "Clients receive secure invitations to their portal workspace. Access is separate from your internal operations dashboard.",
      },
    ],
  },
  {
    id: "reports",
    title: "Reports",
    items: [
      {
        question: "What report formats are supported?",
        answer: "Reports support structured templates, PDF export, scheduled delivery, and optional client portal publication.",
      },
      {
        question: "Can reports include AI-generated summaries?",
        answer: "Yes. Executive summaries can be generated from operational data with reviewer approval before client delivery.",
      },
      {
        question: "How do I schedule recurring reports?",
        answer: "Define templates and schedules per client in the reports module. Execution history is logged for audit purposes.",
      },
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    items: [
      {
        question: "What integrations are available?",
        answer: `See ${MARKETING_ROUTES.integrations} for the connector catalog including OAuth providers, email, and REST API access.`,
      },
      {
        question: "Is there a public API?",
        answer:
          "Yes. REST API and webhook documentation is available at /docs/api. Managing API keys and outbound webhooks in Settings → API requires the Enterprise plan.",
      },
      {
        question: "Can I connect custom tools?",
        answer: "Webhooks and the REST API support custom integrations. Enterprise plans include higher rate limits and dedicated onboarding.",
      },
    ],
  },
  {
    id: "automation",
    title: "Automation",
    items: [
      {
        question: "What can automation workflows do?",
        answer: "Define triggers and actions for operational events — report reminders, status changes, and connector-driven follow-up.",
      },
      {
        question: "Is execution history logged?",
        answer: "Yes. Every automation run is recorded in your workspace for troubleshooting and audit review.",
      },
      {
        question: "Which plans include automation?",
        answer:
          "Professional and above include the Automation workspace, AI builder, connectors, and workflow builder. Business and Enterprise also enable the operational automation engine for event-driven dispatch and raise automation limits. See Settings → Billing for what your plan includes.",
      },
    ],
  },
  {
    id: "monitoring",
    title: "Monitoring",
    items: [
      {
        question: "What does the platform monitor?",
        answer: "Portfolio health, SLA breaches, incident volume, connector sync status, and automation execution outcomes.",
      },
      {
        question: "Is there a public status page?",
        answer: `Yes. Visit ${MARKETING_ROUTES.status} for platform, API, billing, AI, and automation availability.`,
      },
      {
        question: "Can I receive alerts?",
        answer: "In-app notifications and email alerts are available for critical operational events based on your workspace configuration.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing",
    items: [
      {
        question: "Is there a free plan?",
        answer: "Yes. The Free plan costs nothing and has no time limit: up to 5 clients and 1 team member, with client records, client reports with PDF export, the client portal, and a basic activity feed. No credit card is needed. Paid plans add templates, scheduling, email delivery, integrations, AI features, SLA tracking, and incident management.",
      },
      {
        question: "Is there a free trial?",
        answer: "Yes. Every new workspace gets a 7-day free trial of the Business plan (up to 10 clients and 3 team members). No credit card or payment details are needed, and the trial ends automatically. Afterwards the workspace stays on the Free plan; nothing is charged unless you choose a paid plan. One trial per company.",
      },
      {
        question: "What is included in Enterprise?",
        answer: `Custom limits, priority support, dedicated onboarding, and negotiated arrangements. Contact sales via ${MARKETING_ROUTES.contact}.`,
      },
      {
        question: "Are there per-client fees?",
        answer: "Plans include client limits that scale by tier. Enterprise arrangements can define custom portfolio sizes.",
      },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    items: [
      {
        question: "What does Enterprise onboarding include?",
        answer: "Dedicated setup, security review support, custom limit configuration, and priority support channel access.",
      },
      {
        question: "Can we negotiate custom terms?",
        answer: "Yes. Enterprise contracts cover custom limits, SLA expectations, and procurement requirements.",
      },
      {
        question: "How do I request an enterprise demo?",
        answer: `Book a demo at ${MARKETING_ROUTES.contact} or email sales with your portfolio size and requirements.`,
      },
    ],
  },
  {
    id: "support",
    title: "Support",
    items: [
      {
        question: "How do I contact support?",
        answer: `Visit ${MARKETING_ROUTES.support} or email ${SUPPORT_EMAIL}. Product and billing requests typically receive a response within one business day.`,
      },
      {
        question: "Where is documentation?",
        answer: `Product guides are at ${MARKETING_ROUTES.documentation}. Release notes are published at /docs/release-notes.`,
      },
      {
        question: "Is priority support available?",
        answer: "Enterprise plans include priority support. Business and Professional use standard support channels.",
      },
    ],
  },
  {
    id: "risk",
    title: "Risk management",
    items: [
      {
        question: "How does risk tracking work?",
        answer:
          "Teams register operational risks against clients with severity, ownership, and mitigation status. See /features/risk-intelligence and /docs/risks.",
      },
      {
        question: "Is this a GRC certification platform?",
        answer:
          "No. Auroranexis focuses on operational delivery risks for agencies — not enterprise-wide GRC certification management.",
      },
    ],
  },
  {
    id: "sla",
    title: "SLA monitoring",
    items: [
      {
        question: "Can I define SLA policies per client?",
        answer:
          "Yes, on Business and Enterprise plans. Configure policies in Settings → SLA, assign them per client, and monitor breaches from SLA workflows. Start at /solutions/sla-management and /docs/sla.",
      },
      {
        question: "How is SLA performance shared with clients?",
        answer:
          "Include SLA summaries in reports and portal publications when your delivery process requires client visibility.",
      },
    ],
  },
  {
    id: "health",
    title: "Client health",
    items: [
      {
        question: "What is a customer health score?",
        answer:
          "It is a structured operational signal based on incidents, risks, SLA performance, and delivery activity — not a fabricated external benchmark. See /solutions/customer-health-score.",
      },
      {
        question: "Where do I learn about health monitoring?",
        answer: "Read /features/health-monitoring and predictive intelligence docs at /docs/predictive.",
      },
    ],
  },
  {
    id: "knowledge",
    title: "Knowledge Hub",
    items: [
      {
        question: "What is the Knowledge Hub?",
        answer:
          "A shared library for your team's runbooks and delivery procedures, also called the Knowledge Base. See /features/knowledge-base and /docs/knowledge.",
      },
      {
        question: "Can clients read Knowledge Hub articles?",
        answer: "No. Knowledge Hub is for internal teams. Clients see published portal content only.",
      },
    ],
  },
  {
    id: "profitability",
    title: "Profitability",
    items: [
      {
        question: "Does profitability replace accounting?",
        answer:
          "No. It shows financial context next to your delivery data. Your accounting system stays the system of record. See /features/profitability.",
      },
    ],
  },
  {
    id: "customer-success",
    title: "Customer success",
    items: [
      {
        question: "What does Customer Success cover?",
        answer:
          "Portfolio prioritization and playbooks driven by operational signals such as health, incidents, and delivery activity. See /features/customer-success and /docs/customer-success.",
      },
    ],
  },
  {
    id: "activity",
    title: "Activity timeline",
    items: [
      {
        question: "What appears on the activity timeline?",
        answer:
          "Changes across clients, incidents, risks, reports, and automation in your workspace. See /features/activity-timeline and /docs/activity.",
      },
    ],
  },
  {
    id: "compliance",
    title: "Compliance",
    items: [
      {
        question: "Do you claim SOC 2 or ISO certification?",
        answer: `No. We publish readiness posture only. See ${MARKETING_ROUTES.compliance} and /docs/compliance.`,
      },
      {
        question: "Where do I manage GDPR requests?",
        answer:
          "Business and Enterprise workspaces use Dashboard → Compliance for request tracking and evidence exports. Readiness tools do not certify your agency.",
      },
    ],
  },
  {
    id: "ai-copilot",
    title: "AI Copilot",
    items: [
      {
        question: "What is AI Copilot?",
        answer:
          "Workspace assistance for operational Q&A and structured summaries grounded in your data. It does not invent testimonials or certifications. See /features/ai-copilot.",
      },
      {
        question: "How does Copilot differ from AI executive reports?",
        answer:
          "AI executive reports focus on recurring client briefings. Copilot assists broader operational questions inside the authenticated workspace.",
      },
    ],
  },
] as const;

export const FAQ_ALL_ITEMS = FAQ_TOPICS.flatMap((topic) => topic.items);
