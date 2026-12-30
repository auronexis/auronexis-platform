import { COMPANY_CONTACT } from "@/lib/company/company-contact";
import { COMPANY_INFORMATION } from "@/lib/company/company-information";
import { DOC_PAGE_SLUGS } from "@/lib/docs/registry";

export { PRODUCTION_DOMAINS, PRODUCTION_DOMAIN_LIST } from "@/lib/deployment/production-domains";

export const APP_VERSION = "1.0.3";

export const EXTERNAL_LINKS = {
  website: COMPANY_INFORMATION.website,
  /** Canonical product docs live on www — do not invent a separate docs host. */
  docs: "https://www.auroranexis.com/docs",
  /** Canonical status page lives on www. */
  status: "https://www.auroranexis.com/status",
} as const;

/** Backward-compatible aliases. */
export const DOCS_URL = EXTERNAL_LINKS.docs;
export const STATUS_URL = EXTERNAL_LINKS.status;

export const MARKETING_ROUTES = {
  home: "/",
  features: "/features",
  solutions: "/solutions",
  templates: "/templates",
  useCases: "/use-cases",
  industries: "/industries",
  pricing: "/pricing",
  enterprise: "/enterprise",
  security: "/security",
  vulnerabilityDisclosure: "/security/vulnerability-disclosure",
  compliance: "/compliance",
  integrations: "/integrations",
  /** Canonical docs hub — /documentation permanently redirects here. */
  documentation: "/docs",
  contact: "/contact",
  pilotProgram: "/pilot-program",
  status: "/status",
  about: "/about",
  careers: "/careers",
  help: "/help",
  support: "/support",
  faq: "/faq",
  resources: "/resources",
  guides: "/guides",
  /** Fair comparison page (src/lib/seo/comparison-content.ts). */
  agencyAnalyticsAlternative: "/alternatives/agencyanalytics",
  /** Free SLA / uptime calculator (src/lib/tools/sla-calculator.ts). */
  /** Hub listing every free calculator (FREE_TOOLS in src/lib/seo/tools-content.ts). */
  tools: "/tools",
  slaCalculator: "/tools/sla-calculator",
  /** Free churn, retention & client lifetime value calculator (src/lib/tools/churn-calculator.ts). */
  churnCalculator: "/tools/churn-rate-calculator",
  /** Free billable hours, utilization & retainer rate calculator (src/lib/tools/billable-hours-calculator.ts). */
  billableHoursCalculator: "/tools/billable-hours-calculator",
  /** Free MSP per-user / per-device pricing, margin & markup calculator (src/lib/tools/msp-pricing-calculator.ts). */
  mspPricingCalculator: "/tools/msp-pricing-calculator",
  /** Public live demo on sample data, no sign-up (src/lib/demo/sample-workspace.ts). */
  liveDemo: "/demo",
} as const;

export const FEATURE_ROUTES = {
  aiExecutiveReports: "/features/ai-executive-reports",
  aiCopilot: "/features/ai-copilot",
  clientPortal: "/features/client-portal",
  automation: "/features/automation",
  monitoring: "/features/monitoring",
  riskIntelligence: "/features/risk-intelligence",
  healthMonitoring: "/features/health-monitoring",
  executiveDashboards: "/features/executive-dashboards",
  knowledgeBase: "/features/knowledge-base",
  incidents: "/features/incidents",
  profitability: "/features/profitability",
  customerSuccess: "/features/customer-success",
  reports: "/features/reports",
  activityTimeline: "/features/activity-timeline",
} as const;

export const USE_CASE_ROUTES = {
  marketingAgencies: "/use-cases/marketing-agencies",
  itServiceProviders: "/use-cases/it-service-providers",
  msps: "/use-cases/msps",
  consultancies: "/use-cases/consultancies",
  cybersecurityCompanies: "/use-cases/cybersecurity-companies",
  digitalAgencies: "/use-cases/digital-agencies",
  softwareAgencies: "/use-cases/software-agencies",
  automationAgencies: "/use-cases/automation-agencies",
  enterpriseTeams: "/use-cases/enterprise-teams",
} as const;

