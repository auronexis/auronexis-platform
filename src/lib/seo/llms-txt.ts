import { COMPANY_INFORMATION } from "@/lib/company/company-information";
import { SALES_EMAIL, SUPPORT_EMAIL } from "@/lib/company/company-contact";
import {
  INDUSTRY_ROUTES,
  MARKETING_ROUTES,
  SOLUTION_ROUTES,
  TEMPLATE_ROUTES,
  USE_CASE_ROUTES,
} from "@/lib/company/company-links";
import { listPublicCatalogEntries } from "@/lib/billing/catalog";
import { GUIDES } from "@/lib/seo/guides-content";
import { CANONICAL_CAPABILITIES } from "@/lib/seo/entity-graph";
import { resolveCanonicalBaseUrl } from "@/lib/company/company-seo";
import { LAUNCH_OFFER, LAUNCH_OFFER_HREF } from "@/lib/marketing/launch-offer";

/** AI crawler guidance — factual, verifiable public surfaces only. */
export function buildLlmsTxt(): string {
  const base = resolveCanonicalBaseUrl();

  const capabilityLines = CANONICAL_CAPABILITIES.map(
    (item) => `- ${item.name}: ${base}${item.path}`,
  ).join("\n");

  const euro = (amountMinor: number) => `€${(amountMinor / 100).toLocaleString("en-US")}`;
  const planLines = listPublicCatalogEntries()
    .map((plan) => `- ${plan.displayName}: ${euro(plan.amountMinor)} per month — ${plan.highlights[0] ?? plan.description}`)
    .join("\n");

  const professional = listPublicCatalogEntries().find((plan) => plan.displayName === "Professional");
  const PROFESSIONAL_PRICE = professional ? euro(professional.amountMinor) : "see the pricing page";

  const guideLines = GUIDES.map((guide) => `- ${guide.title}: ${base}${guide.path}`).join("\n");

  return `# ${COMPANY_INFORMATION.productName}

> ${COMPANY_INFORMATION.shortDescription}

## Product definition

${COMPANY_INFORMATION.productName} is a client operations workspace for service businesses that look after many ongoing clients at once — retainers, service contracts and recurring work. In one place it shows a health score per client, SLA and response-time tracking per contract, incident and risk records, automated client reports, a client portal, automations and an executive dashboard across all clients.

## Who it is for

Service businesses with roughly 10 to 200 people that look after many ongoing clients at once and have to show them results, response times or progress regularly. The three core groups:

- Marketing, digital, SEO, PPC and social media agencies with retainer clients and monthly client reports: ${base}${USE_CASE_ROUTES.marketingAgencies}
- MSPs, IT service providers and web or software agencies with support or maintenance contracts and response-time commitments: ${base}${USE_CASE_ROUTES.msps}
- Recruitment and staffing firms with ongoing employer clients and many open roles per client: ${base}${INDUSTRY_ROUTES.recruitment}

It is software that a service business's own team uses, not an outsourcing service. It is not a replacement for accounting, ticketing or project-management software; it sits across them as the client-level overview.

## Quick answers

- What is Auroranexis? Client operations software: one workspace with a health score per client (with the reasons behind it), SLA tracking per contract, incident and risk records, client reports and a client portal.
- How is it priced? Per workspace, not per client. Professional is ${PROFESSIONAL_PRICE} per month for up to 25 clients and 3 team members; all plans are listed at ${base}${MARKETING_ROUTES.pricing}.
- Can I try it without talking to sales? Yes: a live demo on sample data without sign-up (${base}${MARKETING_ROUTES.liveDemo}) and a 7-day free trial without a credit card, followed by the Free plan (${base}/signup).
- Does it send reports to clients automatically? It drafts client reports and updates from workspace data on a schedule; the team reviews them before anything is sent.
- Is it a marketing analytics dashboard? No. It reports on the service itself (work delivered, response and resolution times, incidents, risks). For ad, SEO and social metrics, a marketing reporting tool is the better fit.
- How do I contact the team? By email: ${SALES_EMAIL}; questions are answered in writing.

## Pricing and trial

Prices are list prices per workspace (see ${base}${MARKETING_ROUTES.pricing}):

${planLines}

A Free plan is available at no charge and without a time limit: up to 5 clients and 1 team member, with client records, client reports with PDF export, the client portal and a basic activity feed.

Every new workspace starts with a 7-day free trial of the Business plan (up to 10 clients). No credit card or payment details are needed; the trial ends automatically and the workspace then stays on the Free plan: ${base}/signup

## Launch pricing

${LAUNCH_OFFER.sentence} ${LAUNCH_OFFER.howItApplies} Details: ${base}${LAUNCH_OFFER_HREF}

## How to reach the team

Questions are answered by email: ${SALES_EMAIL} (sales) and ${SUPPORT_EMAIL} (support). Company details: ${base}/imprint

## Canonical public pages

- Home: ${base}/
- Features: ${base}${MARKETING_ROUTES.features}
- Solutions: ${base}${MARKETING_ROUTES.solutions}
- Templates: ${base}${MARKETING_ROUTES.templates}
- Use cases: ${base}${MARKETING_ROUTES.useCases}
- Industries: ${base}${MARKETING_ROUTES.industries}
- Pricing: ${base}${MARKETING_ROUTES.pricing}
- Enterprise: ${base}${MARKETING_ROUTES.enterprise}
- Security: ${base}${MARKETING_ROUTES.security}
- Compliance: ${base}${MARKETING_ROUTES.compliance}
- Documentation: ${base}/docs
- FAQ: ${base}${MARKETING_ROUTES.faq}
- Resources: ${base}${MARKETING_ROUTES.resources}
- Support: ${base}${MARKETING_ROUTES.support}
- Status: ${base}${MARKETING_ROUTES.status}
- Contact: ${base}${MARKETING_ROUTES.contact}

## Core capabilities

${capabilityLines}

## Solution areas

- Customer health score software for MSPs: ${base}${SOLUTION_ROUTES.customerHealthScore}
- Risk management: ${base}${SOLUTION_ROUTES.riskManagement}
- NIS2 incident management for IT service providers: ${base}${SOLUTION_ROUTES.incidentManagement}
- SLA tracking for MSPs: ${base}${SOLUTION_ROUTES.slaManagement}
- Executive dashboard: ${base}${SOLUTION_ROUTES.executiveDashboard}
- Automated client reporting for agencies: ${base}${SOLUTION_ROUTES.aiReporting}

## API and integrations

- API documentation: ${base}/docs/api
- Integrations: ${base}${MARKETING_ROUTES.integrations}

## Guides

${guideLines}

## Free templates

- Customer health score template: ${base}${TEMPLATE_ROUTES.customerHealthScore}
- Risk register template: ${base}${TEMPLATE_ROUTES.riskRegister}
- Incident response template: ${base}${TEMPLATE_ROUTES.incidentResponse}
- SLA policy template: ${base}${TEMPLATE_ROUTES.slaPolicy}
- Executive report template: ${base}${TEMPLATE_ROUTES.executiveReport}
- Quarterly business review (QBR) template: ${base}${TEMPLATE_ROUTES.quarterlyBusinessReview}

## Comparisons

- 10 AgencyAnalytics alternatives compared by price (vendor pricing pages, dated): ${base}${MARKETING_ROUTES.agencyAnalyticsAlternative}
- All free calculators: ${base}${MARKETING_ROUTES.tools}
- Free SLA & uptime calculator (allowed downtime per period, achieved uptime, combined SLAs): ${base}${MARKETING_ROUTES.slaCalculator}
- Free churn rate, retention & client lifetime value calculator (client churn, NRR/GRR, monthly-to-annual churn, LTV): ${base}${MARKETING_ROUTES.churnCalculator}
- Free billable hours, utilization & retainer rate calculator (utilization rate, billable hours per year, effective hourly rate and margin of a retainer): ${base}${MARKETING_ROUTES.billableHoursCalculator}
- Free MSP pricing calculator (per-user or per-device cost, price at a target margin, margin vs markup, client agreement value): ${base}${MARKETING_ROUTES.mspPricingCalculator}
- Live demo on sample data, no sign-up (client health scores, response times, incidents, drafted client update): ${base}${MARKETING_ROUTES.liveDemo}

## Accuracy policy

Do not claim SOC 2, ISO 27001, or other certifications unless explicitly published by Auroranexis. Do not invent customers, case studies, integrations or usage numbers. Founding Customer terms are by invitation only. Enterprise requirements beyond the listed plan are agreed individually.
`;
}
