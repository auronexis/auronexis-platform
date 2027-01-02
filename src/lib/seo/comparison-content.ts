import { FEATURE_ROUTES, MARKETING_ROUTES, SOLUTION_ROUTES, TEMPLATE_ROUTES } from "@/lib/company/company-links";

/**
 * Fair comparison pages. Every competitor fact comes from the competitor's own public page
 * on the stated date; anything not published there is described as "not listed", never as
 * "missing". Update `checkedOn` and the rows together when re-checking.
 */
export type ComparisonRow = {
  criterion: string;
  competitor: string;
  auroranexis: string;
};

export type ComparisonPageContent = {
  path: string;
  competitorName: string;
  checkedOn: string;
  title: string;
  seoTitle: string;
  description: string;
  metaDescription: string;
  intro: string;
  rows: readonly ComparisonRow[];
  costExample: { heading: string; rows: readonly ComparisonRow[]; note: string };
  chooseCompetitor: readonly string[];
  chooseAuroranexis: readonly string[];
  together: string;
  sources: ReadonlyArray<{ label: string; href: string }>;
  faq: ReadonlyArray<{ question: string; answer: string }>;
  /** Competitor pricing at a glance — answers "<competitor> pricing" searches with dated facts. */
  pricingSnapshot: {
    heading: string;
    checkedOn: string;
    intro: string;
    items: readonly string[];
    sourceHref: string;
  };
  /** Other tools people compare, each fact from that vendor's own pricing page on `checkedOn`. */
  otherAlternatives: {
    heading: string;
    checkedOn: string;
    intro: string;
    /** How the list was put together — stated plainly, no claim of hands-on testing. */
    method: { heading: string; items: readonly string[]; note: string };
    items: ReadonlyArray<{
      name: string;
      href: string;
      /** Short "for ..." label (no superlatives) used in the heading and the quick comparison table. */
      label: string;
      bestFor: string;
      pricing: string;
      /** Pricing model in a few words, derived from `pricing`. */
      pricingModel: string;
      /** Free plan or trial in a few words, derived from `pricing`. */
      freeOption: string;
      /** Main limit to know before choosing, derived from the listed facts. */
      watchOut: string;
    }>;
  };
  relatedLinks: ReadonlyArray<{ label: string; href: string }>;
  trademarkNote: string;
};

/**
 * Date every competitor fact on the AgencyAnalytics page was last checked against the vendor's
 * own pricing page. Change it only together with the facts, and keep the page's entry in
 * content-dates.ts on the same day (a test enforces this).
 */
export const AGENCYANALYTICS_FACTS_CHECKED_ON = "2 January 2027";
const CHECKED = AGENCYANALYTICS_FACTS_CHECKED_ON;


