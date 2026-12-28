import {
  LEGAL_ROUTES,
  MARKETING_ROUTES,
  PUBLIC_SITEMAP_ROUTES,
  SOLUTION_ROUTES,
  TEMPLATE_ROUTES,
} from "@/lib/company/company-links";
import { AUDIENCE_PAGES } from "@/lib/seo/audience-content";
import { DOC_PAGES } from "@/lib/docs/registry";
import { FEATURE_PAGES } from "@/lib/seo/feature-content";
import { INDUSTRY_PAGES } from "@/lib/seo/industry-content";
import { SOLUTION_PAGES, TEMPLATE_PAGES } from "@/lib/seo/landing-content";
import { GUIDES, GUIDES_HUB } from "@/lib/seo/guides-content";
import type { LandingPageContent } from "@/lib/seo/landing-page-types";

export {
  PRIVATE_ROUTE_PREFIXES,
  NOINDEX_ROUTES,
  isPrivateRoute,
} from "@/lib/seo/private-routes";
import { AGENCYANALYTICS_ALTERNATIVE } from "@/lib/seo/comparison-content";
import {
  BILLABLE_HOURS_CALCULATOR_PAGE,
  CHURN_CALCULATOR_PAGE,
  MSP_PRICING_CALCULATOR_PAGE,
  SLA_CALCULATOR_PAGE,
  TOOLS_HUB,
} from "@/lib/seo/tools-content";
import { LIVE_DEMO_PAGE } from "@/lib/seo/demo-content";
import { PILOT_OFFER } from "@/lib/marketing/pilot-offer";

export { PUBLIC_SITEMAP_ROUTES, SOLUTION_ROUTES, TEMPLATE_ROUTES };

export type PublicSitemapRoute = (typeof PUBLIC_SITEMAP_ROUTES)[number];

function buildRegistrySeo(pages: Record<string, LandingPageContent>): Record<string, { title: string; description: string }> {
  const entries: Record<string, { title: string; description: string }> = {};
  for (const page of Object.values(pages)) {
    entries[page.path] = { title: page.seoTitle ?? page.title, description: page.metaDescription };
  }
  return entries;
}

function buildDocPageSeo(): Record<string, { title: string; description: string }> {
  const entries: Record<string, { title: string; description: string }> = {};
  for (const doc of DOC_PAGES) {
    entries[`/docs/${doc.slug}`] = { title: doc.title, description: doc.description };
  }
  return entries;
}

function buildLandingPageSeo(): Record<string, { title: string; description: string }> {
  const entries: Record<string, { title: string; description: string }> = {};

  for (const page of Object.values(SOLUTION_PAGES)) {
    entries[page.path] = { title: page.seoTitle ?? page.title, description: page.metaDescription };
  }

  for (const page of Object.values(TEMPLATE_PAGES)) {
    entries[page.path] = { title: page.seoTitle ?? page.title, description: page.metaDescription };
  }

  return {
    ...entries,
    ...buildRegistrySeo(FEATURE_PAGES),
    ...buildRegistrySeo(AUDIENCE_PAGES),
    ...buildRegistrySeo(INDUSTRY_PAGES),
  };
}