export const INDUSTRY_ROUTES = {
  marketing: "/industries/marketing",
  it: "/industries/it",
  cybersecurity: "/industries/cybersecurity",
  consulting: "/industries/consulting",
  healthcare: "/industries/healthcare",
  finance: "/industries/finance",
  legal: "/industries/legal",
  manufacturing: "/industries/manufacturing",
  technology: "/industries/technology",
  accounting: "/industries/accounting",
  facilityServices: "/industries/facility-services",
  propertyManagement: "/industries/property-management",
  recruitment: "/industries/recruitment",
  outsourcing: "/industries/outsourcing",
} as const;

export const SOLUTION_ROUTES = {
  customerHealthScore: "/solutions/customer-health-score",
  riskManagement: "/solutions/risk-management",
  incidentManagement: "/solutions/incident-management",
  slaManagement: "/solutions/sla-management",
  executiveDashboard: "/solutions/executive-dashboard",
  aiReporting: "/solutions/ai-reporting",
} as const;

/** Long-form guides (src/lib/seo/guides-content.ts). */
export const GUIDE_ROUTES = {
  automatedClientReporting: "/guides/automated-client-reporting",
  clientProfitabilityAnalysis: "/guides/client-profitability-analysis",
  slaReporting: "/guides/sla-reporting",
  customerHealthScore: "/guides/customer-health-score",
  clientChurnWarningSigns: "/guides/client-churn-warning-signs",
  quarterlyBusinessReview: "/guides/quarterly-business-review",
  monthlyClientReportTemplate: "/guides/monthly-client-report-template",
  mspClientReporting: "/guides/msp-client-reporting",
  clientDeadlineTrackingAccounting: "/guides/client-deadline-tracking-accounting",
  facilityServicesSlaReporting: "/guides/facility-services-sla-reporting",
  mspPricingModels: "/guides/msp-pricing-models",
  clientRetentionStrategies: "/guides/client-retention-strategies",
  agencyRetainerReporting: "/guides/agency-retainer-reporting",
  clientIncidentReport: "/guides/client-incident-report",
} as const;

export const TEMPLATE_ROUTES = {
  customerHealthScore: "/templates/customer-health-score",
  riskRegister: "/templates/risk-register",
  incidentResponse: "/templates/incident-response",
  slaPolicy: "/templates/sla-policy",
  executiveReport: "/templates/executive-report",
  quarterlyBusinessReview: "/templates/quarterly-business-review",
} as const;

export const LEGAL_ROUTES = {
  imprint: "/imprint",
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
  securityPolicy: "/security-policy",
  subprocessors: "/subprocessors",
  dataProcessingAgreement: "/data-processing-agreement",
  acceptableUse: "/acceptable-use",
  refundPolicy: "/refund-policy",
} as const;

export const LEGACY_LEGAL_ROUTES = {
  imprint: "/legal/imprint",
  privacy: "/legal/privacy",
  terms: "/legal/terms",
  cookies: "/legal/cookies",
} as const;

export const DASHBOARD_ROUTES = {
  home: "/dashboard",
  settings: "/settings",
  settingsLegal: "/settings/legal",
  dashboardLegal: "/dashboard/legal",
} as const;

export const HELP_LINKS = {
  documentation: MARKETING_ROUTES.documentation,
  /** Public indexable API guide — interactive OpenAPI UI remains at /api/docs (noindex). */
  apiDocumentation: "/docs/api",
  releaseNotes: "/docs/release-notes",
  statusPage: MARKETING_ROUTES.status,
  support: MARKETING_ROUTES.support,
  security: MARKETING_ROUTES.security,
  pilotProgram: MARKETING_ROUTES.pilotProgram,
  contact: MARKETING_ROUTES.contact,
  helpCenter: MARKETING_ROUTES.help,
  securityContact: `mailto:${COMPANY_CONTACT.securityEmail}`,
  feedback: `mailto:${COMPANY_CONTACT.supportEmail}?subject=${encodeURIComponent("Product feedback")}`,
} as const;

/** Canonical public/authenticated footer brand line — do not omit in compact layouts. */
export const FOOTER_BRAND_DESCRIPTION =
  "Operations Command Center for service businesses.";