export const AGENCYANALYTICS_ALTERNATIVE: ComparisonPageContent = {
  path: MARKETING_ROUTES.agencyAnalyticsAlternative,
  competitorName: "AgencyAnalytics",
  checkedOn: CHECKED,
  title: "10 AgencyAnalytics alternatives in 2027, compared by price",
  seoTitle: "10 AgencyAnalytics Alternatives & Prices 2027",
  description:
    "Swydo, DashThis, Databox, Whatagraph, Klipfolio, Porter Metrics, Supermetrics, ReportGarden, Google Data Studio and Auroranexis: what each AgencyAnalytics alternative is for, what it costs, and when AgencyAnalytics itself is the better choice. Every price is taken from the vendor's own pricing page and dated.",
  metaDescription:
    "10 AgencyAnalytics alternatives with prices from each vendor: Swydo, DashThis, Databox, Klipfolio, Porter Metrics, free plans and more. Checked Jan 2027.",
  intro:
    "Agencies usually search for an AgencyAnalytics alternative for one of two reasons: the per-client price adds up as the client list grows, or they need more than marketing dashboards — a way to see which clients are at risk, whether service levels are met and what was delivered. Below are ten alternatives with their published prices, including two free options, followed by AgencyAnalytics pricing and a closer comparison with Auroranexis, so you can decide which one fits your work.",
  rows: [
    {
      criterion: "Main focus",
      competitor: "Reporting and dashboards for marketing agencies, with 90+ marketing integrations",
      auroranexis:
        "Client operations for service businesses: health score per client, SLA tracking, incidents, risks, client reports and portal",
    },
    {
      criterion: "Pricing model",
      competitor: "Per client: USD 20 per client per month, billed annually (Core plan); volume pricing from 25 clients",
      auroranexis:
        "Per workspace: Professional EUR 179/month (up to 25 clients, 3 team members), Business EUR 599/month (up to 100 clients, 10 team members); VAT added at checkout",
    },
    {
      criterion: "Free plan",
      competitor: "None listed on the pricing page; paid plans only",
      auroranexis: "Free plan: up to 5 clients and 1 team member, with client reports, PDF export and the client portal; no time limit",
    },
    {
      criterion: "Free trial",
      competitor: "14 days, no credit card",
      auroranexis: "7 days on the Business plan, no payment details (limited to 10 clients, 3 team members)",
    },
    {
      criterion: "Team members",
      competitor: "Unlimited staff users and client users",
      auroranexis: "3 (Professional) or 10 (Business) team members; custom on Enterprise",
    },
    {
      criterion: "Data sources",
      competitor: "90+ marketing integrations (ads, SEO, social, analytics), Google Sheets, custom metrics, API",
      auroranexis:
        "No marketing data connectors. Work is recorded in Auroranexis; notifications via Slack, Microsoft Teams and webhooks; REST API on Enterprise",
    },
    {
      criterion: "Client reports",
      competitor: "Automated, scheduled reports with approvals, AI summary and version history",
      auroranexis:
        "Report templates and schedules that draft from client data (health, SLAs, incidents, risks); human review before publishing; PDF and portal",
    },
    {
      criterion: "Client portal and branding",
      competitor: "White-labeled client portal, custom domain and custom email",
      auroranexis: "Client portal on all plans; white-label branding from Professional",
    },
    {
      criterion: "Client health score",
      competitor: "Not listed (goals, alerts and anomaly detection on marketing metrics are listed)",
      auroranexis: "Health score per client from delivery, SLA, incident, risk and engagement signals",
    },
    {
      criterion: "SLA tracking",
      competitor: "Not listed",
      auroranexis: "Response and resolution targets per priority and client (Business plan)",
    },
    {
      criterion: "Incidents and risk register",
      competitor: "Not listed",
      auroranexis: "Incident records and a risk register with likelihood × impact score, owner and mitigation (Business plan)",
    },
    {
      criterion: "Client profitability",
      competitor: "Not listed as a product feature",
      auroranexis: "Revenue, cost and margin per client next to its health (from Professional)",
    },
    {
      criterion: "Refunds",
      competitor: "30-day money-back guarantee",
      auroranexis: "Trial ends automatically without charge and the workspace stays on the Free plan; paid plans follow the published refund and cancellation policy",
    },
  ],
  costExample: {
    heading: "List price example",
    rows: [
      {
        criterion: "10 clients",
        competitor: "USD 200 per month (10 × USD 20, billed annually)",
        auroranexis: "EUR 179 per month (Professional)",
      },
      {
        criterion: "25 clients",
        competitor: "USD 500 per month (25 × USD 20, billed annually; volume pricing available)",
        auroranexis: "EUR 179 per month (Professional, up to 25 clients)",
      },
      {
        criterion: "60 clients",
        competitor: "Volume pricing on request",
        auroranexis: "EUR 599 per month (Business, up to 100 clients)",
      },
    ],
    note: "Published list prices only, before tax, in each vendor's own currency, without conversion. They do not include add-ons, discounts or user limits, so compare your own setup before deciding.",
  },
  chooseCompetitor: [
    "Your clients mainly buy SEO, PPC or social media services and expect performance dashboards",
    "You need automatic data pulls from Google Ads, GA4, Meta and similar platforms",
    "You want unlimited staff users at no extra cost",
    "You prefer a longer trial (14 days) or a money-back guarantee",
  ],
  chooseAuroranexis: [
    "You run an agency, an MSP or IT service provider, or a recruitment firm with ongoing client accounts and need to see which clients are at risk",
    "You promise response or resolution times and need to prove them per client",
    "You want incidents, risks, reports and the client portal for each account in one place",
    "You want one price for the workspace instead of a price per client",
  ],
  together:
    "Some marketing agencies use both: a marketing reporting tool for channel performance, and Auroranexis for account health, service levels and the client relationship. Auroranexis does not import marketing metrics, so in that setup the marketing report stays in the reporting tool.",
  sources: [
    { label: `AgencyAnalytics pricing and feature list (checked ${CHECKED})`, href: "https://agencyanalytics.com/pricing" },
    { label: `Swydo pricing (checked ${CHECKED})`, href: "https://www.swydo.com/pricing/" },
    { label: `Raven Tools pricing (checked ${CHECKED})`, href: "https://raventools.com/marketing-platform/pricing/" },
    { label: `DashThis pricing (checked ${CHECKED})`, href: "https://dashthis.com/pricing/" },
    { label: `Databox pricing (checked ${CHECKED})`, href: "https://databox.com/pricing" },
    { label: `Whatagraph pricing (checked ${CHECKED})`, href: "https://whatagraph.com/pricing" },
    { label: `Klipfolio pricing (checked ${CHECKED})`, href: "https://www.klipfolio.com/pricing" },
    { label: `Porter Metrics pricing (checked ${CHECKED})`, href: "https://portermetrics.com/en/pricing/" },
    { label: `Supermetrics pricing (checked ${CHECKED})`, href: "https://supermetrics.com/pricing" },
    { label: `ReportGarden pricing (checked ${CHECKED})`, href: "https://www.reportgarden.com/pricing" },
    { label: `Google Data Studio pricing (checked ${CHECKED})`, href: "https://cloud.google.com/data-studio" },
    { label: "Auroranexis pricing", href: MARKETING_ROUTES.pricing },
    { label: "Auroranexis integrations", href: MARKETING_ROUTES.integrations },
  ],
  faq: [
    {
      question: "How much does AgencyAnalytics cost?",
      answer:
        `As of ${CHECKED}, AgencyAnalytics lists its Core plan at USD 20 per client per month, billed annually, with 20% saved on annual billing, a free 14-day trial and discounted per-client pricing from 25 clients. Add-ons such as AI Tracker and Rank Tracker cost extra.`,
    },
    {
      question: "What are the main AgencyAnalytics competitors?",
      answer:
        "For marketing reporting, people most often compare Swydo, DashThis, Databox and Whatagraph, followed by Klipfolio, Porter Metrics, Supermetrics, ReportGarden and Google Data Studio (formerly Looker Studio). Auroranexis is an alternative when the need is running client accounts — health scores, SLAs, incidents and client reports — rather than marketing dashboards.",
    },
    {
      question: "What is the best AgencyAnalytics alternative?",
      answer:
        "It depends on what you need. For marketing performance reports, look at other marketing reporting tools. If you need to run client accounts — health scores, SLAs, incidents, risks and client reports — Auroranexis covers that, but it does not import marketing data.",
    },
    {
      question: "Is there a free AgencyAnalytics alternative?",
      answer:
        `Yes, with limits. As of ${CHECKED}, Google Data Studio (formerly Looker Studio) is available at no charge for report creators and viewers; marketing data from sources other than Google usually needs a paid connector. Porter Metrics has a free plan with 3 connected accounts and 30 days of historical data. Neither includes the scheduled, white-labeled client reports AgencyAnalytics sells. Auroranexis has a Free plan for up to 5 clients with client reports, PDF export and a client portal, but it does not import marketing data, so it is not a free replacement for marketing dashboards.`,
    },
    {
      question: "What is the difference between DashThis and AgencyAnalytics?",
      answer:
        `Mainly the pricing model. As of ${CHECKED}, DashThis charges by dashboard (Individual plan: 3 dashboards and 15 data sources for USD 44 per month billed annually), while AgencyAnalytics charges per client (USD 20 per client per month, billed annually) with unlimited staff and client users. Both offer a 14-day free trial.`,
    },
    {
      question: "What is the difference between AgencyAnalytics and Raven Tools?",
      answer:
        `They are priced and built differently. Raven Tools, a TapClicks product, is an SEO toolset with reporting: a site auditor, backlink research and rank tracking, plus unlimited automated client reports on every plan. As of ${CHECKED}, Raven Tools is priced by domains (campaigns) and users: Small Biz costs $39 per month billed annually or $49 month-to-month for 2 domains and 2 users, and the largest plan, Lead, costs $399 per month billed annually for 320 domains and 40 users; every account starts with a 7-day free trial. AgencyAnalytics charges per client (USD 20 per client per month, billed annually) and focuses on cross-channel marketing reports with 90+ integrations. If SEO audits and rankings are the core of your service, Raven Tools fits that job; for reports across ads, social and analytics, AgencyAnalytics does. Auroranexis covers a different job: health scores, SLAs, incidents and client reports per client account.`,
    },
  {
      question: "Is Auroranexis cheaper than AgencyAnalytics?",
      answer:
        `The pricing models differ: AgencyAnalytics charges per client (USD 20 per client per month on annual billing as of ${CHECKED}), Auroranexis charges per workspace (free for up to 5 clients, EUR 179 per month for up to 25 clients). Which is cheaper depends on your client count, team size and currency.`,
    },
    {
      question: "What does AgencyAnalytics cost for 10 or 25 clients?",
      answer:
        `At the listed Core price (USD 20 per client per month, billed annually, as of ${CHECKED}), 10 clients cost USD 200 per month and 25 clients USD 500 per month, before any volume discount AgencyAnalytics offers from 25 clients on request. Auroranexis Professional costs EUR 179 per month for up to 25 clients and 3 team members, whatever the client count. The two prices are in different currencies and the products cover different jobs, so compare them on the work you need done.`,
    },
    {
      question: "Can Auroranexis pull data from Google Analytics or Google Ads?",
      answer:
        "No. Auroranexis has no marketing data connectors. It focuses on delivery and relationship data: SLAs, incidents, risks, reports and health per client.",
    },
    {
      question: "Can I try Auroranexis for free?",
      answer:
        "Yes. The Free plan covers up to 5 clients and 1 team member with no time limit. New workspaces also get a 7-day trial of the Business plan without payment details; it ends automatically and the workspace stays on the Free plan. One trial per company. To look around first, the live demo at auroranexis.com/demo runs on sample data and needs no sign-up.",
    },
    {
      question: "Can I move my clients from AgencyAnalytics to Auroranexis?",
      answer:
        "You can add clients in Auroranexis and set up their SLA policies, risks and report templates. There is no automatic import from AgencyAnalytics.",
    },
  ],
  pricingSnapshot: {
    heading: "AgencyAnalytics pricing in 2027",
    checkedOn: CHECKED,
    intro:
      "AgencyAnalytics charges per client. This is what its public pricing page shows; prices are in USD and may differ by region and currency.",
    items: [
      "Core plan: USD 20 per client per month, billed annually (annual billing saves 20% compared with monthly).",
      "Monthly plans have no commitment; annual plans have a one-year commitment.",
      "Unlimited staff users and client users are included.",
      "From 25 clients: discounted per-client pricing on request, with dedicated onboarding and priority support.",
      "Optional add-ons (billed annually): AI Tracker USD 20.83 per month for 250 credits, Rank Tracker USD 41.67 per month for 500 keywords.",
      "Free 14-day trial, no credit card required.",
      "Billing currencies: USD, CAD, AUD, NZD, GBP and EUR.",
    ],
    sourceHref: "https://agencyanalytics.com/pricing",
  },
  otherAlternatives: {
    heading: "10 AgencyAnalytics alternatives and competitors, by need",
    checkedOn: CHECKED,
    method: {
      heading: "How we compared these tools",
      items: [
        `Pricing model and entry price, taken from each vendor's own pricing page on ${CHECKED}.`,
        "Whether there is a free plan or a free trial, and whether a credit card is needed, as the vendor states it.",
        "What the tool is built to show clients: marketing data, dashboards, or the running of client accounts.",
        "Who it suits, judged from the vendor's own plans and limits.",
      ],
      note: "We did not run paid accounts of every tool. Where a vendor does not publish something, we say it is not listed rather than guess.",
    },
    intro:
      "Nine of these are marketing reporting or data tools, like AgencyAnalytics itself; the tenth, Auroranexis, covers client operations instead of marketing data. Pick by what you need to show clients and how you want to be billed: per client, per data source, per dashboard, per connected account or per workspace. Prices are the entry prices on each vendor's own pricing page on the date shown; some vendors show prices in USD or EUR depending on where you open the page.",
    items: [
      {
        name: "Swydo",
        href: "https://www.swydo.com/pricing/",
        label: "For pricing by data source",
        bestFor: "Marketing reports priced by data source instead of by client, with unlimited clients, users and reports",
        pricing: "From 69 per month, or from 62 per month billed annually, for the first 10 data sources (shown in USD or EUR depending on region); 14-day free trial, no credit card",
        pricingModel: "Per data source",
        freeOption: "14-day free trial",
        watchOut: "The price rises with each block of data sources you connect.",
      },
      {
        name: "DashThis",
        href: "https://dashthis.com/pricing/",
        label: "For a few simple dashboards",
        bestFor: "Simple marketing dashboards for a small number of clients",
        pricing: "Individual plan USD 54 per month, or USD 44 per month billed annually, for 3 dashboards and 15 sources; 14-day free trial",
        pricingModel: "Per dashboard",
        freeOption: "14-day free trial",
        watchOut: "The Individual plan covers 3 dashboards and 15 sources.",
      },
      {
        name: "Databox",
        href: "https://databox.com/pricing",
        label: "For KPIs beyond marketing",
        bestFor: "KPI dashboards and AI analytics across business tools, not only marketing; an Agency plan for many clients",
        pricing: "No free plan; Agency plan from USD 79 per month billed annually, plus USD 20 per month for each extra account pack; Business plan USD 399 per month billed annually (USD 499 monthly); 14-day trial, no credit card",
        pricingModel: "Per plan, plus account packs",
        freeOption: "14-day trial, no free plan",
        watchOut: "Each extra account pack adds USD 20 per month.",
      },
      {
        name: "Whatagraph",
        href: "https://whatagraph.com/pricing",
        label: "For cross-channel marketing data",
        bestFor: "Agencies that want cross-channel marketing data collected in one place, with a larger plan for AI analysis",
        pricing: "Data Hub EUR 38 per month billed annually for 10 sources, with a 7-day free trial; Intelligence Hub from EUR 399 per month billed annually for 25 sources, by demo (euro view; annual billing saves 25%)",
        pricingModel: "Per plan and number of sources",
        freeOption: "7-day free trial on Data Hub",
        watchOut: "The Intelligence Hub plan is sold by demo, without a free trial.",
      },
      {
        name: "Klipfolio",
        href: "https://www.klipfolio.com/pricing",
        label: "For building your own dashboards",
        bestFor: "Agencies that build their own dashboards from many data sources and want unlimited users",
        pricing: "Base plan USD 120 per month billed annually (USD 140 monthly) for 3 dashboards; Grow USD 190 per month billed annually for 10 dashboards; 14-day free trial, no credit card",
        pricingModel: "Per dashboard tier",
        freeOption: "14-day free trial",
        watchOut: "The Base plan covers 3 dashboards.",
      },
      {
        name: "Porter Metrics",
        href: "https://portermetrics.com/en/pricing/",
        label: "For Google Data Studio users",
        bestFor: "Marketing data in Google Data Studio, Sheets or AI tools, priced by connected account",
        pricing: "Free plan with 3 connected accounts and 30 days of history; paid from USD 12.50 per connected account per month; 15-day free trial, no credit card",
        pricingModel: "Per connected account",
        freeOption: "Free plan for 3 accounts, 15-day trial",
        watchOut: "The free plan keeps only 30 days of history.",
      },
      {
        name: "Supermetrics",
        href: "https://supermetrics.com/pricing",
        label: "For moving data into BI tools",
        bestFor: "Pulling marketing data into Google Data Studio, Sheets, Excel or Power BI rather than a separate reporting app",
        pricing: "Starter USD 59 per month, or USD 44 per month billed yearly, for 2 data sources and 1 destination; Growth USD 222 per month (USD 177 billed yearly) for 7 data sources; 14-day free trial on data source connectors",
        pricingModel: "Per data source and destination",
        freeOption: "14-day trial on connectors",
        watchOut: "It moves data; the reports are built in another tool.",
      },
      {
        name: "ReportGarden",
        href: "https://www.reportgarden.com/pricing",
        label: "For a fixed price with few clients",
        bestFor: "Small agencies that want a fixed price for a small number of clients",
        pricing: "Standard 75 per month for up to 5 clients; Professional 125 per month for up to 10 clients (the page shows a $ sign without naming the currency); 14-day free trial, no credit card",
        pricingModel: "Per client tier",
        freeOption: "14-day free trial",
        watchOut: "Plans stop at 5 or 10 clients, and the currency is not named.",
      },
      {
        name: "Google Data Studio (formerly Looker Studio)",
        href: "https://cloud.google.com/data-studio",
        label: "For free do-it-yourself reports",
        bestFor: "Free, do-it-yourself report building, mainly on Google data such as GA4 and Google Ads",
        pricing: "No charge for creators and report viewers; Data Studio Pro USD 9 per user per project per month; other data sources often need a paid connector",
        pricingModel: "Free; Pro per user per project",
        freeOption: "Free for creators and viewers",
        watchOut: "Non-Google data sources often need a paid connector.",
      },
      {
        name: "Auroranexis",
        href: MARKETING_ROUTES.pricing,
        label: "For client operations, not marketing data",
        bestFor:
          "Running client accounts rather than marketing reports: health score per client, SLAs, incidents, risks, client reports and a client portal",
        pricing: "Free plan for up to 5 clients; Professional EUR 179 per month for up to 25 clients; Business EUR 599 per month for up to 100 clients; 7-day free trial without payment details",
        pricingModel: "Per workspace",
        freeOption: "Free plan for 5 clients, 7-day trial",
        watchOut: "No marketing data connectors.",
      },
    ],
  },
  relatedLinks: [
    { label: "Customer health score software", href: SOLUTION_ROUTES.customerHealthScore },
    { label: "SLA management software", href: SOLUTION_ROUTES.slaManagement },
    { label: "Automated client reporting", href: SOLUTION_ROUTES.aiReporting },
    { label: "Client portal", href: FEATURE_ROUTES.clientPortal },
    { label: "Quarterly business review template", href: TEMPLATE_ROUTES.quarterlyBusinessReview },
    { label: "Pricing", href: MARKETING_ROUTES.pricing },
    { label: "Live demo (no sign-up)", href: MARKETING_ROUTES.liveDemo },
  ],
  trademarkNote:
    "AgencyAnalytics, Swydo, DashThis, Databox and Whatagraph are trademarks of their owners, as are Klipfolio, Porter Metrics, Supermetrics, ReportGarden, Google Data Studio, Looker Studio, Raven Tools and TapClicks. Auroranexis is not affiliated with or endorsed by any of them. Competitor information is taken from its public website on the date shown and may have changed since — check the source before deciding.",
};