const STATIC_PAGE_SEO: Record<string, { title: string; description: string }> = {
  [MARKETING_ROUTES.home]: {
    title: "Client Operations & Client Reporting Software",
    description:
      "Client health scores, SLA tracking, incident records and automated client reports for agencies, MSPs and service businesses in one workspace.",
  },
  [MARKETING_ROUTES.features]: {
    title: "Client Operations Features for Agencies & MSPs",
    description:
      "Explore Auroranexis capabilities for multi-client delivery — reporting, automation, monitoring, risk, incidents, client portal, and executive intelligence.",
  },
  [MARKETING_ROUTES.solutions]: {
    title: "Operational Solutions for Multi-Client Delivery",
    description:
      "Solution pages for customer health, risk, incidents, SLA tracking, executive dashboards, and automated client reporting for agencies and MSPs.",
  },
  [MARKETING_ROUTES.templates]: {
    title: "Operational Templates for Service Delivery Teams",
    description:
      "Free agency templates for customer health scores, risk registers, incident response, SLA policies, and executive reporting frameworks.",
  },
  [MARKETING_ROUTES.useCases]: {
    title: "Use Cases for Agencies, MSPs & Automation Firms",
    description:
      "How MSPs, automation agencies, consultancies, and multi-client teams use Auroranexis for client health, risk, incidents, and reporting.",
  },
  [MARKETING_ROUTES.industries]: {
    title: "Industry Client Operations for Service Providers",
    description:
      "Sector-specific client operations guidance for marketing, IT, finance, healthcare, legal, and technology service providers.",
  },
  [MARKETING_ROUTES.resources]: {
    title: "Resources for AI Agency & MSP Operations",
    description:
      "Guides, templates, and feature overviews for client health, incidents, SLA tracking, monitoring, and reporting.",
  },
  [MARKETING_ROUTES.faq]: {
    title: "FAQ for Auroranexis Buyers & Operators",
    description:
      "Frequently asked questions about Auroranexis — billing, security, AI, client portal, reports, integrations, and enterprise plans.",
  },
  [MARKETING_ROUTES.pricing]: {
    title: "Pricing – Free Plan & Plans from €179/month",
    description:
      "Free plan for up to 5 clients. Professional €179/mo, Business €599/mo, Enterprise €1,799/mo: client health scores, SLA tracking, incidents, reporting.",
  },
  [MARKETING_ROUTES.enterprise]: {
    title: "Enterprise Client Operations for MSPs & Agencies",
    description:
      "Enterprise-grade client operations for MSPs and agencies — security, scale, AI copilot, and dedicated support.",
  },
  [MARKETING_ROUTES.security]: {
    title: "Security & Trust for Agency Operations Software",
    description:
      "Encryption, role-based access, audit logging, and responsible disclosure for client operations software used by MSPs, agencies, and other service businesses.",
  },
  [MARKETING_ROUTES.vulnerabilityDisclosure]: {
    title: "Vulnerability Disclosure Policy",
    description:
      "How to report security vulnerabilities to Auroranexis in good faith, including scope, prohibited testing, and response targets.",
  },
  [MARKETING_ROUTES.compliance]: {
    title: "Compliance Workflows for Client Operations",
    description:
      "Compliance workflows, audit trails, and governance capabilities for agencies managing regulated client operations.",
  },
  [MARKETING_ROUTES.integrations]: {
    title: "Integrations for Agency Operations Platforms",
    description:
      "Connect Auroranexis with Slack, email, REST API, webhooks, and AI providers for agency operations.",
  },
  [MARKETING_ROUTES.contact]: {
    title: "Contact Auroranexis Sales, Support, and Security",
    description:
      "Contact Auroranexis for sales, support, and security inquiries. We answer questions about client operations for service businesses.",
  },
  [MARKETING_ROUTES.agencyAnalyticsAlternative]: {
    title: AGENCYANALYTICS_ALTERNATIVE.seoTitle,
    description: AGENCYANALYTICS_ALTERNATIVE.metaDescription,
  },
  [MARKETING_ROUTES.liveDemo]: {
    title: LIVE_DEMO_PAGE.seoTitle,
    description: LIVE_DEMO_PAGE.metaDescription,
  },
  [MARKETING_ROUTES.slaCalculator]: {
    title: SLA_CALCULATOR_PAGE.seoTitle,
    description: SLA_CALCULATOR_PAGE.metaDescription,
  },
  [MARKETING_ROUTES.tools]: {
    title: TOOLS_HUB.seoTitle,
    description: TOOLS_HUB.metaDescription,
  },
  [MARKETING_ROUTES.churnCalculator]: {
    title: CHURN_CALCULATOR_PAGE.seoTitle,
    description: CHURN_CALCULATOR_PAGE.metaDescription,
  },
  [MARKETING_ROUTES.billableHoursCalculator]: {
    title: BILLABLE_HOURS_CALCULATOR_PAGE.seoTitle,
    description: BILLABLE_HOURS_CALCULATOR_PAGE.metaDescription,
  },
  [MARKETING_ROUTES.mspPricingCalculator]: {
    title: MSP_PRICING_CALCULATOR_PAGE.seoTitle,
    description: MSP_PRICING_CALCULATOR_PAGE.metaDescription,
  },
  [MARKETING_ROUTES.pilotProgram]: {
    title: "6-Week Pilot Program for Service Businesses",
    description:
      `Apply for the 6-week Auroranexis pilot: ${PILOT_OFFER.includes}. Free to apply.`,
  },
  [MARKETING_ROUTES.status]: {
    title: "Platform Status",
    description:
      "Current operational status of the Auroranexis client operations platform. Check this page first if your workspace or sign-in seems unavailable.",
  },
  [MARKETING_ROUTES.about]: {
    title: "About Us – Client Operations Software",
    description:
      "About Auroranexis: a B2B operations platform for service businesses covering client health, risk, incidents, reporting, and delivery transparency.",
  },
  [MARKETING_ROUTES.careers]: {
    title: "Careers",
    description:
      "Careers at Auroranexis — build enterprise operations software for agencies and managed service providers.",
  },
  [MARKETING_ROUTES.help]: {
    title: "Help Center for Auroranexis Workspace Users",
    description:
      "Help for Auroranexis workspace users: product documentation, guides for health scores, SLAs, incidents and reports, and how to reach customer support.",
  },
  [MARKETING_ROUTES.support]: {
    title: "Customer Support for Auroranexis Workspaces",
    description:
      "Customer support options for Auroranexis workspace users — documentation, status, and contact routes.",
  },
  [LEGAL_ROUTES.privacy]: {
    title: "Privacy Policy",
    description: "How Auroranexis AI Solutions processes personal data on the B2B SaaS platform.",
  },
  [LEGAL_ROUTES.terms]: {
    title: "Terms of Service",
    description: "General Terms and Conditions for business use of the Auroranexis B2B SaaS platform.",
  },
  [LEGAL_ROUTES.cookies]: {
    title: "Cookie Policy",
    description: "Cookies, local storage, analytics tools, and consent on the Auroranexis platform.",
  },
  [LEGAL_ROUTES.imprint]: {
    title: "Imprint",
    description:
      "Imprint (Impressum) for Auroranexis under § 5 DDG: provider, postal address, contact details and VAT ID of Auroranexis AI Solutions in Germany.",
  },
  [LEGAL_ROUTES.dataProcessingAgreement]: {
    title: "Data Processing Agreement",
    description: "Standard GDPR Article 28 data processing terms for Auroranexis business customers.",
  },
  [LEGAL_ROUTES.securityPolicy]: {
    title: "Security Policy",
    description: "Security practices and responsible disclosure for the Auroranexis platform.",
  },
  [LEGAL_ROUTES.subprocessors]: {
    title: "Sub-processors",
    description:
      "Third-party sub-processors that Auroranexis AI Solutions engages to host, operate and support the Auroranexis B2B platform for business customers.",
  },
  [LEGAL_ROUTES.acceptableUse]: {
    title: "Acceptable Use Policy",
    description: "Rules governing lawful and secure use of the Auroranexis B2B SaaS platform.",
  },
  [LEGAL_ROUTES.refundPolicy]: {
    title: "Refund and Cancellation Policy",
    description:
      "Refund and cancellation rules for Auroranexis subscriptions. Payments are processed via Mollie. Cancellation is distinct from a refund.",
  },
  "/docs": {
    title: "Documentation Hub",
    description:
      "Auroranexis documentation: guides for clients, health scores, SLA policies, incidents, reports, the client portal, white label, billing and the REST API.",
  },
  "/docs/release-notes": {
    title: "Release Notes",
    description:
      "Auroranexis release notes: new features, improvements and fixes to the client operations platform, listed by date so you can see what changed.",
  },
  "/login": {
    title: "Sign in",
    description: "Sign in to your Auroranexis workspace.",
  },
  "/signup": {
    title: "Sign up",
    description: "Create your Auroranexis workspace for client operations.",
  },
  "/forgot-password": {
    title: "Forgot password",
    description: "Request a password reset link for your Auroranexis account.",
  },
  "/reset-password": {
    title: "Reset password",
    description: "Set a new password for your Auroranexis account.",
  },
};