export const FOOTER_SECTIONS = {
  product: [
    { label: "All features", href: MARKETING_ROUTES.features },
    { label: "Client health monitoring", href: FEATURE_ROUTES.healthMonitoring },
    { label: "Client reports", href: FEATURE_ROUTES.reports },
    { label: "Client portal", href: FEATURE_ROUTES.clientPortal },
    { label: "Incident management", href: FEATURE_ROUTES.incidents },
    { label: "Risk intelligence", href: FEATURE_ROUTES.riskIntelligence },
    { label: "Executive dashboards", href: FEATURE_ROUTES.executiveDashboards },
    { label: "Automation", href: FEATURE_ROUTES.automation },
    { label: "Profitability", href: FEATURE_ROUTES.profitability },
    { label: "Activity timeline", href: FEATURE_ROUTES.activityTimeline },
    { label: "AI Copilot", href: FEATURE_ROUTES.aiCopilot },
    { label: "Integrations", href: MARKETING_ROUTES.integrations },
    { label: "Pricing", href: MARKETING_ROUTES.pricing },
    { label: "Enterprise", href: MARKETING_ROUTES.enterprise },
    { label: "Security", href: MARKETING_ROUTES.security },
    { label: "Compliance", href: MARKETING_ROUTES.compliance },
    { label: "Launch pricing", href: `${MARKETING_ROUTES.pricing}#launch-pricing` },
  ],
  solutions: [
    { label: "All solutions", href: MARKETING_ROUTES.solutions },
    { label: "Customer health score software for MSPs", href: SOLUTION_ROUTES.customerHealthScore },
    { label: "SLA tracking for MSPs", href: SOLUTION_ROUTES.slaManagement },
    { label: "Automated client reporting for agencies", href: SOLUTION_ROUTES.aiReporting },
    { label: "NIS2 incident management for IT service providers", href: SOLUTION_ROUTES.incidentManagement },
    { label: "Risk management", href: SOLUTION_ROUTES.riskManagement },
    { label: "Executive dashboard", href: SOLUTION_ROUTES.executiveDashboard },
    { label: "Use cases", href: MARKETING_ROUTES.useCases },
    { label: "MSPs", href: USE_CASE_ROUTES.msps },
    { label: "Marketing agencies", href: USE_CASE_ROUTES.marketingAgencies },
    { label: "Automation agencies", href: USE_CASE_ROUTES.automationAgencies },
    { label: "Consultancies", href: USE_CASE_ROUTES.consultancies },
    { label: "Enterprise teams", href: USE_CASE_ROUTES.enterpriseTeams },
  ],
  industries: [
    { label: "Industries", href: MARKETING_ROUTES.industries },
    { label: "Accounting & bookkeeping", href: INDUSTRY_ROUTES.accounting },
    { label: "Marketing agencies", href: INDUSTRY_ROUTES.marketing },
    { label: "IT services & MSPs", href: INDUSTRY_ROUTES.it },
    { label: "Facility services", href: INDUSTRY_ROUTES.facilityServices },
    { label: "Property management", href: INDUSTRY_ROUTES.propertyManagement },
    { label: "Recruitment & staffing", href: INDUSTRY_ROUTES.recruitment },
    { label: "Outsourcing & BPO", href: INDUSTRY_ROUTES.outsourcing },
    { label: "Consulting", href: INDUSTRY_ROUTES.consulting },
    { label: "Cybersecurity", href: INDUSTRY_ROUTES.cybersecurity },
    { label: "Legal services", href: INDUSTRY_ROUTES.legal },
    { label: "Financial services", href: INDUSTRY_ROUTES.finance },
    { label: "Healthcare", href: INDUSTRY_ROUTES.healthcare },
    { label: "Technology", href: INDUSTRY_ROUTES.technology },
    { label: "Manufacturing", href: INDUSTRY_ROUTES.manufacturing },
  ],
  resources: [
    { label: "Live demo (no sign-up)", href: MARKETING_ROUTES.liveDemo },
    { label: "Resources", href: MARKETING_ROUTES.resources },
    { label: "Guides", href: MARKETING_ROUTES.guides },
    { label: "Client churn warning signs", href: GUIDE_ROUTES.clientChurnWarningSigns },
    { label: "Customer health score guide", href: GUIDE_ROUTES.customerHealthScore },
    { label: "Automated client reporting", href: GUIDE_ROUTES.automatedClientReporting },
    { label: "SLA reporting guide", href: GUIDE_ROUTES.slaReporting },
    { label: "Client profitability analysis", href: GUIDE_ROUTES.clientProfitabilityAnalysis },
    { label: "Templates", href: MARKETING_ROUTES.templates },
    { label: "Customer health score template", href: TEMPLATE_ROUTES.customerHealthScore },
    { label: "Risk register template", href: TEMPLATE_ROUTES.riskRegister },
    { label: "Incident response template", href: TEMPLATE_ROUTES.incidentResponse },
    { label: "SLA policy template", href: TEMPLATE_ROUTES.slaPolicy },
    { label: "Free calculators", href: MARKETING_ROUTES.tools },
    { label: "SLA & uptime calculator", href: MARKETING_ROUTES.slaCalculator },
    { label: "Churn & retention calculator", href: MARKETING_ROUTES.churnCalculator },
    { label: "Billable hours calculator", href: MARKETING_ROUTES.billableHoursCalculator },
    { label: "MSP pricing calculator", href: MARKETING_ROUTES.mspPricingCalculator },
    { label: "Executive report template", href: TEMPLATE_ROUTES.executiveReport },
    { label: "QBR template", href: TEMPLATE_ROUTES.quarterlyBusinessReview },
    { label: "AgencyAnalytics alternative", href: MARKETING_ROUTES.agencyAnalyticsAlternative },
    { label: "Documentation", href: MARKETING_ROUTES.documentation },
    { label: "API documentation", href: "/docs/api" },
    { label: "Support", href: MARKETING_ROUTES.support },
    { label: "Status", href: MARKETING_ROUTES.status },
  ],
  legal: [
    { label: "Privacy", href: LEGAL_ROUTES.privacy },
    { label: "Terms", href: LEGAL_ROUTES.terms },
    { label: "Refund Policy", href: LEGAL_ROUTES.refundPolicy },
    { label: "Cookies", href: LEGAL_ROUTES.cookies },
    { label: "Imprint", href: LEGAL_ROUTES.imprint },
    { label: "Security Policy", href: LEGAL_ROUTES.securityPolicy },
    { label: "Vulnerability Disclosure", href: MARKETING_ROUTES.vulnerabilityDisclosure },
    { label: "Sub-processors", href: LEGAL_ROUTES.subprocessors },
    { label: "DPA", href: LEGAL_ROUTES.dataProcessingAgreement },
    { label: "Acceptable Use", href: LEGAL_ROUTES.acceptableUse },
  ],
  company: [
    { label: "About", href: MARKETING_ROUTES.about },
    { label: "Careers", href: MARKETING_ROUTES.careers },
    { label: "Contact", href: MARKETING_ROUTES.contact },
    { label: "Help", href: MARKETING_ROUTES.help },
    { label: "FAQ", href: MARKETING_ROUTES.faq },
  ],
} as const;