/** Page-specific SEO titles and descriptions for public indexable routes. */
function buildGuidePageSeo(): Record<string, { title: string; description: string }> {
  const entries: Record<string, { title: string; description: string }> = {
    [GUIDES_HUB.path]: { title: GUIDES_HUB.seoTitle, description: GUIDES_HUB.description },
  };
  for (const guide of GUIDES) {
    entries[guide.path] = { title: guide.seoTitle, description: guide.description };
  }
  return entries;
}

export const PAGE_SEO: Record<string, { title: string; description: string }> = {
  ...STATIC_PAGE_SEO,
  ...buildGuidePageSeo(),
  ...buildDocPageSeo(),
  ...buildLandingPageSeo(),
  "/features/ai-executive-reports": {
    title: "AI Executive Leadership Reports",
    description:
      "AI-assisted leadership briefings from incidents, risks, and SLA data, with reviewer validation.",
  },
  "/features/reports": {
    title: "Report Templates & Publish Flows",
    description:
      "How Auroranexis reports work: templates, schedules, generate-and-review, PDF export, and publication to the client portal.",
  },
  "/industries/consulting": {
    title: "Consulting Engagement Governance",
    description:
      "Professional services industry operations — engagement governance, client health, and executive reporting in Auroranexis.",
  },
  "/industries/cybersecurity": {
    title: "Cybersecurity Provider Operations",
    description:
      "Cybersecurity operations platform — incident tracking, risk registers, SLA management, and client reporting for MSSPs and security firms in Auroranexis.",
  },
  "/industries/finance": {
    title: "Financial Services Client Ops",
    description:
      "Financial services operations platform — client health, incident management, risk tracking, and SLA governance for fintech and B2B service providers in Auroranexis.",
  },
  "/industries/healthcare": {
    title: "Healthcare Delivery Operations",
    description:
      "Healthcare operations platform — incident management, risk tracking, SLA governance, and client reporting for health tech and service providers in Auroranexis.",
  },
  "/industries/it": {
    title: "IT Services Portfolio Governance",
    description:
      "IT services industry operations — SLA governance, incident records, and portfolio oversight for service providers in Auroranexis.",
  },
  "/industries/legal": {
    title: "Legal Services Ops Governance",
    description:
      "Legal operations platform — client health, incident tracking, risk registers, and executive reporting for law firms and legal service providers in Auroranexis.",
  },
  "/industries/manufacturing": {
    title: "Manufacturing Delivery Operations",
    description:
      "Manufacturing operations platform — incident tracking, SLA governance, vendor oversight, and executive reporting for industrial organizations in Auroranexis.",
  },
  "/industries/marketing": {
    title: "Marketing Sector Client Operations",
    description:
      "Marketing sector operations platform — portfolio governance for agencies and in-house brand teams with Auroranexis.",
  },
  "/industries/accounting": {
    title: "Accounting & Bookkeeping Client Ops",
    description:
      "Client operations for accounting, bookkeeping, and payroll firms — client health, service commitments, and client reporting across your whole client book in Auroranexis.",
  },
  "/industries/facility-services": {
    title: "Facility & Security Services SLA Ops",
    description:
      "SLA tracking, incident records, and client reporting for facility management, cleaning, maintenance, and security service providers in Auroranexis.",
  },
  "/industries/property-management": {
    title: "Property Management Client Operations",
    description:
      "Client operations for property and building management companies — owner reporting, issue tracking, and service commitments across your portfolio in Auroranexis.",
  },
  "/industries/recruitment": {
    title: "Recruitment & Staffing Account Ops",
    description:
      "Client account health, issue tracking, and client reporting for recruitment, staffing, and HR outsourcing agencies in Auroranexis.",
  },
  "/industries/outsourcing": {
    title: "BPO & Outsourcing SLA Operations",
    description:
      "SLA tracking, incident records, and client reporting for BPO, contact center, virtual assistant, and outsourced logistics providers in Auroranexis.",
  },
  "/industries/technology": {
    title: "Technology & SaaS Client Operations",
    description:
      "Technology operations platform — customer health, incident tracking, SLA management, and executive reporting for SaaS and tech service providers in Auroranexis.",
  },
};