/** Compact authenticated/public-inline footer — legal + company parity with marketing sections. */
export const FOOTER_LINKS = [
  ...FOOTER_SECTIONS.legal,
  ...FOOTER_SECTIONS.company,
  { label: "Support", href: MARKETING_ROUTES.support },
  { label: "Status", href: MARKETING_ROUTES.status },
  { label: "Documentation", href: MARKETING_ROUTES.documentation },
  { label: "Launch pricing", href: `${MARKETING_ROUTES.pricing}#launch-pricing` },
] as const;

export const PUBLIC_DOC_ROUTES = DOC_PAGE_SLUGS.map((slug) => `/docs/${slug}`) as readonly string[];

export const PUBLIC_SITEMAP_ROUTES = [
  // /pilot-program redirects to the launch pricing on /pricing (vercel.json).
  ...Object.values(MARKETING_ROUTES).filter((route) => route !== MARKETING_ROUTES.pilotProgram),
  ...Object.values(LEGAL_ROUTES),
  ...Object.values(FEATURE_ROUTES),
  ...Object.values(USE_CASE_ROUTES),
  ...Object.values(INDUSTRY_ROUTES),
  ...Object.values(SOLUTION_ROUTES),
  ...Object.values(TEMPLATE_ROUTES),
  ...Object.values(GUIDE_ROUTES),
  "/docs",
  "/docs/release-notes",
  ...PUBLIC_DOC_ROUTES,
] as const;
