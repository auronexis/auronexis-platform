import { COMPANY_INFORMATION } from "@/lib/company/company-information";
import {
  FEATURE_ROUTES,
  GUIDE_ROUTES,
  INDUSTRY_ROUTES,
  MARKETING_ROUTES,
  SOLUTION_ROUTES,
  TEMPLATE_ROUTES,
  USE_CASE_ROUTES,
} from "@/lib/company/company-links";

/**
 * Long-form guides for search visitors who are not looking for Auroranexis yet, but for an
 * answer to a problem Auroranexis solves. Rules for every guide:
 *
 * - Practical and complete on its own: a reader should be able to act on it without buying anything.
 * - No invented statistics, benchmarks, customers or quotes. Example numbers are labelled as examples.
 * - Product statements must match the live feature, solution and pricing pages.
 * - When you change a guide, update `updated` (and content-dates.ts) in the same PR.
 */

export type GuideLink = { label: string; href: string };

export type GuideSection = {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  steps?: ReadonlyArray<{ title: string; text: string }>;
  /** Short example, rendered as a highlighted box after paragraphs, bullets and steps. */
  example?: { title: string; lines: readonly string[] };
  /** Paragraph rendered after the example. */
  closing?: string;
  links?: readonly GuideLink[];
};

export type GuideContent = {
  slug: string;
  path: string;
  /** Visible H1. */
  title: string;
  /** <title> without the " | Auroranexis" suffix — keep it ≤ 46 characters. */
  seoTitle: string;
  /** Meta description — ≤ 155 characters. */
  description: string;
  /** Short teaser for the guides hub. */
  summary: string;
  published: string;
  updated: string;
  readingMinutes: number;
  intro: readonly string[];
  sections: readonly GuideSection[];
  /** Honest "where the product fits" block. */
  productFit: { heading: string; paragraphs: readonly string[]; links: readonly GuideLink[] };
  faq: ReadonlyArray<{ question: string; answer: string }>;
};

/** Author byline uses the legal name from the imprint data (single source of truth). */
export const GUIDES_AUTHOR = {
  name: COMPANY_INFORMATION.owner,
  role: "Founder, Auroranexis",
  linkedInUrl: COMPANY_INFORMATION.founderLinkedInUrl,
} as const;

const automatedClientReporting: GuideContent = {
  slug: "automated-client-reporting",
  path: GUIDE_ROUTES.automatedClientReporting,
  title: "Client reporting: what it is, what to include and how to automate it",
  seoTitle: "Client Reporting: What It Is & How to Automate",
  description:
    "What client reporting is, what a client report should include, the client reporting process step by step, and how to automate it with a human review.",
  summary:
    "What client reporting is, what every report should contain, the process step by step, and what to automate without losing the human review.",
  published: "2026-10-23",
  updated: "2026-12-19",
  readingMinutes: 10,
  intro: [
    "Client reporting is the regular update a service business gives each client about the work delivered, the results against what was agreed, any problems, and what happens next. For a marketing agency it is usually a monthly performance report; for an MSP or IT service provider, a service report with response times and incidents; for a recruitment firm, a status update per open role.",
    "If you run a service business with recurring clients, you probably send some kind of monthly or quarterly report. Most teams build these by hand — copying numbers from a ticket system, a spreadsheet and last month's slides into a new document for every client.",
    "Automated client reporting means the structure, the numbers and the delivery are prepared for you, so a person only has to check the draft and add judgement. Done well, it saves hours every month and makes every client report consistent. Done badly, it sends clients a wall of numbers nobody reads. This guide shows the difference.",
  ],
  sections: [
    {
      heading: "What is client reporting?",
      paragraphs: [
        "Client reporting is the recurring, structured account of what you did for a client and how well it went. A good client report answers three questions in the first minute: is the service working, was there a problem and what was done about it, and does the client need to decide anything.",
        "There are four common types. Most service businesses use one or two of them:",
      ],
      bullets: [
        "Marketing performance reports: campaign, SEO, ads and social results for retainer clients, usually built in a marketing dashboard tool.",
        "Service or operational reports: work delivered, response and resolution times against the contract, incidents and open risks. Common for MSPs, IT service providers and web or software agencies.",
        "Account status updates: progress per open role, project or deliverable, typical in recruitment and staffing.",
        "Quarterly business reviews (QBRs): a less frequent, forward-looking review of trends, results and plans with the client's decision makers.",
      ],
      links: [
        { label: "How to run a quarterly business review", href: GUIDE_ROUTES.quarterlyBusinessReview },
        { label: "Monthly client report outline", href: GUIDE_ROUTES.monthlyClientReportTemplate },
      ],
    },
    {
      heading: "What should be automated — and what should not",
      paragraphs: [
        "The goal is not to remove people from reporting. It is to remove the copying and formatting, so the time that is left goes into the part only a person can do: explaining what the numbers mean for this particular client.",
      ],
      bullets: [
        "Automate: collecting the figures for the reporting period, filling a fixed report structure, creating the next draft on a schedule, exporting a PDF or publishing to a portal, and keeping a record of what each client received.",
        "Keep human: the summary in plain language, the explanation of anything that went wrong, recommendations, and the final decision to send.",
        "Never automate: sending a report that nobody on your team has read. One wrong number in an unreviewed report costs more trust than ten late reports.",
      ],
    },
    {
      heading: "What belongs in a recurring client report",
      paragraphs: [
        "Clients rarely read long reports. They want to know three things: is the service working, was there a problem, and do they need to decide anything. A structure that answers those questions works for almost any service business — marketing and digital agencies, MSPs and IT service providers, web and software agencies, or recruitment firms.",
      ],
      steps: [
        { title: "Summary", text: "Three to five sentences in plain language: how the period went and the one thing the client should know." },
        { title: "Work delivered", text: "What you did in the period, compared with what was agreed." },
        { title: "Service levels", text: "Response and resolution times against the targets in your contract, if you have them." },
        { title: "Issues and incidents", text: "What went wrong, what you did about it, and what prevents it from happening again." },
        { title: "Open risks and decisions", text: "Anything that needs the client's attention or approval." },
        { title: "Next period", text: "Planned work and dates, so the next report has something to measure against." },
      ],
      links: [{ label: "Executive report template", href: TEMPLATE_ROUTES.executiveReport }],
    },
    {
      heading: "The client reporting process, step by step",
      paragraphs: [
        "The same five steps work whether you report monthly or quarterly. Steps 2, 3 and 5 are the ones worth automating; step 4 is the one that must stay with a person.",
      ],
      steps: [
        {
          title: "Start with one template",
          text: "Write one report structure for all clients, using the sections above. Resist building a custom report per client — you can vary the content, not the structure.",
        },
        {
          title: "Define the period and the data sources",
          text: "Decide which records feed each section — tickets, incidents, delivered work, SLA results — and make sure they are recorded somewhere you can query, not in people's inboxes.",
        },
        {
          title: "Generate a draft per client",
          text: "At the end of the period, let your tool fill the template with that client's figures for that period. The draft should be complete enough that a reviewer only edits, never builds.",
        },
        {
          title: "Review in fifteen minutes",
          text: "Check that the numbers match what the client sees, write the summary, explain any miss, and remove anything that is not useful to this client.",
        },
        {
          title: "Publish, keep the record, schedule the next draft",
          text: "Send or publish the report, keep a copy of exactly what was delivered, and have the next draft created automatically so the cadence never depends on someone remembering.",
        },
      ],
    },
    {
      heading: "Client reporting software: marketing dashboards or operational reports",
      paragraphs: [
        "When you search for client reporting software, most results are marketing dashboards. They connect to advertising, SEO and social media accounts and chart those metrics for agency clients. If your reports are mainly campaign performance, that is the right kind of tool.",
        "If your reports are about the service itself — work delivered, response times, incidents, open risks — you need operational reporting: reports built from your delivery records, with a review step and a history of what each client received. Ask these questions before you choose:",
      ],
      bullets: [
        "Where does the data come from, and will the numbers match what the client sees?",
        "Is there a review step before anything reaches the client?",
        "Can clients see their reports in a portal, or only as email attachments?",
        "Is there a history of every report you delivered, for renewals and disputes?",
        "How does the price grow with the number of clients you serve?",
      ],
      links: [{ label: "10 AgencyAnalytics alternatives compared by price", href: MARKETING_ROUTES.agencyAnalyticsAlternative }],
    },
    {
      heading: "Client reporting best practices (and the mistakes that cost renewals)",
      paragraphs: [
        "Most client reporting best practices come down to five habits: lead with a short summary, make sure your numbers match the client's, report problems openly together with the fix, deliver on the same date every period, and keep a record of everything you sent. Each habit is the answer to one of these common mistakes:",
      ],
      bullets: [
        "Reports nobody reads: twenty pages of charts with no summary. Lead with the summary and keep the rest short.",
        "Numbers that do not match: if your report says one thing and the client's own records say another, the report loses all credibility.",
        "Only good news: clients usually know when something went wrong. A report that hides it reads as either careless or dishonest.",
        "Irregular delivery: a report that arrives on different dates every month signals that the service is irregular too.",
        "No record: when a client asks at renewal what you delivered last year, you should be able to show every report in seconds.",
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses, and automated client reporting is one of its core modules. Each report belongs to one client and one reporting period. Templates define the structure, and generating a draft fills in metrics and a default narrative from the workspace — health signals, SLA outcomes, incidents and open risks. Your team reviews and edits, then publishes to the client portal, as a PDF or by email where configured. Recurring schedules create the next draft, but nothing is sent to a client without review. AI-assisted summaries are optional; reporting works without them.",
      "Auroranexis is not a marketing analytics dashboard. If your reports are mainly ad and SEO metrics, a marketing reporting tool will suit you better. A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients.",
    ],
    links: [
      { label: "Automated client reporting", href: SOLUTION_ROUTES.aiReporting },
      { label: "How reports work", href: FEATURE_ROUTES.reports },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What is client reporting?",
      answer:
        "Client reporting is the regular, structured update a service business sends each client about the work delivered, results against what was agreed, problems and what was done about them, and the plan for the next period. Monthly is the most common cadence.",
    },
    {
      question: "What is automated client reporting?",
      answer:
        "It means the data, structure and delivery of recurring client reports are prepared by software, so a person only reviews the draft, adds the summary and approves it, instead of building every report by hand.",
    },
    {
      question: "Should automated reports be sent to clients without review?",
      answer:
        "No. Automate the preparation, not the decision to send. A short human review catches wrong numbers and adds the explanation clients actually read.",
    },
    {
      question: "How often should I send client reports?",
      answer:
        "Monthly works for most recurring services. Larger accounts often add a quarterly business review that looks at trends and plans. Choose a cadence you can keep without exceptions.",
    },
    {
      question: "What should a client report include?",
      answer:
        "A plain-language summary, work delivered against what was agreed, service levels against targets, issues and what was done about them, open risks or decisions, and the plan for the next period.",
    },
    {
      question: "What is the difference between a client report and a QBR?",
      answer:
        "A client report is the regular, usually monthly, record of what happened in the period. A quarterly business review is a meeting or document every three months that looks at trends across several reports and agrees on priorities for the next quarter.",
    },
    {
      question: "What is client reporting software?",
      answer:
        "Software that collects the data for each client's report, fills a fixed structure and delivers it on a schedule. Marketing dashboard tools chart ad, SEO and social metrics; operational reporting tools build reports from delivery records such as work done, response times and incidents, with a review step before sending.",
    },
  ],
};

const clientProfitabilityAnalysis: GuideContent = {
  slug: "client-profitability-analysis",
  path: GUIDE_ROUTES.clientProfitabilityAnalysis,
  title: "Client profitability analysis: how to find out which clients make you money",
  seoTitle: "Client Profitability Analysis: Formula & Steps",
  description:
    "Client profitability analysis step by step: the formula, a worked example, hidden cost drivers, spreadsheet or software, and what to do with the results.",
  summary:
    "A simple formula and worked example to find out which clients really make you money — and what to do about the ones that do not.",
  published: "2026-10-23",
  updated: "2026-12-19",
  readingMinutes: 10,
  intro: [
    "Client profitability analysis compares what each client pays you with what it costs to serve that client, so you can see which clients earn money, which only look valuable, and where your team's effort really goes. It is also called customer profitability analysis.",
    "In most service businesses, the clients who pay the most are not automatically the ones who earn you the most. A large client who calls every day, changes scope every week and needs urgent fixes at night can be worth less than a smaller client who simply pays and lets you work.",
    "A client profitability analysis tells you which is which. You do not need an accounting system or a finance team for a first version — a spreadsheet and three months of data are enough. This guide walks through the calculation, a worked example, and what to do with the result.",
  ],
  sections: [
    {
      heading: "The basic formula",
      paragraphs: [
        "Client profit is the revenue you receive from a client minus the direct cost of serving that client. Client margin is that profit as a share of the revenue.",
      ],
      bullets: [
        "Client profit = revenue from the client − direct cost of serving the client",
        "Direct cost = hours spent × loaded hourly cost + tools, licences and third-party costs used only for that client",
        "Client margin = client profit ÷ revenue from the client × 100",
      ],
    },
    {
      heading: "Work out your loaded hourly cost",
      paragraphs: [
        "The loaded hourly cost is what one hour of your team's time really costs you — not the salary alone. Add salary, employer costs and a fair share of overhead such as rent, software and management time for one person, and divide by the hours that person can actually spend on client work in a year.",
      ],
      example: {
        title: "Example",
        lines: [
          "Total yearly cost of one team member, including overhead: €60,000",
          "Hours available for client work per year: 1,300",
          "Loaded hourly cost: €60,000 ÷ 1,300 ≈ €46 per hour",
        ],
      },
    },
    {
      heading: "A worked example",
      paragraphs: [
        "Two clients, one month, with the loaded hourly cost from above rounded to €45. The numbers are illustrative; use your own.",
      ],
      example: {
        title: "Two clients, one month",
        lines: [
          "Client A pays €4,000. 50 hours × €45 = €2,250, plus €150 in tools used only for this client.",
          "Client A: direct cost €2,400 · profit €1,600 · margin 40%",
          "Client B pays €2,500. 15 hours × €45 = €675, plus €100 in tools.",
          "Client B: direct cost €775 · profit €1,725 · margin 69%",
        ],
      },
      closing:
        "Client B pays less but earns more than Client A. Without the analysis, most teams would treat Client A as the more important account.",
    },
    {
      heading: "The hidden cost drivers",
      paragraphs: [
        "When a client turns out less profitable than expected, the cause is rarely the planned work. It is usually one of these:",
      ],
      bullets: [
        "Unplanned work: incidents, urgent requests and fixes that are not in the contract.",
        "Scope creep: small extras that were never priced but slowly became normal.",
        "Coordination: extra meetings, long email threads and many contact persons.",
        "Rework: tasks done twice because requirements changed or were unclear.",
        "Out-of-hours work, travel, and late payment that ties up your cash.",
      ],
    },
    {
      heading: "Step by step",
      steps: [
        { title: "Pick a period", text: "Use the last three months. One month is too noisy; a year hides recent changes." },
        { title: "List revenue per client", text: "Take what you actually invoiced in the period, not the contract value." },
        { title: "Collect hours per client", text: "Use time tracking if you have it. If not, ask the team for honest estimates and start tracking from now on." },
        { title: "Add direct costs", text: "Licences, subcontractors and anything else you pay only because of this client." },
        { title: "Calculate profit and margin", text: "Apply the formula above for every client and sort the list by margin." },
        { title: "Look at effort signals", text: "Next to each client, note the number of incidents and unplanned requests. They usually explain the outliers." },
      ],
    },
    {
      heading: "What to do with the results",
      paragraphs: ["Group your clients into four groups and treat each group differently:"],
      bullets: [
        "High revenue, high margin: your best clients. Protect them and look for ways to grow the relationship.",
        "High revenue, low margin: rescope or reprice. Show the client the effort data and agree on what is included.",
        "Low revenue, high margin: easy to serve. Often the best candidates for additional services.",
        "Low revenue, low margin: raise prices, reduce scope, or decide whether you want to keep the client.",
      ],
    },
    {
      heading: "Spreadsheet or client profitability software?",
      paragraphs: [
        "For a first analysis, a spreadsheet is enough. It becomes hard to keep up when you want to repeat the analysis every quarter, see effort signals next to the margin, and compare how a client changes over time.",
        "Accounting software usually knows revenue and costs but not the effort per client. Time-tracking tools know the hours but often not the incidents, unplanned requests or service history behind them. Whatever you use, check that it can do four things:",
      ],
      bullets: [
        "Show revenue, direct cost and margin per client in one view.",
        "Use effort data you already record, such as hours, incidents and unplanned requests, instead of a separate manual list.",
        "Compare the same client across several periods, not just one month.",
        "Export a summary for leadership reviews and renewal conversations.",
      ],
    },
    {
      heading: "How to talk to a client about price",
      paragraphs: [
        "A price conversation goes better with evidence than with opinions. Instead of saying that the client is \"a lot of work\", show what changed: how many unplanned requests there were, how many incidents, how much time they took compared with what the contract covers. Then offer options — a higher fee, a smaller scope, or extra services billed separately — so the client can choose.",
        "Repeat the analysis every quarter. Profitability changes when clients grow, change their team or start using your service differently, and you want to notice before renewal, not after.",
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis brings profitability context into the same workspace as your delivery records, so you can see which clients consume disproportionate effort relative to their contract value — next to their incidents, reporting and service history. Portfolio views help compare margin and effort across clients, and export-friendly summaries support leadership reviews.",
      "It does not replace your accounting system: invoices, bookkeeping and tax stay where they are. Auroranexis gives operations and account leads the context to act on the numbers.",
    ],
    links: [
      { label: "Client profitability reporting", href: FEATURE_ROUTES.profitability },
      { label: "Billable hours & retainer rate calculator", href: MARKETING_ROUTES.billableHoursCalculator },
      { label: "Customer health score template", href: TEMPLATE_ROUTES.customerHealthScore },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "How do you calculate client profitability?",
      answer:
        "Subtract the direct cost of serving a client — hours spent multiplied by your loaded hourly cost, plus client-specific tools and third-party costs — from the revenue you received from that client in the same period.",
    },
    {
      question: "What is a good client margin?",
      answer:
        "It depends on your industry, pricing model and overhead. Compare your clients with each other first; the spread between your best and worst clients is usually more useful than an outside benchmark.",
    },
    {
      question: "Do I need time tracking for a client profitability analysis?",
      answer:
        "It makes the result much more reliable, but you can start with honest estimates from the team for the last three months and introduce time tracking for the next quarter.",
    },
    {
      question: "Is client profitability analysis the same as customer profitability analysis?",
      answer:
        "Yes. Both compare the revenue from each client or customer with the cost of serving them. Service businesses tend to say client; product companies and finance textbooks tend to say customer.",
    },
    {
      question: "Do I need client profitability software?",
      answer:
        "Not for the first analysis: a spreadsheet and three months of data are enough. Software helps when you want to repeat it every quarter and see effort signals such as incidents and unplanned work next to each client's margin without rebuilding the sheet.",
    },
    {
      question: "How often should I analyse client profitability?",
      answer:
        "Quarterly is a good rhythm for most service businesses, and always before a contract renewal or price change.",
    },
  ],
};

const slaReporting: GuideContent = {
  slug: "sla-reporting",
  path: GUIDE_ROUTES.slaReporting,
  title: "SLA reporting: what to measure and how to show it to clients",
  seoTitle: "SLA Reporting: What to Measure and Show",
  description:
    "Which SLA metrics to track, how to calculate them, how to present misses honestly, and a simple monthly SLA reporting process for service providers.",
  summary:
    "The SLA metrics that matter, how to calculate them, and how to report misses in a way that builds trust instead of losing it.",
  published: "2026-10-23",
  updated: "2026-10-23",
  readingMinutes: 8,
  intro: [
    "A service level agreement only helps you if you can show that you meet it. Most service providers have SLA targets in their contracts, but the evidence lives somewhere else — in a ticket system, in emails, in someone's memory. When a client asks how you performed, the answer is assembled by hand.",
    "SLA reporting turns that evidence into a regular, honest summary. It proves reliability when things go well, and it shows you problems before the client raises them. This guide covers what to measure, how to calculate it, and how to present it.",
  ],
  sections: [
    {
      heading: "The SLA metrics that matter",
      paragraphs: ["Keep the list short. These cover almost every service contract:"],
      bullets: [
        "First response time: how long until a request or incident received its first meaningful response.",
        "Resolution time: how long until it was solved.",
        "SLA attainment: the share of requests that met their target — the single most useful number.",
        "Breaches: every request that missed its target, with the reason.",
        "Volume by priority: how many requests there were at each priority level, to explain the workload.",
        "Availability: only if your contract promises uptime for a system you operate.",
      ],
    },
    {
      heading: "How to calculate SLA attainment",
      paragraphs: [
        "SLA attainment is the number of requests that met their target divided by all requests in the period, multiplied by 100. Calculate it separately for response and for resolution, and per priority level.",
        "Do not report averages alone. An average resolution time can look fine while several urgent incidents took far too long. Attainment and a list of breaches show what an average hides.",
      ],
      example: {
        title: "Example",
        lines: [
          "40 high-priority incidents in the month, 37 resolved within the target",
          "Resolution attainment: 37 ÷ 40 × 100 = 92.5%",
          "3 breaches, each listed with cause and corrective action",
        ],
      },
    },
    {
      heading: "Define targets per priority — and when the clock runs",
      paragraphs: [
        "Targets only work if everyone measures them the same way. Write down, per client or contract tier:",
      ],
      bullets: [
        "Priority levels and what qualifies for each — for example, \"urgent\" means the client cannot work at all.",
        "Response and resolution targets per priority.",
        "Whether the clock runs 24/7 or only during business hours, and in which time zone.",
        "When the clock pauses — for example while you wait for information from the client.",
      ],
      example: {
        title: "Example targets — adapt them to your contracts and team size",
        lines: [
          "Urgent (client cannot work): first response 30 minutes, resolution 4 hours",
          "High (important function impaired): first response 1 hour, resolution 1 business day",
          "Normal (single user or workaround available): first response 4 business hours, resolution 3 business days",
          "Low (question or small change): first response 1 business day, resolution 10 business days",
        ],
      },
      links: [
        { label: "SLA policy template", href: TEMPLATE_ROUTES.slaPolicy },
        { label: "SLA & uptime calculator", href: MARKETING_ROUTES.slaCalculator },
      ],
    },
    {
      heading: "How to present SLA results to clients",
      bullets: [
        "Start with one line: the attainment for the period and whether it met the contract.",
        "Show the trend over the last three to six months, not just the current month.",
        "List every breach with the cause and what you changed so it does not happen again.",
        "Explain unusual volume — a spike in requests often explains a dip in attainment.",
        "Keep it to one page. Detail can go in an appendix for clients who want it.",
      ],
      closing:
        "Reporting misses honestly is what makes the rest of the report believable. Clients usually remember the outage anyway; a clear explanation and a fix turn it into evidence that you are in control.",
    },
    {
      heading: "A simple monthly SLA reporting process",
      steps: [
        { title: "Attach a policy to every client", text: "Each client gets the SLA policy that matches their contract." },
        { title: "Record everything with timestamps", text: "Requests and incidents need a created, first-response and resolved time, in one system." },
        { title: "Watch warnings weekly", text: "Review requests that are close to their target, not only the ones that already missed it." },
        { title: "Report monthly", text: "Include SLA results in the regular client report, with the breaches explained." },
        { title: "Review quarterly", text: "Check whether targets still fit the contract and the team's capacity." },
      ],
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Measuring differently from the contract, for example 24/7 when the contract says business hours.",
        "Reporting averages only, which hide the incidents clients care about most.",
        "Tracking SLAs in a spreadsheet that someone updates by hand at the end of the month.",
        "Reporting only when the client asks — by then the conversation is already about a problem.",
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "In Auroranexis you define SLA policies with response and resolution targets and assign them per client — by contract tier, service type or portfolio segment. Incidents and operational records are evaluated against those policies automatically, warnings and breaches show up on the records and on portfolio dashboards, and SLA outcomes can be included in client reports and the client portal. Policy and assignment changes are recorded in audit logs.",
      "SLA tracking is part of the Business and Enterprise plans, starting at €599 per month.",
    ],
    links: [
      { label: "SLA tracking", href: SOLUTION_ROUTES.slaManagement },
      { label: "Automated client reporting", href: SOLUTION_ROUTES.aiReporting },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What is SLA reporting?",
      answer:
        "SLA reporting is the regular summary of how a service provider performed against the service levels agreed with a client — usually response and resolution times, attainment against targets, and an explanation of every breach.",
    },
    {
      question: "What is the difference between an SLA, an SLO and a KPI?",
      answer:
        "An SLA is the agreement with the client, including targets and consequences. An SLO is an individual target inside it, such as resolving urgent incidents within four hours. A KPI is any metric you track internally, whether or not it is promised to a client.",
    },
    {
      question: "How often should SLA reports be sent?",
      answer:
        "Monthly, as part of the regular client report, with a quarterly look at trends. Urgent breaches should be communicated when they happen, not only in the next report.",
    },
    {
      question: "What should I do when an SLA is missed?",
      answer:
        "Tell the client early, explain the cause, describe what you changed to prevent it, and apply any agreed service credits without being asked. List the breach in the next report as well.",
    },
  ],
};

const customerHealthScore: GuideContent = {
  slug: "customer-health-score",
  path: GUIDE_ROUTES.customerHealthScore,
  title: "Customer health score: how to build one for a service business",
  seoTitle: "Customer Health Score for Service Businesses",
  description:
    "How to build a customer health score when you sell a service, not software: which signals to use, how to weight them, a worked example and what to do next.",
  summary:
    "Which signals show client health in a service business, how to turn them into one score, and what to do when a client turns amber or red.",
  published: "2026-10-28",
  updated: "2026-10-28",
  readingMinutes: 9,
  intro: [
    "Most advice on customer health scores is written for software companies. It tells you to score logins, feature adoption and product usage. If you run an agency, an IT service provider, an accounting firm or a facility services company, your clients do not log in to anything. They receive a service, and their health shows up in other places: in how reliably you deliver, how they respond to you, and how the commercial relationship develops.",
    "A customer health score for a service business turns those signals into one simple rating per client, so you can see early which accounts need attention. This guide shows which signals to use, how to combine them, a worked example you can copy into a spreadsheet, and how to act on the result.",
  ],
  sections: [
    {
      heading: "What a customer health score is — and what it is not",
      paragraphs: [
        "A customer health score is a regular, rule-based rating of how likely a client is to stay, grow or leave. It combines a few signals you already have into one number or colour, and it should always show which signals caused the rating.",
        "It is not a prediction you can trust blindly, and it is not a replacement for talking to your clients. It is a way to make sure no account drifts for months without anyone noticing. A good score starts conversations; it does not end them.",
      ],
    },
    {
      heading: "The signals that show client health in a service business",
      paragraphs: [
        "Choose signals from four groups. You do not need all of them — four to six signals in total are enough for a first version.",
      ],
      bullets: [
        "Delivery: SLA attainment, number and severity of incidents, missed deadlines, rework. This is what the client experiences directly.",
        "Relationship: how quickly the client answers, whether they attend review meetings, whether your main contact has changed, the tone of recent feedback.",
        "Commercial: late or disputed invoices, requests for discounts, a reduced scope, or the opposite — requests for additional work.",
        "Engagement: whether the client reads your reports, uses the client portal if you have one, and gives input on plans.",
      ],
      closing:
        "A change of the main contact person deserves special attention. The person who chose you may be gone, and the new contact may not know what you deliver. Treat it as an early warning even when everything else looks fine.",
    },
    {
      heading: "How to build the score in six steps",
      steps: [
        {
          title: "Look back at clients you lost",
          text: "Write down the clients who left or reduced their contract in the last one or two years, and what happened in the months before. Those patterns tell you which signals matter in your business.",
        },
        {
          title: "Pick four to six signals",
          text: "Choose signals you can measure every month without guessing. If a signal depends on someone's mood that day, define it more precisely or leave it out.",
        },
        {
          title: "Set simple thresholds",
          text: "For every signal, define what counts as healthy, watch and at risk. Three levels are enough; scoring them 100, 50 and 0 keeps the arithmetic easy.",
        },
        {
          title: "Weight the signals",
          text: "Give the signals that best explained past losses the highest weight. The weights must add up to 100%.",
        },
        {
          title: "Calculate and set bands",
          text: "Multiply each signal score by its weight and add the results. Then turn the number into a colour, for example green at 75 or above, amber from 50 to under 75, red below 50.",
        },
        {
          title: "Assign an owner and an action per band",
          text: "Every client needs one person responsible for its health, and every band needs an agreed next step. A score without an action is just another dashboard.",
        },
      ],
    },
    {
      heading: "Example thresholds",
      paragraphs: [
        "These thresholds are an example for a service provider with monthly reporting. Adapt them to your contracts and your clients.",
      ],
      example: {
        title: "Example — three levels per signal",
        lines: [
          "SLA attainment: 100 if at or above target · 50 if up to 5 percentage points below · 0 if more than 5 percentage points below",
          "Incidents: 100 if no major incident in 90 days · 50 if one · 0 if two or more",
          "Responsiveness: 100 if the client replies within the agreed time and attends reviews · 50 if one review was missed · 0 if two reviews were missed or questions stay unanswered",
          "Payment: 100 if invoices are paid on time · 50 if one invoice was late · 0 if invoices are disputed or repeatedly late",
          "Sentiment: 100 if feedback is positive or neutral · 50 if there was one complaint · 0 if there were escalations or the main contact changed",
        ],
      },
      links: [{ label: "Customer health score template", href: TEMPLATE_ROUTES.customerHealthScore }],
    },
    {
      heading: "A worked example",
      paragraphs: [
        "One client, one month, using the thresholds above and these example weights: SLA attainment 30%, incidents 20%, responsiveness 20%, payment 15%, sentiment 15%. The numbers are illustrative; use your own.",
      ],
      example: {
        title: "Example — one client, one month",
        lines: [
          "SLA attainment at target: 100 × 30% = 30",
          "One major incident in 90 days: 50 × 20% = 10",
          "Two review meetings missed: 0 × 20% = 0",
          "Invoices paid on time: 100 × 15% = 15",
          "One complaint: 50 × 15% = 7.5",
          "Health score: 30 + 10 + 0 + 15 + 7.5 = 62.5 → amber",
        ],
      },
      closing:
        "The total says amber, but the detail says more: delivery is fine, yet the client has stopped showing up. That is why every score must show its drivers. The right action here is not a technical fix but a conversation with the client about whether the service still meets their needs.",
    },
    {
      heading: "What to do with green, amber and red clients",
      bullets: [
        "Green: keep the regular rhythm. Use the good results in your reports and ask whether there is more you could help with.",
        "Amber: the owner looks at the drivers within a week, talks to the client and writes down what will change. Check again at the next review.",
        "Red: escalate to the account lead or management, agree on a recovery plan with dates, and tell the client openly what you are doing. Review weekly until the client is back to amber.",
        "Any band: when a client moves down a band, treat the change itself as a signal, even if the new band is still green.",
      ],
      closing:
        "Bring the health history to your quarterly review with the client. Showing that you noticed a problem early and acted on it builds more trust than a perfect score.",
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Too many signals: with fifteen inputs, nobody can explain why a client is amber. Start with four to six.",
        "Opinion only: a score based only on an account manager's gut feeling changes with the manager's mood. Use facts where you can and define the rest clearly.",
        "Revenue as health: a large client is not automatically a healthy one. Keep revenue and profitability separate from the health score and look at both.",
        "A black box: if the team cannot see why a client is red, they will not trust the score or act on it.",
        "Never checking it: test the score every six months against the clients who actually left or renewed, and adjust signals and weights.",
      ],
      links: [
        { label: "Client profitability analysis", href: GUIDE_ROUTES.clientProfitabilityAnalysis },
        { label: "SLA reporting", href: GUIDE_ROUTES.slaReporting },
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses. It derives client health indicators from the operational records in your workspace — incident volume, open risks, SLA performance and delivery activity — so health is based on evidence rather than check-in notes. Scoring is rule-based and shows the signals behind every rating; it is not a black-box AI score. You can configure thresholds and assign an owner per client, see health trends across the portfolio on dashboards, export summaries for quarterly reviews, and decide what each client sees in the client portal.",
      "Auroranexis is not a product analytics tool. If you sell software and want to score in-app usage, a customer success platform built for software companies will suit you better. A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients; the incident, risk and SLA modules that feed many health signals are part of the Business and Enterprise plans, starting at €599 per month.",
    ],
    links: [
      { label: "Customer health score software", href: SOLUTION_ROUTES.customerHealthScore },
      { label: "Client health monitoring", href: FEATURE_ROUTES.healthMonitoring },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What is a customer health score?",
      answer:
        "It is a regular, rule-based rating of each client that combines a few signals — such as delivery quality, responsiveness, payment behaviour and feedback — into one number or colour, so you can see early which clients need attention.",
    },
    {
      question: "How many metrics should a customer health score have?",
      answer:
        "Four to six is a good start. Fewer signals make the score easy to explain and to trust. Add more only when you can show that they would have warned you about a client you lost.",
    },
    {
      question: "How do you calculate a customer health score?",
      answer:
        "Give every signal a score — for example 100 for healthy, 50 for watch and 0 for at risk — multiply each score by the signal's weight, and add the results. Then translate the total into a band such as green, amber or red.",
    },
    {
      question: "Should clients see their own health score?",
      answer:
        "Usually not the score itself, because it includes internal judgements such as payment behaviour. Share the parts that describe your service — SLA results, incidents and open risks — in your regular reports instead.",
    },
    {
      question: "How often should the health score be updated?",
      answer:
        "Monthly is enough for most service businesses, ideally right before the monthly report. Review red clients weekly until they recover, and check the scoring rules themselves every six months.",
    },
  ],
};

const clientChurnWarningSigns: GuideContent = {
  slug: "client-churn-warning-signs",
  path: GUIDE_ROUTES.clientChurnWarningSigns,
  title: "13 warning signs a client is about to leave, and what to do about them",
  seoTitle: "13 Client Churn Warning Signs & What to Do",
  description:
    "13 warning signs a client is about to leave, grouped by communication, people, delivery and money, how to confirm them, and what to do in week one.",
  summary:
    "Thirteen warning signs that a recurring client may leave, how to tell a real signal from noise, and what to do in the first week after you spot one.",
  published: "2026-11-04",
  updated: "2026-12-19",
  readingMinutes: 10,
  intro: [
    "The most common warning signs that a client is about to leave are slower and shorter replies, cancelled or downgraded review meetings, a new main contact or decision-maker, questions about invoices or scope, later payments, and requests for data exports, access or the exit terms of the contract. One sign alone is a reason to pay attention; two or more from different areas within a few weeks is a reason to act.",
    "Clients of service businesses rarely leave without warning. A marketing agency, an MSP, a web agency or a recruitment firm usually loses a client after weeks or months of small changes: shorter replies, a cancelled review meeting, a new contact who asks basic questions, an invoice that is suddenly questioned. Each change looks harmless on its own. Together, they are a pattern.",
    "The problem is that these signals are spread across different people and tools. The account manager notices the tone, finance notices the late payment, and the delivery team notices the extra escalations — but nobody puts the pieces together until the notice of termination arrives. This guide lists the warning signs that matter most, shows how to check whether they are real, and gives you a practical plan for the first week after you spot one.",
  ],
  sections: [
    {
      heading: "Why service clients leave",
      paragraphs: [
        "Before looking at the signs, it helps to know the usual causes. In service businesses, clients rarely leave because of one bad month. They leave because they stop seeing the value, because the relationship has weakened, or because something changed on their side.",
      ],
      bullets: [
        "Value is no longer visible: the work is being done, but the client cannot see what it achieves, so the invoice starts to feel expensive.",
        "Delivery has slipped: missed deadlines, repeated incidents or rework have used up the client's patience.",
        "The relationship has changed: the person who chose you has left, or a new manager wants to bring in their own providers.",
        "The client's situation has changed: budget cuts, a merger, a new strategy or a decision to take the work in-house.",
        "A competitor made a better offer: often after the client started looking because of one of the reasons above.",
      ],
      closing:
        "Only the last two are mostly outside your control. The first three are where warning signs appear early and where your response makes the biggest difference.",
    },
    {
      heading: "13 warning signs a client is about to leave",
      paragraphs: [
        "Group the signs by where they appear: communication, people, delivery, money, information and engagement. One sign alone is a reason to pay attention, not to panic. Two or more from different groups within a few weeks is a reason to act.",
      ],
      steps: [
        { title: "Replies get shorter and slower", text: "Communication: answers that used to come the same day now take a week, or questions stay unanswered." },
        { title: "Review meetings are cancelled or downgraded", text: "Communication: reviews are moved again and again, or a more junior person attends instead of the decision-maker." },
        { title: "Feedback stops", text: "Communication: a client who used to comment on details now says nothing. Silence is not the same as satisfaction." },
        { title: "Your main contact leaves or changes role", text: "People: the person who chose you is replaced by someone who does not know your history." },
        { title: "A new decision-maker appears", text: "People: a new head of marketing, IT, operations or finance joins conversations and starts asking basic questions." },
        { title: "Escalations increase", text: "Delivery: the client copies their manager into routine emails or escalates issues that used to be handled quietly." },
        { title: "The same problem happens again", text: "Delivery: the same type of incident, missed deadline or mistake repeats within a short period." },
        { title: "Invoices and scope are questioned", text: "Money: the client asks about line items, wants a discount or proposes reducing the scope." },
        { title: "Payments arrive later than usual", text: "Money: invoices are paid later than this client's normal pattern, without an explanation." },
        { title: "Renewal talks are postponed", text: "Money: the renewal conversation keeps moving, or the client asks for a shorter contract term." },
        { title: "Requests for data, documents or access", text: "Information: the client asks for exports, copies of documents, passwords or admin access to accounts you manage." },
        { title: "Questions about notice period and exit terms", text: "Information: detailed questions about how and when the contract can be ended." },
        { title: "Reports and portal go unused", text: "Engagement: reports are no longer opened, portal logins stop, and nobody gives input on plans." },
      ],
      closing:
        "Requests for data, access or exit terms deserve the fastest response. They do not always mean the client is leaving — some clients simply tidy up their documentation — but they are among the clearest signs, because they are exactly what a client needs to prepare an exit.",
    },
    {
      heading: "How to identify churn risk: a real signal or noise?",
      paragraphs: [
        "Not every short email means trouble. People go on holiday, have busy quarters and change their habits. To avoid both overreacting and ignoring a real problem, check each sign against three questions.",
      ],
      steps: [
        {
          title: "Is it a change from this client's normal behaviour?",
          text: "Compare with the same client over the last six to twelve months, not with your other clients. A client who always pays on day 40 is not a risk when they pay on day 40.",
        },
        {
          title: "Does it repeat or combine with other signs?",
          text: "One cancelled meeting is noise. A cancelled meeting, a late payment and a question about the notice period in the same month are a pattern.",
        },
        {
          title: "Is there a simple explanation you can confirm?",
          text: "Ask. A short, friendly message such as \"We noticed the last two reviews were moved — is there a better time or format for you?\" often answers the question within a day.",
        },
      ],
    },
    {
      heading: "Write signals down in one place",
      paragraphs: [
        "Warning signs only form a pattern when someone can see them together. Keep a simple signal log per client — a shared spreadsheet is enough to start — and ask everyone who works with the client to add what they notice. Review the log for every client before the monthly report and before any renewal discussion.",
      ],
      example: {
        title: "Example — signal log for one client",
        lines: [
          "3 Sep · Account manager · Monthly review moved for the second time",
          "17 Sep · Finance · Invoice paid 21 days later than usual",
          "24 Sep · Delivery · Client copied their manager into a routine ticket",
          "2 Oct · Account manager · New operations manager joined the review meeting",
          "Pattern: four signs from four groups in one month → owner contacts the client this week",
        ],
      },
      closing:
        "The entries above are invented for illustration. The point is the structure: date, who noticed it, and what exactly happened, written as a fact rather than a feeling.",
    },
    {
      heading: "What to do in the first week",
      paragraphs: [
        "Once you see a pattern, speed matters more than a perfect plan. The goal of the first week is to understand what the client thinks, not to defend yourself or offer a discount.",
      ],
      steps: [
        {
          title: "Name one owner",
          text: "One person is responsible for the client until the situation is clear. Usually that is the account manager, with a senior person in the background.",
        },
        {
          title: "Prepare the facts",
          text: "Collect what you delivered in the last three to six months, the service levels you reached, the incidents and how you handled them, and anything still open. You need this to have an honest conversation.",
        },
        {
          title: "Ask for a conversation about the relationship, not the project",
          text: "Say openly that you want to make sure the service still fits the client's needs. Ask what has changed on their side, what they would like to be different, and how they judge the value of your work today.",
        },
        {
          title: "Listen and write down what you hear",
          text: "Do not argue during the conversation. Repeat the main points back to the client so they know you understood, and agree on when you will come back with a proposal.",
        },
        {
          title: "Come back with a written plan",
          text: "Within a few days, send a short plan: what you will change, who is responsible and by when. Keep promises small enough that you can deliver all of them.",
        },
      ],
      links: [{ label: "Quarterly business review template", href: TEMPLATE_ROUTES.quarterlyBusinessReview }],
    },
    {
      heading: "Mind the notice period",
      paragraphs: [
        "Most recurring service contracts have a notice period, and clients usually decide well before it. If you only start paying attention when the renewal date is close, the decision may already be made. Work backwards from the notice deadline of every contract.",
      ],
      example: {
        title: "Example — working back from a notice deadline",
        lines: [
          "Contract ends: 30 June",
          "Notice period: 3 months → notice must be given by 31 March",
          "Assume the client needs about 2 months to decide and find an alternative → the decision forms from about the end of January",
          "Your latest sensible point for a relationship review: early January, before that decision starts",
        ],
      },
      closing:
        "The dates are an example; check the terms in your own contracts. Put each client's notice deadline in your calendar with a reminder several months earlier, and hold a review before that reminder, not after the notice arrives.",
    },
    {
      heading: "When to let a client go",
      paragraphs: [
        "Not every client should be saved. If a client has been unprofitable for a long time, keeps asking for work outside the agreed scope, or treats your team badly, a respectful exit can be the better decision. Look at the client's profitability before you offer discounts or extra work to keep them.",
        "If a client does leave, make the exit professional: hand over data and access quickly and completely, confirm the last date of service in writing, and ask for a short exit conversation. Ask what made them decide and when they started thinking about it. The answer to the second question tells you which warning signs you missed.",
      ],
      links: [
        { label: "Client profitability analysis", href: GUIDE_ROUTES.clientProfitabilityAnalysis },
        { label: "Customer health score", href: GUIDE_ROUTES.customerHealthScore },
        { label: "Churn rate & client lifetime value calculator", href: MARKETING_ROUTES.churnCalculator },
        { label: "12 client retention strategies", href: GUIDE_ROUTES.clientRetentionStrategies },
      ],
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Waiting for proof: by the time a client says they are unhappy, they have often already decided. Act on patterns, not on certainty.",
        "Leading with a discount: a lower price does not fix missing value or a broken relationship, and it teaches the client that complaining pays.",
        "Keeping it in one head: if only the account manager knows the client is drifting, nobody else can help, and the knowledge leaves with that person.",
        "Hiding problems: a client who discovers an incident you did not mention loses trust much faster than one you told early.",
        "Forgetting quiet clients: the clients who never complain and never attend reviews are often the ones who leave without warning.",
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses. It brings many of the signals in this guide into one workspace: client health indicators built from operational records, incidents, open risks, SLA performance, report engagement and portal usage where configured, plus an activity history for every client. Health scoring is rule-based and shows the evidence behind each rating, so your team can see which clients show declining signals and why, and prepare account reviews with facts rather than notes.",
      "Auroranexis does not read your email or judge the tone of client messages, and it is not a CRM. Signals such as a changed contact or a question about the notice period still need to be noticed and recorded by your team. A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients; the incident, risk and SLA modules are part of the Business and Enterprise plans, starting at €599 per month. You can also start a 7-day free trial; the first customers get launch pricing.",
    ],
    links: [
      { label: "Customer success tools", href: FEATURE_ROUTES.customerSuccess },
      { label: "Customer health score software", href: SOLUTION_ROUTES.customerHealthScore },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What are the most common signs that a client is about to leave?",
      answer:
        "Slower and shorter communication, cancelled review meetings, a new main contact or decision-maker, questioned invoices or late payments, more escalations, and requests for data exports, access or the exit terms of the contract.",
    },
    {
      question: "Which client behaviours signal churn risk?",
      answer:
        "Changes from the client's own normal pattern: slower or shorter replies, skipped or downgraded reviews, more escalations, later payments, questions about invoices, scope or notice periods, and requests for data or admin access. Two or more of these within a few weeks are a stronger signal than any single one.",
    },
    {
      question: "How do you identify client churn risk early?",
      answer:
        "Keep a simple signal log per client in which everyone who works with the client records what they notice, check each entry against the client's own history, and review the log before every monthly report and every renewal. A customer health score can summarise the measurable part of it.",
    },
    {
      question: "How early can you spot client churn?",
      answer:
        "Often several months before the notice arrives, if someone collects the signals in one place. Work backwards from each contract's notice deadline and hold a relationship review well before the client has to decide.",
    },
    {
      question: "What should I say to a client who seems unhappy?",
      answer:
        "Ask for a conversation about whether the service still fits their needs. Ask what has changed on their side and what they would like to be different, listen without defending yourself, and come back with a short written plan.",
    },
    {
      question: "Should I offer a discount to keep a client?",
      answer:
        "Usually not as the first step. A discount does not solve missing value or a weakened relationship. Understand the reason first, fix what you can, and check the client's profitability before changing the price.",
    },
    {
      question: "What is the difference between warning signs and a customer health score?",
      answer:
        "Warning signs are individual events you notice, such as a cancelled meeting or a late payment. A health score combines a few measurable signals into one regular rating. The two work best together: the score shows the trend, the signal log explains it.",
    },
  ],
};

const quarterlyBusinessReview: GuideContent = {
  slug: "quarterly-business-review",
  path: GUIDE_ROUTES.quarterlyBusinessReview,
  title: "How to run a quarterly business review with clients",
  seoTitle: "How to Run a Quarterly Business Review",
  description:
    "How to run a quarterly business review (QBR) with clients of a service business: who to invite, what to prepare, how to show results and how to follow up.",
  summary:
    "A practical way to prepare, run and follow up a QBR with recurring clients, including how to present bad news and how to decide which clients need one.",
  published: "2026-11-11",
  updated: "2026-11-11",
  readingMinutes: 10,
  intro: [
    "A quarterly business review, or QBR, is a planned meeting with a client every three months to look back at the last quarter and agree what comes next. Many agencies, IT service providers, accounting firms and facility services companies hold them, but often in a way that does not help much: a long slide deck of completed tasks, a polite \"any questions?\", and no change afterwards.",
    "A good QBR is different. It starts with the client's goals, shows honestly how the last quarter contributed to them, deals openly with problems, and ends with a short list of decisions and actions. Done well, it is one of the best tools a service business has to show its value and to catch an unhappy client early. This guide explains how to prepare, run and follow up a QBR, and how to adapt it to small and large clients.",
  ],
  sections: [
    {
      heading: "What a QBR is for",
      paragraphs: [
        "A QBR has three jobs. It shows the client what your work achieved, in their terms. It checks whether the client's goals, people or budget have changed. And it agrees on the priorities for the next quarter, so both sides know what to expect.",
        "A QBR is not a status meeting, a sales pitch or a monthly report read aloud. Your monthly reports cover the details. The QBR steps back and asks whether the relationship is still heading in the right direction. If you use the meeting mainly to present new services, clients learn to skip it.",
      ],
    },
    {
      heading: "Decide which clients get a QBR",
      paragraphs: [
        "A full QBR takes preparation time, so not every client needs the same format. Decide once per client and write the decision down, so the rhythm does not depend on who has time this month.",
      ],
      bullets: [
        "Full QBR (45–60 minutes, with slides): your largest clients, clients with SLAs or complex delivery, and any client with a renewal in the next six months.",
        "Short review (20–30 minutes, a one-page summary): smaller recurring clients. Same structure, fewer slides.",
        "Written review only: very small clients who prefer email. Send the one-page summary and offer a conversation if they want one.",
        "Extra review, whatever the size: any client who shows warning signs, such as cancelled meetings, a new main contact or repeated incidents.",
      ],
      links: [{ label: "Client churn warning signs", href: GUIDE_ROUTES.clientChurnWarningSigns }],
    },
    {
      heading: "Who should attend",
      paragraphs: [
        "On your side, keep it small: the person responsible for the account, and the delivery or service lead if service performance is on the agenda. Bring a senior person when the client brings one, or when there is a serious problem to discuss.",
        "On the client's side, the most important attendee is the person who decides whether to renew, not only the person you work with day to day. If the decision-maker never attends, ask your main contact openly who should see the results and whether a shorter slot would make it easier for them. A QBR that only reaches the operational contact cannot do its main job.",
      ],
    },
    {
      heading: "How to prepare in two weeks",
      steps: [
        {
          title: "Two weeks before: collect the facts",
          text: "Pull the quarter's numbers from the systems you already use: work delivered against the plan, service levels, incidents, open risks, and the client's health trend if you track one. Read the last QBR summary and check which actions were completed.",
        },
        {
          title: "Ten days before: ask the client what they want to discuss",
          text: "Send a short message: \"We are preparing our quarterly review. Is there anything you would like us to cover, or anything that has changed on your side?\" The answer often tells you more than your own data.",
        },
        {
          title: "One week before: choose three main messages",
          text: "Agree internally on the three things the client should remember. For example: one result you are proud of, one problem and how you fixed it, and one recommendation for the next quarter.",
        },
        {
          title: "Three days before: build the slides",
          text: "Keep the main part short. Put detailed task lists and full metric tables in an appendix. Every main slide should answer the question \"so what does this mean for the client?\"",
        },
        {
          title: "Two days before: send the material",
          text: "Send the slides or the one-page summary in advance, so the meeting can be spent on discussion rather than reading.",
        },
      ],
      links: [{ label: "QBR template with a 60-minute agenda", href: TEMPLATE_ROUTES.quarterlyBusinessReview }],
    },
    {
      heading: "Show results against the client's goals",
      paragraphs: [
        "The most common QBR mistake is to report activity instead of outcomes. \"We closed 412 tickets\" describes your effort. \"Your team waited less for IT support than last quarter\" describes the client's benefit. Start from the goals the client named at the beginning of the year, and show for each one what changed and what you did.",
        "Compare with the previous quarter, so the client sees a trend rather than a single number. Where you cannot measure the effect yourself, say so, and ask the client how they see it.",
      ],
      example: {
        title: "Example — one goal, two quarters",
        lines: [
          "Client goal: faster IT support for staff",
          "Previous quarter: 352 of 400 tickets answered within target = 88.0%",
          "This quarter: 391 of 412 tickets answered within target = 94.9%",
          "Change: +6.9 percentage points, with 12 more tickets than last quarter",
          "What we changed: a second person on the morning shift and a new process for password resets",
        ],
      },
      closing:
        "The numbers are invented for illustration. The structure is what matters: the goal, the result over time, and the reason behind the change.",
      links: [{ label: "SLA reporting guide", href: GUIDE_ROUTES.slaReporting }],
    },
    {
      heading: "How to present bad news",
      paragraphs: [
        "Every client has quarters with problems: a missed deadline, a major incident, a service level below target. Do not hide them in the appendix. The client usually knows already, and a QBR that skips them loses credibility for everything else on the slides.",
      ],
      steps: [
        {
          title: "Name it first",
          text: "Raise the problem yourself, early in the meeting, in one plain sentence. Do not wait for the client to ask.",
        },
        {
          title: "Explain the cause briefly",
          text: "Say what happened and why, without blaming the client, a supplier or a colleague.",
        },
        {
          title: "Show what you changed",
          text: "Describe the fix and what prevents the same problem from happening again. If the fix is not finished, give a date.",
        },
        {
          title: "Agree on how you will report progress",
          text: "Tell the client where they will see whether the fix works, for example in the next two monthly reports.",
        },
      ],
    },
    {
      heading: "Run the meeting",
      paragraphs: [
        "Open by asking whether the client's goals or situation have changed since the last review. Then go through results, service performance, risks and next quarter's plan. Leave at least a quarter of the time for discussion and feedback; if the slides take the whole hour, the QBR has become a presentation.",
        "Ask open questions and write down the answers. Useful questions include:",
      ],
      bullets: [
        "What has changed in your business since our last review?",
        "Which part of our work is most valuable to you right now — and which least?",
        "Is there anything we do that creates extra work on your side?",
        "Who else in your organisation should see these results?",
        "What would make the next quarter a success from your point of view?",
      ],
      closing:
        "Close the meeting by reading back the actions you agreed, with an owner and a date for each. If you made a recommendation that needs a decision, agree when the client will decide.",
    },
    {
      heading: "Follow up within two working days",
      paragraphs: [
        "The follow-up is what turns a QBR from a meeting into a plan. Send a short written summary within two working days and store it with the client's records, so the next QBR can start from it.",
      ],
      example: {
        title: "Example — QBR follow-up summary",
        lines: [
          "Thank you for the review on [date]. Here is a short summary.",
          "What went well: [one or two results against your goals]",
          "What we are fixing: [problem, fix, date]",
          "Changes on your side we noted: [for example a new contact or a new priority]",
          "Agreed actions: [action — owner — date], [action — owner — date]",
          "Next review: [date]. We will start with the status of these actions.",
        ],
      },
      closing:
        "Open the next QBR with the status of these actions. Clients notice when promises from the last review are checked, and they notice even more when they are quietly forgotten.",
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Too many slides: if you cannot explain the quarter in five or six main slides, the client will not remember it either.",
        "Activity instead of outcomes: hours, tickets and tasks belong in the appendix. Lead with what changed for the client.",
        "Selling first: a QBR that opens with a new offer feels like a sales meeting. Make recommendations at the end, based on the client's goals.",
        "The wrong people: if the decision-maker never attends, the results never reach the person who decides about renewal.",
        "No follow-up: without a written summary and owners, the same issues come back three months later.",
        "Only good news: leaving out problems the client already knows about makes the whole review less credible.",
      ],
      links: [
        { label: "Client reporting: what it is and how to automate it", href: GUIDE_ROUTES.automatedClientReporting },
        { label: "Customer health score", href: GUIDE_ROUTES.customerHealthScore },
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses. It keeps much of what you need for a QBR in one workspace: published client reports with a history per client, SLA results, incidents and open risks, client health indicators with the signals behind each rating, and an activity timeline. Reports are built from templates, can be scheduled, reviewed before publishing, exported as PDF and shared in the client portal, where you control what each client sees.",
      "Auroranexis does not run the meeting for you, and it is not a presentation or slide tool: the conversation, the questions and the follow-up are still your team's work. A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients; SLA tracking and the risk and incident modules are part of the Business and Enterprise plans, starting at €599 per month. You can start a 7-day free trial; the first customers get launch pricing.",
    ],
    links: [
      { label: "Report templates and publishing", href: FEATURE_ROUTES.reports },
      { label: "Automated client reporting software", href: SOLUTION_ROUTES.aiReporting },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What is a quarterly business review?",
      answer:
        "A quarterly business review (QBR) is a planned meeting with a client every three months. It looks back at what the last quarter achieved against the client's goals, discusses problems and changes, and agrees on priorities and actions for the next quarter.",
    },
    {
      question: "How long should a QBR be?",
      answer:
        "Forty-five to sixty minutes is enough for most large clients, and twenty to thirty minutes for smaller ones. Keep at least a quarter of the time for discussion, and send the material two days in advance so the meeting is not spent reading slides.",
    },
    {
      question: "What should be included in a QBR?",
      answer:
        "The client's goals and whether they changed, results against those goals compared with the previous quarter, service performance and incidents, open risks and what you need from the client, a plan for the next quarter, and agreed actions with owners and dates.",
    },
    {
      question: "Who should attend a QBR?",
      answer:
        "On your side, the account owner and, if needed, the delivery lead. On the client's side, your day-to-day contact and, ideally, the person who decides about renewing the contract.",
    },
    {
      question: "What is the difference between a QBR and a monthly report?",
      answer:
        "A monthly report documents what happened in the month. A QBR steps back: it looks at trends over the quarter, checks whether the client's goals are still the same, and agrees on direction. The monthly reports are the input; the QBR is the conversation about them.",
    },
  ],
};

const monthlyClientReportTemplate: GuideContent = {
  slug: "monthly-client-report-template",
  path: GUIDE_ROUTES.monthlyClientReportTemplate,
  title: "What to include in a monthly client report (with an outline)",
  seoTitle: "Monthly Client Report Template: Free Word File",
  description:
    "Free monthly client report template in Word: the seven sections with example wording, a one-page version, a cover email and a pre-send checklist.",
  summary:
    "A seven-section outline for monthly client reports, with example wording, a one-page version for small clients, a cover email and a pre-send checklist.",
  published: "2026-11-18",
  updated: "2026-12-28",
  readingMinutes: 9,
  intro: [
    "Most monthly client report templates you find online are slide designs for marketing agencies: colourful charts of clicks, leads and ad spend. That is useful if you run campaigns. If you run an IT service, an accounting or payroll practice, a cleaning or facility contract, or a property portfolio, your clients want to know something else: was the work done, did the service meet what was agreed, did anything go wrong, and do they need to decide anything.",
    "This guide gives you a plain outline for that kind of report. It covers the seven sections that belong in it, what to write in each one with example wording, how long the report should be, a one-page version for small clients, a short cover email, and a checklist to run before you send. You can copy the outline into a document today and use it for next month's reports.",
  ],
  sections: [
    {
      heading: "What a monthly client report is for",
      paragraphs: [
        "A monthly report has two jobs. It gives the client an honest record of what happened in the month, and it shows the value of the service in a form they can pass on to their own manager. A third job is quieter but just as important: over a year, your reports become the evidence you rely on at renewal.",
        "That means the report is not a list of everything your team touched. It is a short answer to the questions a busy client actually has. If a section does not help answer one of those questions, leave it out or move it to an appendix.",
      ],
    },
    {
      heading: "Download the free template (Word)",
      paragraphs: [
        "The outline below is also available as a Word file you can edit in Microsoft Word, Google Docs or LibreOffice. It has the header table, the six report sections with tables for work delivered, service levels and open decisions, grey guidance text to delete before sending, plus the cover email and the checklist from this guide.",
        "The file is free to use and adapt for your own clients. No sign-up and no email address needed.",
      ],
      links: [
        { label: "Download the monthly client report template (.docx)", href: "/downloads/templates/monthly-client-report-template.docx" },
      ],
    },
    {
      heading: "The outline: seven sections",
      paragraphs: [
        "Use the same sections in the same order every month and for every client. Clients learn where to look, and changes from one month to the next become easy to spot. You can change what goes into a section; keep the structure stable.",
      ],
      steps: [
        { title: "1. Header", text: "Client name, reporting period, date of the report, and who prepared it. One line each." },
        { title: "2. Summary", text: "Three to five sentences in plain language: how the month went and the one thing the client should know." },
        { title: "3. Work delivered", text: "What you did, compared with what was agreed for the month or in the contract." },
        { title: "4. Service levels", text: "Results against the targets in your contract, if you have them, with the previous month for comparison." },
        { title: "5. Issues and incidents", text: "What went wrong, what you did about it, and what prevents it from happening again." },
        { title: "6. Open risks and decisions", text: "Anything that needs the client's attention, approval or input, with a date." },
        { title: "7. Next month", text: "Planned work and key dates, so next month's report has something to measure against." },
      ],
      closing:
        "Put detailed ticket lists, timesheets or full metric tables in an appendix at the end. Most readers will never open it, but the few who want the detail will know where it is.",
    },
    {
      heading: "How to write the summary",
      paragraphs: [
        "The summary is the only part many clients read, so write it last, after you have seen all the numbers. It should make sense to someone who reads nothing else. Start with an overall verdict, mention the most important result, name any problem in plain words, and end with what you need from the client, if anything.",
        "Avoid internal terms, ticket numbers and abbreviations the client does not use. Write the way you would explain the month to the client's manager in a short conversation.",
      ],
      example: {
        title: "Example summary — IT services client",
        lines: [
          "November was a stable month. All planned updates were installed on schedule, and support requests were answered faster than in October.",
          "One problem: the backup of the file server failed on two nights in the second week. We found the cause, fixed it on 14 November, and tested a full restore on 15 November.",
          "One decision for you: three laptops reach the end of their warranty in January. Please confirm by 10 December whether we should order replacements.",
        ],
      },
      closing: "This summary is invented for illustration. Notice that it states the problem openly and gives the client a specific question with a date.",
    },
    {
      heading: "What to write in each section",
      bullets: [
        "Work delivered: compare with the plan, not just a list of tasks. \"Agreed: 24 hours of project work. Delivered: 21 hours; 3 hours moved to December at your request.\" If you work on a fixed scope, list the recurring items and mark each as done, partly done or not done, with a reason.",
        "Service levels: show the target, the result and last month's result side by side. If you missed a target, say so in the same line and point to the issues section for the reason.",
        "Issues and incidents: for each one, give the date, what the client noticed, the cause in one sentence, the fix, and what you changed to prevent it. Do not leave out problems the client already knows about.",
        "Open risks and decisions: write each item as a question the client can answer, with an owner and a date. \"Please approve\" is clearer than \"for your information\".",
        "Next month: list the planned work and any dates that matter to the client, such as maintenance windows, filing deadlines, inspections or contract milestones.",
      ],
      example: {
        title: "Example — service levels section",
        lines: [
          "Urgent requests answered within 1 hour: 4 of 4 (100%). October: 3 of 3 (100%).",
          "All requests resolved within the agreed time: 183 of 197 = 92.9%. Target: 95%. October: 96.1%.",
          "Below target by 2.1 percentage points. Most of the late requests were caused by the backup problem described under Issues.",
        ],
      },
      closing: "The numbers are invented for illustration. Check your own arithmetic before every report: a wrong percentage is the fastest way to lose a client's trust in the whole document.",
      links: [{ label: "SLA reporting guide", href: GUIDE_ROUTES.slaReporting }],
    },
    {
      heading: "Adapting the outline to your type of service",
      paragraphs: [
        "The seven sections work across most recurring services. What changes is the content of sections 3 to 6. Some examples of what usually belongs there:",
      ],
      bullets: [
        "IT and managed services: requests and response times, patching and backup status, security incidents, devices or licences that need a decision.",
        "Accounting, bookkeeping and payroll: filings and payroll runs completed, upcoming deadlines, documents still missing from the client, and questions that block your work.",
        "Cleaning and facility services: visits or shifts completed against the schedule, inspection results, complaints and how they were handled, access or supply problems on site.",
        "Property management: maintenance requests and their status, rent and arrears figures, vacancies, upcoming inspections, and spending that needs the owner's approval.",
        "Agencies on a retainer: work delivered against the retainer, hours or credits used, results the client cares about, and approvals you are waiting for.",
      ],
    },
    {
      heading: "How long should the report be?",
      paragraphs: [
        "As short as it can be while still answering the client's questions. For most clients, two to four pages plus an optional appendix is enough. A larger client with service level agreements and several locations may need more, but the summary still belongs on the first page.",
        "For small clients, a one-page version works well. Use the same sections, but limit each one to one or two lines. If nothing happened in a section, say so in one line, for example \"No incidents this month.\" An empty section tells the client something useful too; a missing one makes them wonder.",
        "Whatever the length, send reports on the same working day every month, for example by the fifth working day. Regular delivery is part of the message: it shows that the service is under control.",
      ],
    },
    {
      heading: "A short cover email",
      paragraphs: [
        "Many clients see the email before they open the report, so put the summary in the email too. Keep it short and make the next step clear.",
      ],
      example: {
        title: "Example — cover email",
        lines: [
          "Subject: [Client name] — monthly report for [month]",
          "Hello [name], your report for [month] is attached [or: is available in your client portal].",
          "In short: [one or two sentences from the summary].",
          "One thing we need from you: [decision or input] by [date].",
          "If anything in the report is unclear, just reply to this email.",
        ],
      },
    },
    {
      heading: "Checklist before you send",
      bullets: [
        "The reporting period and the client name are correct everywhere, including the file name.",
        "Every number matches the source system, and every percentage has been recalculated.",
        "Last month's figures are shown where the client will want to compare.",
        "Every missed target and every incident the client knows about is mentioned and explained.",
        "Each open decision has an owner and a date.",
        "Nothing in the report belongs to another client. Check copied text and attachments twice.",
        "No internal notes, abbreviations or ticket comments that were not written for the client.",
        "A colleague or the account owner has read it before it goes out.",
        "A copy of exactly what was sent is stored with the client's records.",
      ],
      links: [
        { label: "Executive report template", href: TEMPLATE_ROUTES.executiveReport },
        { label: "What is client reporting?", href: GUIDE_ROUTES.automatedClientReporting },
        { label: "AgencyAnalytics alternatives for client reports", href: MARKETING_ROUTES.agencyAnalyticsAlternative },
      ],
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Activity instead of outcomes: \"We closed 197 requests\" says little. \"Requests were resolved faster than last month\" says what the client gets.",
        "A different structure every month: clients cannot compare months if the sections move around.",
        "Only good news: a report that skips a known problem makes the client doubt everything else in it.",
        "No questions for the client: if decisions are buried in the text, they do not get made, and the same item appears again next month.",
        "Too much detail up front: long tables before the summary push the important part where nobody reads it.",
      ],
      links: [{ label: "How to run a quarterly business review", href: GUIDE_ROUTES.quarterlyBusinessReview }],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses, and recurring client reports are one of its core modules. Report templates have configurable sections and branding, so you can set up an outline like the one above once and use it for every client. Depending on the template, reports can include incidents, risks, SLA outcomes and delivery metrics from your workspace. Your team generates a draft, reviews and edits it, then publishes it to the client portal, where you control what each client sees, or exports it as a PDF. Schedules create recurring reports, and a history of every published report is kept per client.",
      "Auroranexis prepares the structure and the figures; the summary and the judgement in it remain your team's work. It is not a slide design or marketing analytics tool. AI-assisted narrative is optional and available for executive reports, and a person still reviews before anything is published. A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients; SLA tracking and the risk and incident modules are part of the Business and Enterprise plans, starting at €599 per month. You can start a 7-day free trial; the first customers get launch pricing.",
    ],
    links: [
      { label: "Report templates and publishing", href: FEATURE_ROUTES.reports },
      { label: "Client portal", href: FEATURE_ROUTES.clientPortal },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "Is there a free monthly client report template?",
      answer:
        "Yes. This guide includes a free Word template (.docx) with the header, the report sections, tables for work delivered, service levels and open decisions, a cover email and a pre-send checklist. It opens in Word, Google Docs and LibreOffice, and you can use and adapt it without signing up.",
    },
    {
      question: "What should be included in a monthly client report?",
      answer:
        "A header with the client and period, a short plain-language summary, work delivered against what was agreed, service levels against targets, issues and incidents with what you did about them, open risks and decisions for the client, and the plan for next month.",
    },
    {
      question: "How long should a monthly client report be?",
      answer:
        "Two to four pages plus an optional appendix is enough for most clients, and one page often works for small ones. Keep the same sections every month and put the summary on the first page.",
    },
    {
      question: "When should I send monthly client reports?",
      answer:
        "On a fixed working day early in the following month, for example by the fifth working day. Pick a date you can keep for every client, every month.",
    },
    {
      question: "Should I include problems and missed targets in a client report?",
      answer:
        "Yes. State the problem plainly, explain the cause in one sentence, and say what you changed. Clients usually know about problems already, and a report that leaves them out loses credibility.",
    },
    {
      question: "What is the difference between a monthly report and a QBR?",
      answer:
        "A monthly report records what happened in the month. A quarterly business review is a conversation every three months that looks at trends across those reports, checks whether the client's goals have changed and agrees on priorities.",
    },
  ],
};

const clientDeadlineTrackingAccounting: GuideContent = {
  slug: "client-deadline-tracking-accounting",
  path: GUIDE_ROUTES.clientDeadlineTrackingAccounting,
  title: "Client deadline tracking for accounting and payroll firms",
  seoTitle: "Client Deadline Tracking for Accounting Firms",
  description:
    "How accounting, bookkeeping and payroll firms track deadlines across many clients: one register, internal target dates, client chasing and a weekly review.",
  summary:
    "A practical system for tracking filing, payroll and client deadlines across a large client book: one register, internal targets, owners, chasing and a weekly review.",
  published: "2026-12-09",
  updated: "2026-12-09",
  readingMinutes: 9,
  intro: [
    "An accounting or payroll firm rarely misses a deadline because nobody cared. It misses one because the deadline lived in one person's head, in a calendar nobody else could see, or in a spreadsheet that stopped being updated in a busy month. With ten clients, memory and a good calendar are enough. With a hundred clients, each with payroll runs, tax returns, sales tax or VAT returns, annual accounts and their own internal dates, they are not.",
    "The fix is not a particular piece of software. It is a simple system: one list of every obligation, a clear owner for each item, an internal target date well before the official one, a routine for chasing clients who have not sent what you need, and a short weekly review where someone looks at the whole picture. Software can make each part easier, but the system has to exist first.",
    "This guide explains how to set up that system, which dates to track, how to handle the clients who are always late, and how to show partners and clients where things stand. It does not list official due dates, because they depend on your country, the type of client and the year. Always take them from the official source for each obligation.",
  ],
  sections: [
    {
      heading: "Why deadlines slip in multi-client firms",
      paragraphs: [
        "Most missed deadlines start weeks before the due date. The work itself usually takes hours, not weeks. What takes weeks is waiting: for the client's bank statements, for a signed approval, for the hours of new employees, for an answer to a question asked by email and then forgotten.",
      ],
      bullets: [
        "Deadlines are spread across several places: practice software, tax software, payroll software, personal calendars and inboxes.",
        "Only the official due date is tracked, so the work starts too late when a client is slow.",
        "Nobody owns the item when the usual person is ill, on holiday or has left the firm.",
        "The status \"in progress\" hides the real problem, which is often \"waiting for the client for three weeks\".",
        "Partners only hear about a problem when it is already urgent.",
      ],
      closing:
        "Each of these causes has a simple countermeasure. The steps below address them one by one.",
    },
    {
      heading: "Step 1: build one deadline register",
      paragraphs: [
        "Start with a single list of every recurring obligation for every client. Whether it lives in practice management software, a workflow tool or a shared spreadsheet matters less than the rule that there is only one list, and everyone works from it.",
        "Think of the register in two parts. The first part describes the obligations: which client, which obligation, how often it recurs and who is responsible. The second part is the list of individual deadline items that each obligation creates, for example the payroll run for one client for one month.",
      ],
      bullets: [
        "Client and obligation, for example \"Client A – monthly payroll\" or \"Client B – annual accounts\".",
        "Official due date, with a note of where the date comes from.",
        "Internal target date (see step 2).",
        "Owner and backup owner, by name.",
        "Records needed from the client, and the date you asked for them.",
        "Status, using a short fixed list (see step 4).",
        "Date completed or filed, and where the confirmation is stored.",
      ],
      closing:
        "When you take on a new client, adding their obligations to the register should be part of onboarding, not something done later. When a client leaves, close their items on purpose, so nobody assumes someone else is still looking after them.",
    },
    {
      heading: "Step 2: work to internal target dates",
      paragraphs: [
        "The official due date is the last possible moment, not the plan. Give every item an internal target date that leaves room for review, client approval and the unexpected. Then work backwards from that target to the date by which you need the client's records.",
        "Official rules about when a deadline moves are not the same everywhere, which is another reason to keep a buffer. For example, the IRS explains in Publication 509 (Tax Calendars) that, generally, an act due on a Saturday, Sunday or legal holiday is on time if it is done on the next day that is not one of those days. UK guidance for employers says the Full Payment Submission to HMRC is sent on or before the employees' payday. Do not assume one rule applies to every obligation; check the official source for each one.",
      ],
      example: {
        title: "Example — working back from a due date (dates invented for illustration)",
        lines: [
          "Official due date: 31 January.",
          "Internal target: 10 days earlier = 21 January.",
          "Records needed from the client: 14 days before the target = 7 January.",
          "Request sent to the client: 15 December, with the 7 January date in the first line.",
          "First reminder: 8 January. Second reminder, and the item goes to the partner: 12 January.",
        ],
      },
      closing:
        "Choose buffers that fit the work. A simple bookkeeping submission may need a few days; annual accounts with several review steps need more. What matters is that the buffers are written down and used the same way for every client.",
      links: [
        { label: "IRS Publication 509, Tax Calendars", href: "https://www.irs.gov/publications/p509" },
        { label: "GOV.UK: Reporting to HMRC (FPS)", href: "https://www.gov.uk/running-payroll/reporting-to-hmrc" },
      ],
    },
    {
      heading: "Step 3: give every item an owner and a backup",
      paragraphs: [
        "An item without a named owner belongs to nobody. Assign each client's obligations to one person, and name a backup who knows where the files are and can take over at short notice. Holidays, illness and staff changes are the moments when deadlines are most often missed, so the backup is not optional.",
        "Ownership also means the owner can see their own list of upcoming items, sorted by internal target date, without asking anyone. If people need to search several systems to find out what is due next week, the register is not doing its job.",
      ],
    },
    {
      heading: "Step 4: use a small set of statuses",
      paragraphs: [
        "A long list of statuses looks precise but is used inconsistently. Five are enough for most firms, as long as everyone uses them the same way:",
      ],
      steps: [
        { title: "Not started", text: "Nothing has happened yet, and the request date has not been reached." },
        { title: "Waiting on client", text: "You have asked for records or an approval and do not have them. Always record since when." },
        { title: "In progress", text: "You have what you need and the work is being done." },
        { title: "In review", text: "The work is done and waits for a second check or for the client's sign-off." },
        { title: "Done", text: "Filed, submitted or delivered, with the date and the place where the confirmation is stored." },
      ],
      closing:
        "\"Waiting on client\" is the most useful status in the list. It separates delays you control from delays you do not, and it tells you exactly whom to chase.",
    },
    {
      heading: "Step 5: chase clients on a fixed schedule",
      paragraphs: [
        "Most late items are late because of missing records. Chasing works better when it follows a schedule that the client can see coming, instead of depending on how busy the owner is that week.",
      ],
      bullets: [
        "Send the first request early, and put the date you need the records by in the first line, not at the end.",
        "List exactly what is missing. \"Please send the December bank statement for the business account\" gets a faster answer than \"please send your records\".",
        "Send reminders on fixed days before the records date, using the same wording for every client.",
        "After the second reminder, raise it with the partner or relationship owner, who can contact the client directly.",
        "Tell the client in writing what happens if the records arrive late, for example that the work may be filed close to the due date or that an extension may be needed, where one is possible.",
      ],
      closing:
        "Keep a note of which clients are late again and again. A client who sends records late every month is a pricing and relationship conversation, not only a scheduling problem.",
      links: [{ label: "Client churn warning signs", href: GUIDE_ROUTES.clientChurnWarningSigns }],
    },
    {
      heading: "Step 6: review the whole register every week",
      paragraphs: [
        "A short weekly review stops problems from being discovered on the due date. Keep it to fifteen or twenty minutes and always look at the same things:",
      ],
      bullets: [
        "Items whose internal target date has passed and that are not done.",
        "Items waiting on the client for longer than your chasing schedule allows.",
        "The number of items due in each of the next four weeks, by owner, so you can see where one person is overloaded.",
        "New clients and new obligations that still need to be added to the register.",
      ],
      example: {
        title: "Example — weekly summary for a firm with 120 clients (figures invented)",
        lines: [
          "Items with an internal target date this month: 96.",
          "Done on or before the internal target: 81 of 96 = 84.4%.",
          "In progress: 9. Waiting on client: 6, of which 4 have had two reminders and are now with the partner.",
          "Check: 81 + 9 + 6 = 96.",
          "Next week: 31 items due; 14 of them belong to one person, so 5 move to the backup owner.",
        ],
      },
      closing:
        "Measure against the internal target, not only the official due date. A firm that meets every official deadline but misses most internal targets is working on the edge, and one illness or one slow client away from a late filing.",
    },
    {
      heading: "Keep clients and partners informed",
      paragraphs: [
        "Clients do not need to see your whole register, but they appreciate knowing what you need from them and when. A short regular update with three lines works well: what you have completed, what you are waiting for from them, and the next dates that matter.",
        "Partners need a different view: which clients are behind, which are repeatedly late with records, and where the team is short of capacity. If this view has to be put together by hand before every partner meeting, it will be out of date by the time it is discussed.",
      ],
      links: [
        { label: "Monthly client report outline", href: GUIDE_ROUTES.monthlyClientReportTemplate },
        { label: "The client reporting process, step by step", href: GUIDE_ROUTES.automatedClientReporting },
      ],
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Copying last year's dates without checking them against this year's official calendar.",
        "Tracking only government deadlines and forgetting the client's own dates, such as a bank's request for accounts or a board meeting.",
        "Letting people keep private lists next to the shared register.",
        "Marking an item done before the confirmation of filing or submission is saved.",
        "Not reviewing the register after a client changes their year-end, payroll frequency or registration.",
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses, including accounting, bookkeeping and payroll firms. It is not a deadline calendar or practice management tool, and it does not calculate or import official due dates; keep your deadline register in the system you use for that work. Auroranexis sits next to it as a client operations layer: a record of open issues and risks per client (for example, a client who keeps sending records late), response commitments per client tier, a portfolio dashboard that shows partners which clients need attention, scheduled client reports with PDF export, a client portal for sharing status and reports, and automation workflows with triggers and actions for operational follow-up.",
      "A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients. The Business plan, from €599 per month for up to 100 clients, adds SLA tracking per contract and risk and incident management; larger client books are covered by the Enterprise plan with custom limits. You can start a 7-day free trial of the Business plan without a credit card, and the first customers get launch pricing for 3 months.",
    ],
    links: [
      { label: "Auroranexis for accounting and bookkeeping firms", href: INDUSTRY_ROUTES.accounting },
      { label: "Automation workflows", href: FEATURE_ROUTES.automation },
      { label: "Client portal", href: FEATURE_ROUTES.clientPortal },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
      { label: "Launch pricing", href: "/pricing#launch-pricing" },
    ],
  },
  faq: [
    {
      question: "How do accounting firms keep track of client deadlines?",
      answer:
        "With one shared register of every recurring obligation per client, an internal target date before each official due date, a named owner and backup for every item, a fixed schedule for chasing missing records, and a short weekly review of overdue and upcoming items.",
    },
    {
      question: "Can I track client deadlines in a spreadsheet?",
      answer:
        "Yes, for a small client book, as long as it is the only list, it has an owner, and it is reviewed every week. As the number of clients grows, recurring items, reminders and per-person views become hard to keep up to date by hand, which is when firms usually move to dedicated software.",
    },
    {
      question: "How far before the due date should the internal target be?",
      answer:
        "Long enough for review, client approval and one unexpected delay. Simple recurring submissions may need a few days; annual work with several review steps usually needs more. Write the buffers down and use them the same way for every client.",
    },
    {
      question: "What should we do about clients who always send records late?",
      answer:
        "Send requests earlier, list exactly what is missing, follow a fixed reminder schedule, and involve the partner after the second reminder. If the pattern continues, discuss the scope, the timetable or the fee with the client.",
    },
    {
      question: "Where do I find the official due dates?",
      answer:
        "From the tax authority or regulator responsible for each obligation, for the current year. For example, the IRS publishes Publication 509, Tax Calendars, and GOV.UK explains when employers report payroll to HMRC. Check the source again when rules or a client's details change.",
    },
  ],
};

const mspClientReporting: GuideContent = {
  slug: "msp-client-reporting",
  path: GUIDE_ROUTES.mspClientReporting,
  title: "Client reporting for MSPs: what to show every month",
  seoTitle: "MSP Client Reporting: What to Show Monthly",
  description:
    "What an MSP should show clients every month: service desk, patching, backups, security, assets and decisions, with clear metric definitions and an example.",
  summary:
    "What managed service providers should report to clients every month, how to turn PSA and RMM exports into numbers clients trust, and a one-page example.",
  published: "2026-11-25",
  updated: "2026-11-25",
  readingMinutes: 9,
  intro: [
    "A managed IT service is easy to forget when it works. Updates install at night, backups run, threats are blocked, and the client sees nothing. Then one bad week happens, and the client remembers only that. A good monthly report fixes this imbalance: it makes the quiet work visible and gives the client a fair picture of the whole month.",
    "Most MSPs already have plenty of data. The service desk tool, the remote monitoring tool, the backup console and the security products can all export reports. The problem is that these exports are written for technicians. A business owner does not want forty pages of device lists. They want to know whether their IT is safe and working, what went wrong, and what they need to decide.",
    "This guide explains what to show every month, how to define each number so it stays comparable, how to write for two different readers, and what to leave out. It ends with a one-page example you can adapt.",
  ],
  sections: [
    {
      heading: "Two readers, two layers",
      paragraphs: [
        "Most MSP clients have two kinds of readers. The first is the owner, director or office manager who pays for the service. They read the first page and look for problems and decisions. The second is the internal IT contact or a technically minded manager, who may want device-level detail.",
        "Write for both by using two layers. Page one is a short summary in plain business language: how the month went, what went wrong, and what the client needs to decide. Everything after that is supporting detail that a technical reader can check. Keep raw tool exports in an appendix, or leave them out and offer them on request.",
        "If you only have time to do one layer well, do the first page. It is the part that shapes how the client feels about your service at renewal.",
      ],
    },
    {
      heading: "What to show every month",
      paragraphs: [
        "Use the same areas in the same order every month, so the client learns where to look and changes stand out. For most managed IT contracts, seven areas cover what matters:",
      ],
      steps: [
        { title: "1. Service desk", text: "Requests received and resolved, response and resolution times against the agreed targets, and the main themes behind the requests." },
        { title: "2. Service levels", text: "Results against each target in the contract, with last month's result next to it. If there is no formal SLA, show response and resolution times against what you promised." },
        { title: "3. Patching and updates", text: "How many managed devices are fully up to date, how many are waiting for a restart, and how many could not be updated and why." },
        { title: "4. Backups and recovery", text: "Successful and failed backup jobs, how failures were fixed, and the date and result of the last restore test." },
        { title: "5. Security", text: "Security events that needed action, confirmed incidents, and the status of protection such as endpoint security and multi-factor sign-in, if you manage them." },
        { title: "6. Devices, licences and lifecycle", text: "Devices added or removed, warranties and contracts that end soon, and licence counts that no longer match the number of users." },
        { title: "7. Decisions and recommendations", text: "Anything that needs the client's approval or budget, each with a short reason, an estimated cost if you know it, and a date." },
      ],
      closing:
        "Projects, if the client has any running, can be one extra line: what was planned for the month, what was delivered, and the next milestone.",
    },
    {
      heading: "Define each number once and keep it stable",
      paragraphs: [
        "Clients lose trust in a report when numbers change meaning from one month to the next. Before the first report, write down a short definition for every figure you show, and use the same definition every month.",
      ],
      bullets: [
        "Patch status: say which devices count. For example, \"all managed workstations and servers that were online at least once in the last 14 days\". Show offline devices as a separate line rather than quietly dropping them.",
        "Backup success: count scheduled jobs, not devices. A server that failed on three nights is three failed jobs, not one problem device.",
        "Response time: say whether it is measured in business hours or around the clock, and whether the clock pauses while you wait for the client.",
        "Device counts: your monitoring tool, backup console and licence portal will rarely show the same total. Pick one as the reference list, and explain any difference in one line.",
        "Exclusions: if you leave something out, such as test machines or devices the client manages itself, say so in a footnote.",
      ],
      closing:
        "When you change a definition, say so in the report and show last month's figure under the new definition too. Otherwise the client will read the change as an improvement or a decline.",
      links: [{ label: "SLA reporting guide", href: GUIDE_ROUTES.slaReporting }],
    },
    {
      heading: "Example: a one-page monthly summary",
      paragraphs: [
        "The example below is invented for illustration. The client has around 140 managed devices and an agreed response time target. Note that the summary states the problem openly and ends with decisions that have dates.",
      ],
      example: {
        title: "Example — November summary for a client with 142 managed devices",
        lines: [
          "Overall: a stable month with one backup problem, now fixed and tested.",
          "Service desk: 86 requests received. 79 of 86 answered within the agreed response time = 91.9% (target 90%; October 74 of 78 = 94.9%).",
          "Updates: 131 of 142 managed devices fully up to date = 92.3%. 7 are waiting for a restart; 4 have been offline for more than 14 days (list attached).",
          "Backups: 12 protected servers and cloud services, one job each per night for 30 nights = 360 jobs. 354 successful = 98.3%. The 6 failed jobs were all on the accounting server from 9 to 14 November; the cause was a full storage disk, fixed on 15 November. A full restore test on 20 November succeeded.",
          "Security: 2 suspicious emails reported by staff, both checked and removed. No confirmed security incident.",
          "Decisions for you: 9 laptops reach the end of their warranty by 31 March — please confirm by 12 December whether we should quote replacements. We also found 3 unused software licences; shall we cancel them at renewal?",
        ],
      },
      closing:
        "Check the arithmetic before every report: 79 ÷ 86 = 91.9%, 131 ÷ 142 = 92.3% and 354 ÷ 360 = 98.3%. A wrong percentage on page one makes the client doubt every other number.",
    },
    {
      heading: "Turn activity into outcomes",
      paragraphs: [
        "Tool exports describe activity: patches deployed, alerts processed, scripts run. Clients care about outcomes: are we protected, can we recover, is our team able to work. For each area, add one sentence that translates the activity into what it means for the client.",
      ],
      bullets: [
        "Instead of \"1,240 patches deployed\", write \"92% of devices are fully up to date; the rest are listed with a reason.\"",
        "Instead of \"360 backup jobs monitored\", write \"All business data could be restored; we proved it with a test on 20 November.\"",
        "Instead of \"312 alerts processed\", write \"Two issues needed action; neither affected your staff.\"",
        "Instead of a list of request categories, write \"Most requests this month were about the new printer; we have fixed the driver so this should drop in December.\"",
      ],
    },
    {
      heading: "What to leave out",
      bullets: [
        "Raw alert counts. A large number looks either alarming or meaningless, and it says nothing about risk.",
        "Ticket numbers, internal codes and technician notes that were not written for the client.",
        "Charts without a takeaway. If you cannot say in one sentence what a chart shows, remove it.",
        "Device lists on page one. Put them in an appendix or attach them separately.",
        "Detailed security information that would help an attacker, such as unpatched vulnerabilities by device name, in a document that may be forwarded. Share that detail with the IT contact through a safer channel.",
        "Anything from another client. When you copy last month's report or a colleague's template, check names, figures and attachments twice.",
      ],
    },
    {
      heading: "Reporting problems and incidents",
      paragraphs: [
        "The monthly report is not the place to tell a client about a serious incident for the first time. Serious problems should be communicated when they happen. The report then records them: the date, what the client noticed, the cause in one sentence, what you did, and what you changed to prevent it from happening again.",
        "Do not leave out problems the client already knows about, and do not hide a missed target in a footnote. Put the missed target in the same line as the result and point to the explanation. Clients tend to forgive a problem that is explained; they rarely forgive one they discover themselves.",
        "If your contract or a regulation requires specific incident reporting, follow those terms separately. The monthly report is a summary, not a replacement for any formal notice.",
      ],
      links: [{ label: "Incident response template", href: TEMPLATE_ROUTES.incidentResponse }],
    },
    {
      heading: "A monthly reporting routine that holds",
      paragraphs: [
        "Reports that depend on one person finding a free afternoon arrive late. A fixed routine keeps them on time as the number of clients grows.",
      ],
      steps: [
        { title: "Day 1: export", text: "Pull the same exports from the service desk, monitoring, backup and security tools for every client, for the same calendar month." },
        { title: "Days 2–3: check and fill in", text: "Reconcile device counts, recalculate percentages, and fill in the seven areas. Mark anything unusual for the account owner." },
        { title: "Day 4: write the summary", text: "The account owner writes the first page and the decisions, because they know the client's priorities." },
        { title: "Day 5: review and send", text: "A second person checks the report, then it is sent or published with a short cover email. Store a copy of exactly what was sent." },
      ],
      closing:
        "Use working days and pick a delivery date you can keep for every client. Regular delivery is part of the message: it shows that the service is under control.",
      links: [
        { label: "Monthly client report outline", href: GUIDE_ROUTES.monthlyClientReportTemplate },
        { label: "Client reporting guide", href: GUIDE_ROUTES.automatedClientReporting },
      ],
    },
    {
      heading: "Monthly reports and quarterly reviews",
      paragraphs: [
        "The monthly report records what happened. A quarterly business review uses three monthly reports to look at trends, talk about the client's plans for the next months, and agree on priorities such as replacements, security improvements or budget. If your monthly reports use stable definitions, preparing the quarterly review becomes mostly a matter of comparing three pages.",
      ],
      links: [
        { label: "How to run a quarterly business review", href: GUIDE_ROUTES.quarterlyBusinessReview },
        { label: "Customer health score guide", href: GUIDE_ROUTES.customerHealthScore },
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses, including MSPs and IT service providers. It is not a remote monitoring, backup or service desk tool, and it does not have native connectors to them; your technical data stays in those systems. Auroranexis sits on top of the client relationship: report templates with configurable sections and branding, scheduled reports, a draft-review-publish workflow, PDF export, and a client portal where you control what each client sees. Depending on the template, reports can include incidents, risks, SLA outcomes and delivery metrics you track in the workspace, and a history of every published report is kept per client.",
      "A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients. SLA tracking per contract and the risk and incident modules are part of the Business and Enterprise plans, starting at €599 per month. You can start a 7-day free trial of the Business plan without a credit card; the first customers get launch pricing for 3 months.",
    ],
    links: [
      { label: "Report templates and publishing", href: FEATURE_ROUTES.reports },
      { label: "SLA tracking for MSPs", href: SOLUTION_ROUTES.slaManagement },
      { label: "Auroranexis for MSPs", href: USE_CASE_ROUTES.msps },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
      { label: "Launch pricing", href: "/pricing#launch-pricing" },
    ],
  },
  faq: [
    {
      question: "What should an MSP include in a monthly client report?",
      answer:
        "A short summary, service desk results, service levels against targets, patch status, backup results and the last restore test, security events that needed action, devices and licences that need attention, and the decisions the client has to make, each with a date.",
    },
    {
      question: "How long should an MSP monthly report be?",
      answer:
        "One page of summary is enough for most small and mid-sized clients, followed by a few pages of supporting detail for the IT contact. Put device lists and raw tool exports in an appendix or share them on request.",
    },
    {
      question: "Should I send the reports from my RMM or PSA tool directly to clients?",
      answer:
        "They are a useful source, but they are written for technicians. Most clients understand a report better when you add a plain-language summary, explain what the numbers mean for them, and list the decisions they need to make.",
    },
    {
      question: "How do I report patch compliance fairly?",
      answer:
        "Define which devices count, for example managed devices that were online in the last 14 days, and show devices that are offline or waiting for a restart as separate lines. Keep the same definition every month.",
    },
    {
      question: "Should security incidents go in the monthly report?",
      answer:
        "Yes, as a record: date, impact, cause, fix and prevention. A serious incident should be communicated when it happens, not first in the monthly report, and any formal reporting duties in the contract or in law apply separately.",
    },
  ],
};

const facilityServicesSlaReporting: GuideContent = {
  slug: "facility-services-sla-reporting",
  path: GUIDE_ROUTES.facilityServicesSlaReporting,
  title: "Facility management SLA reporting: how to prove your performance",
  seoTitle: "Facility Management SLA Reporting Guide",
  description:
    "How cleaning and facility contractors prove SLA performance: what to measure, which records to keep, how to calculate results per site, and an example.",
  summary:
    "What cleaning and facility contractors should measure, which evidence holds up at a contract review, and a one-page monthly report with worked numbers.",
  published: "2026-12-16",
  updated: "2026-12-16",
  readingMinutes: 11,
  intro: [
    "Cleaning and facility work is mostly invisible when it goes well. The floors are clean in the morning, the bins are empty, the lights work, and nobody thinks about it. What the client does remember is the one washroom that was missed before an important visit. At the contract review, that memory competes with months of good work that nobody wrote down.",
    "Service level reporting closes this gap. It shows, with records instead of opinions, what was agreed, what was delivered, what was missed and what you did about it. This guide is written for the contractor, not the client: cleaning companies, facility management providers, maintenance firms and security companies that serve several sites and want to prove their performance every month.",
    "It covers which measures suit site-based services, what evidence to keep, how to calculate the results fairly, how to handle disputed items, and what a one-page monthly report can look like.",
  ],
  sections: [
    {
      heading: "Why site-based services are harder to prove",
      paragraphs: [
        "An IT provider has a ticket system that records most of the work by itself. A cleaning or facility contractor works in someone else's building, often at night, with teams spread over many sites. The proof has to be created on purpose.",
      ],
      bullets: [
        "Much of the work is routine. Nobody raises a request for it, so nothing is recorded unless you plan for it.",
        "Complaints arrive by phone, by email, through the reception desk or in a conversation with a supervisor, and many are never logged.",
        "Quality is partly a matter of opinion. \"Not clean\" can mean different things to two people looking at the same floor.",
        "Results differ by site, but the client's head office sees one contract and one invoice.",
        "Some problems are caused by the building or the client, such as locked rooms, events or broken equipment.",
      ],
      closing:
        "A useful report deals with all five points: it records routine work, captures every complaint in one place, defines quality, shows each site, and separates what you control from what you do not.",
    },
    {
      heading: "Start with the contract, not with the data",
      paragraphs: [
        "Before you choose any measure, read the service specification and list every promise that can be checked. Many contracts mix clear targets, such as \"respond to spills within 30 minutes\", with vague ones, such as \"maintain a high standard of cleanliness\". Clear targets can go straight into your report. Vague ones need a written definition that both sides accept.",
        "For each promise, write down four things and ask the client to confirm them in writing:",
      ],
      bullets: [
        "What is measured, in one sentence that a new supervisor would understand.",
        "The target, and the period it applies to.",
        "Where the evidence comes from, for example an attendance record, an inspection form or a request log.",
        "What does not count, for example visits cancelled by the client or rooms that were locked.",
      ],
      closing:
        "Do this at the start of a contract if you can. If the contract is already running, the next review meeting is a good moment. Agreeing on definitions is much easier before there is a disagreement about a result.",
      links: [{ label: "SLA policy template", href: TEMPLATE_ROUTES.slaPolicy }],
    },
    {
      heading: "Five measures that suit cleaning and facility contracts",
      paragraphs: [
        "You do not need twenty indicators. These five cover most contracts. Use only the ones that match a promise you have made.",
      ],
      steps: [
        { title: "1. Visits delivered", text: "Scheduled visits that took place in the agreed time window, divided by all scheduled visits. Count a visit that was made up later as missed, and add a note that it was made up." },
        { title: "2. Inspection result", text: "Checks passed, divided by all checks made, using the same checklist every time. Each check is a simple pass or fail against a written standard." },
        { title: "3. Response time", text: "Requests and complaints that were answered or attended within the agreed time, divided by all requests with a response target." },
        { title: "4. Resolution time", text: "Requests and complaints that were solved within the agreed time. Report it separately from response, because a fast reply does not mean the problem is fixed." },
        { title: "5. Periodic work", text: "Planned tasks that do not happen at every visit, such as window cleaning, floor treatment or planned maintenance: completed on time, divided by all tasks due." },
      ],
      closing:
        "The general guide to SLA reporting explains response, resolution and attainment in more detail. The measures above add the parts that matter for work on site.",
      links: [{ label: "SLA reporting guide", href: GUIDE_ROUTES.slaReporting }],
    },
    {
      heading: "Collect evidence that holds up",
      paragraphs: [
        "A percentage is only as good as the record behind it. When a client questions a number, you should be able to show the entry it came from within a few minutes. Evidence is strongest when it is created at the time of the work, not rebuilt at the end of the month.",
      ],
      bullets: [
        "Visits: a start and end record per site, from your time recording system or a signed log sheet.",
        "Inspections: date, site, area, inspector, result per check, and a photo of each failed check.",
        "Requests and complaints: who reported it, when, through which channel, when someone responded, when it was solved, and what was done.",
        "Periodic work: the planned date, the completion date and the name of the person who confirmed it.",
        "Exceptions: anything that prevented the work, recorded on the same day, with the name of the person you told.",
      ],
      closing:
        "Keep people's privacy in mind. Photos should show the area, not staff or visitors, and records about individual workers do not belong in a client report. Before you introduce location tracking or similar tools for employees, check the data protection and employment rules that apply to you.",
    },
    {
      heading: "Make inspections comparable",
      paragraphs: [
        "Inspections are the part clients question most, because they seem subjective. Three habits make them credible.",
        "First, describe what a pass looks like. \"Washroom clean\" is an opinion. \"Soap and paper filled, no visible marks on mirrors, floor dry and free of litter\" can be checked by anyone. Second, choose the areas before the visit, so that nobody can say you only inspected the good ones. Rotate through all areas over the quarter. Third, invite the client to join an inspection from time to time, for example once a quarter, and compare the two results. If they differ, fix the definition, not just the score.",
        "Always show the number of checks next to the percentage. A result of 100% from ten checks says much less than 94% from two hundred.",
      ],
    },
    {
      heading: "Agree when the clock runs",
      paragraphs: [
        "Response times cause arguments when the contract does not say which hours count. Write down the service hours, the time zone, and whether urgent requests are handled outside those hours.",
      ],
      example: {
        title: "Example — the same request, two ways to count",
        lines: [
          "Response target: 2 hours. Service hours: Monday to Friday, 8:00 to 17:00.",
          "A request arrives on Friday at 16:40.",
          "Counted in service hours: 20 minutes on Friday, the remaining 1 hour 40 minutes on Monday. Due Monday at 9:40.",
          "Counted around the clock: due on Friday at 18:40.",
        ],
      },
      closing:
        "Neither way is wrong, but only one of them is in your contract. Use that one in every report, and name it in a footnote.",
      links: [{ label: "SLA & uptime calculator", href: MARKETING_ROUTES.slaCalculator }],
    },
    {
      heading: "Report per site, then for the whole contract",
      paragraphs: [
        "An overall figure is useful for the client's head office, but it can hide a site that is failing. Always show the total and the sites behind it. The example below is invented and shows why.",
      ],
      example: {
        title: "Example — one month, one client, four sites (figures invented)",
        lines: [
          "Visits delivered: Site A 22 of 22, Site B 22 of 22, Site C 20 of 22, Site D 22 of 22. Total 86 of 88 = 97.7%.",
          "Inspection checks passed: Site A 48 of 50, Site B 49 of 50, Site C 42 of 50, Site D 49 of 50. Total 188 of 200 = 94.0%.",
          "Site C alone: visits 20 of 22 = 90.9%, inspection checks 42 of 50 = 84.0%.",
        ],
      },
      closing:
        "The totals look healthy, while Site C clearly needs attention. If you point this out first, together with a plan, you look in control. If the site manager at Site C tells head office first, the healthy total looks like an attempt to hide something. To get the total, add up the visits and checks from all sites, as in the example. Do not average the percentages of the sites, because a small site would then count as much as a large one.",
    },
    {
      heading: "Be careful with a single overall score",
      paragraphs: [
        "Some contracts combine several measures into one weighted score, sometimes linked to a payment deduction or a bonus. If yours does, report the score exactly as the contract defines it, and show the parts as well. With invented weights of 40% for visits, 40% for inspections and 20% for response, results of 97.7%, 94.0% and 91.7% give a score of 95.0%. That single number does not tell the client that the response target of 95% was missed.",
        "If your contract does not require a combined score, you are usually better off without one.",
      ],
    },
    {
      heading: "Example: a one-page monthly report",
      paragraphs: [
        "This example continues the invented month above. It opens with the overall result, states the missed target openly, and ends with decisions the client has to make.",
      ],
      example: {
        title: "Example — monthly service report for a client with four sites (figures invented)",
        lines: [
          "Overall: three of four targets met. Response time was below target, and Site C needs attention.",
          "Visits delivered: 86 of 88 = 97.7% (target 97%). Both missed visits were at Site C, on two days when a team member was ill. Both were made up the next day.",
          "Inspections: 188 of 200 checks passed = 94.0% (target 90%). 8 of the 12 failed checks were at Site C, mostly in the washrooms.",
          "Response within 2 service hours: 11 of 12 requests = 91.7% (target 95%, missed). One request was sent to a supervisor who was on holiday. Requests now go to a shared address with a named deputy.",
          "Periodic work: 10 of 10 planned tasks completed on time = 100% (target 100%).",
          "Plan for Site C: a second trained person as cover, and an extra inspection in each of the next four weeks.",
          "Decisions for you: please confirm the closing days over the holidays, and whether the new meeting rooms at Site B should be added to the cleaning plan.",
        ],
      },
      closing:
        "Keep inspection forms, photos and the request list as an appendix or share them separately. The first page is for the person who decides about the contract.",
      links: [
        { label: "Monthly client report outline", href: GUIDE_ROUTES.monthlyClientReportTemplate },
        { label: "Client reporting guide", href: GUIDE_ROUTES.automatedClientReporting },
      ],
    },
    {
      heading: "Handle exceptions and disputes openly",
      paragraphs: [
        "Not every miss is your fault, but a report full of excuses convinces nobody. A simple rule works well: show the result with everything included, then show which items you believe should not count, and why. Let the client agree or disagree before you remove anything from the calculation.",
      ],
      bullets: [
        "Record the reason on the day it happens, not when the report is due.",
        "Only exclude what the agreed definition allows, such as a visit the client cancelled.",
        "Mark disputed items as \"under discussion\" and settle them before the next report.",
        "Use the same rule when an exception would work in the client's favour.",
      ],
      closing:
        "If the contract includes service credits or deductions, calculate them as agreed and show them yourself. If the client has to find them, the rest of your report loses credibility.",
    },
    {
      heading: "A monthly routine that works across many sites",
      steps: [
        { title: "Every day: log it once", text: "Every request, complaint and exception goes into one log, whichever channel it came through. Supervisors need a way to do this in under a minute." },
        { title: "Every week: look at the weak spots", text: "Review missed visits, failed checks and open requests per site. Act on them now, instead of explaining them at the end of the month." },
        { title: "First working days of the month: check the numbers", text: "Close the previous month, recalculate every percentage, and compare the totals with the sum of the sites." },
        { title: "Before sending: write the summary", text: "The contract manager writes the first lines, the explanation for every missed target and the decisions needed." },
        { title: "Every quarter: review the pattern", text: "Compare three months per site with the client, and check whether targets, areas and service hours still fit the contract." },
      ],
      links: [{ label: "How to run a quarterly business review", href: GUIDE_ROUTES.quarterlyBusinessReview }],
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Reporting only complaints. A month without complaints then looks like a month without work.",
        "Changing the checklist or a definition without telling the client, so that months can no longer be compared.",
        "Showing one total and waiting for the client to discover the weak site.",
        "Counting a visit that was made up later as delivered on time.",
        "Collecting hundreds of photos that nobody can match to a date, a site and a check.",
        "Preparing evidence only in the weeks before the contract renewal.",
      ],
      links: [{ label: "Client churn warning signs", href: GUIDE_ROUTES.clientChurnWarningSigns }],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses, including facility management, cleaning, maintenance and security providers. It does not replace your field service or workforce app: scheduling, time recording and inspection checklists stay in the tools you use for them. Auroranexis adds the layer per client. You set response and resolution targets per client and service tier, record incidents and risks with their history, see all contracts on one dashboard, and share scheduled reports with PDF export through a client portal. SLA tracking in Auroranexis covers response and resolution times; visit and inspection results come from your own records.",
      "SLA tracking and the risk and incident modules are part of the Business plan, at €599 per month for up to 100 clients, and the Enterprise plan. The Professional plan, at €179 per month for up to 25 clients, includes the client portal and reporting but not SLA tracking. You can try the Business plan free for 7 days with up to 10 clients and without a credit card, and the first customers get launch pricing for 3 months.",
    ],
    links: [
      { label: "Auroranexis for facility services", href: INDUSTRY_ROUTES.facilityServices },
      { label: "SLA tracking", href: SOLUTION_ROUTES.slaManagement },
      { label: "Incident records", href: FEATURE_ROUTES.incidents },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
      { label: "Launch pricing", href: "/pricing#launch-pricing" },
    ],
  },
  faq: [
    {
      question: "What should a facility management SLA report include?",
      answer:
        "The result for each agreed target, the figures behind it, a breakdown per site, an explanation for every missed target, the corrective action, and any decision the client has to make. Inspection forms, photos and request lists belong in an appendix.",
    },
    {
      question: "How do you measure the quality of cleaning?",
      answer:
        "With regular inspections against a written checklist in which every check is a pass or a fail. Divide the checks passed by all checks made, show the number of checks next to the percentage, and invite the client to join an inspection from time to time.",
    },
    {
      question: "How often should a cleaning contractor report to clients?",
      answer:
        "Monthly works for most recurring contracts, with a quarterly review of trends per site. Serious problems should be communicated when they happen, not first in the monthly report.",
    },
    {
      question: "Does a missed visit count if it was made up the next day?",
      answer:
        "It should normally count as missed, because it did not take place in the agreed time window, with a note that it was made up. If your contract defines this differently, follow the contract and use the same rule every month.",
    },
    {
      question: "Can I do SLA reporting for cleaning contracts in a spreadsheet?",
      answer:
        "Yes, for a few sites, as long as requests, visits and inspections are recorded at the time and one person owns the file. With many sites and clients, collecting records and calculating results by hand every month takes more and more time and leads to errors, and dedicated software starts to make sense.",
    },
  ],
};

const mspPricingModels: GuideContent = {
  slug: "msp-pricing-models",
  path: GUIDE_ROUTES.mspPricingModels,
  title: "MSP pricing models: per user, per device, tiered, and how to set your price",
  seoTitle: "MSP Pricing: Costs Per User & Pricing Models",
  description:
    "What MSPs charge per user and per device (published survey figures), the main MSP pricing models, and how to set your own price from costs and margin.",
  summary:
    "The main managed services pricing models, when each one fits, and how to turn your real costs into a per-user price with the margin you need.",
  published: "2026-12-20",
  updated: "2026-12-23",
  readingMinutes: 10,
  intro: [
    "MSP pricing is how a managed service provider charges clients for ongoing IT support, monitoring, security and maintenance. Most providers charge a fixed monthly fee, calculated per user, per device, or as a package, so that clients know what they pay and the provider has predictable recurring revenue.",
    "The model you choose matters less than the number behind it. A per-user price only works if it covers the technician time a user needs, the licences and tools you pay for per user, a share of your overheads, and the margin you want to keep. This guide walks through the common MSP pricing models, then shows how to build your own price from your costs, with a worked example you can repeat in the free MSP pricing calculator.",
  ],
  sections: [
    {
      heading: "What MSPs charge: published price ranges",
      paragraphs: [
        "There is no official price list for managed IT services, but two public sources give a useful range. In Kaseya's 2023 Global MSP Benchmark Survey of 1,091 managed service providers, the most common per-user price band was $50 to $100 per user per month (22% of respondents), followed by $101 to $150 (17%) and $151 to $200 (11%). 28% of respondents did not offer per-user pricing. For per-device pricing, the most common band was $50 to $100 per device per month (28% of respondents).",
        "Huntress, a security vendor that works with MSPs, gives a rough benchmark of $100 to $250 per user per month for comprehensive managed IT support for growing businesses, and example prices such as $129 per user per month, or $69 per desktop and $299 per server.",
        "Both are US-dollar figures, and they mix very different service scopes, from basic monitoring to fully managed security. Use them to sanity-check a price, not to set one: what you need to charge follows from your own costs and target margin, which the rest of this guide shows how to calculate.",
      ],
      links: [
        { label: "Kaseya: MSP pricing guide (2023 benchmark survey)", href: "https://www.kaseya.com/resource/msp-pricing-managed-it-services-pricing/" },
        { label: "Huntress: building your MSP pricing model", href: "https://www.huntress.com/msp-guide/building-your-msp-pricing-model" },
      ],
    },
    {
      heading: "What an MSP price has to cover",
      paragraphs: [
        "Before choosing a model, list what one client really costs you each month. For most MSPs the cost falls into four groups. Prices copied from a competitor or a forum thread skip this step, which is why the same price can be healthy for one provider and loss-making for another.",
      ],
      bullets: [
        "Technician time: tickets, patching, maintenance, onboarding and offboarding users, and proactive work, at a fully loaded hourly cost (salary plus employer costs, divided by the hours actually worked).",
        "Tools and licences per user or device: remote monitoring and management, a share of your PSA, endpoint security, backup, email security and similar per-seat costs.",
        "Overheads: management, sales, admin, office, insurance and training, spread across the users or devices you support.",
        "Margin: the share of the price you keep as gross profit to fund growth, cover risk and pay for the months when a client needs more help than usual.",
      ],
    },
    {
      heading: "The common MSP pricing models",
      steps: [
        {
          title: "Monitoring only",
          text: "A low fee per device for monitoring and alerting, with fixes billed by the hour. Easy to sell, but revenue swings with the number of incidents, and the client never knows the monthly bill in advance.",
        },
        {
          title: "Per device",
          text: "A fixed monthly price per workstation, server or network device. Fits clients with shared machines and a lot of infrastructure, and follows your tool costs closely when those are billed per endpoint. It gets harder to explain when each person uses a laptop, a phone and a tablet.",
        },
        {
          title: "Per user",
          text: "A fixed monthly price per person, covering all of that person's devices. It matches how clients think about their team, makes growth easy to price, and is the model most MSPs move towards. It needs a reliable estimate of support time per user.",
        },
        {
          title: "Tiered packages",
          text: "Two or three bundles, for example essentials, standard and complete, each with a per-user price and a clearly listed scope. Tiers make it easy for clients to choose and to upgrade, but every tier still needs its own cost calculation.",
        },
        {
          title: "All-inclusive",
          text: "One flat monthly fee for everything in an agreed scope, sometimes with a minimum term. Predictable for the client, but the provider carries the risk if usage grows, so the scope and the price review clause matter.",
        },
        {
          title: "Hybrid",
          text: "Many providers combine models: a per-user price for people, a per-device price for servers and network gear, and fixed fees for things like a compliance review. Projects, hardware and one-off work are quoted separately.",
        },
      ],
    },
    {
      heading: "How to set your per-user price, step by step",
      steps: [
        {
          title: "Measure support time per user",
          text: "Take the last three to six months from your ticket system or PSA and divide technician hours by the number of users supported. Include proactive work, not only tickets.",
        },
        {
          title: "Work out a fully loaded hourly cost",
          text: "Add salary and employer costs for your technicians and divide by the hours they actually work in a year, not only the hours you can bill.",
        },
        {
          title: "Add tools and licences per user",
          text: "List every per-seat or per-device cost in your stack and convert it to a monthly figure per user.",
        },
        {
          title: "Spread your overheads",
          text: "Take the monthly overheads that do not scale directly with users and divide them by the number of users you support.",
        },
        {
          title: "Choose a target margin and convert it to a price",
          text: "Use price = cost ÷ (1 − margin). Decide the margin in percent of price, because that is how your profit and loss report shows it.",
        },
        {
          title: "Check every client against it",
          text: "Compare each client's actual hours and costs with the price at least quarterly, and adjust at renewal with the numbers in hand.",
        },
      ],
      example: {
        title: "Worked example",
        lines: [
          "Support time: 0.75 hours per user per month × €45 loaded hourly cost = €33.75",
          "Tools and licences: €18 per user per month",
          "Overheads: €12 per user per month",
          "Cost per user: €33.75 + €18 + €12 = €63.75",
          "Price at a 40% target margin: €63.75 ÷ (1 − 0.40) = €106.25 per user per month",
          "Client with 25 users: €2,656.25 a month, of which €1,062.50 is gross profit",
        ],
      },
      closing:
        "The numbers in this example are illustrations, not market prices. Use your own figures: your support time, tool stack and region decide what your price has to be.",
      links: [{ label: "Free MSP pricing calculator", href: MARKETING_ROUTES.mspPricingCalculator }],
    },
    {
      heading: "Margin is not markup",
      paragraphs: [
        "The most common pricing mistake is adding a percentage to cost and calling it margin. A 40% markup on €63.75 gives €89.25, which leaves a margin of only 28.57%. To keep 40% of the price as gross profit, you need a markup of about 66.7%.",
        "On 25 users the difference between those two prices is €425 a month, or €5,100 a year, from one client. Decide in margin terms and convert with cost ÷ (1 − margin), or use the margin and markup table in the calculator.",
      ],
    },
    {
      heading: "What to put in, and keep out of, a per-user price",
      bullets: [
        "In: remote and on-site support within agreed hours, monitoring, patching, the security and backup tools in your standard stack, user onboarding and offboarding, and a regular review with the client.",
        "Out, or priced separately: projects such as migrations, hardware and its installation, licences the client buys directly, after-hours work outside the agreed scope, and work for systems you do not manage.",
        "Write the scope down in the agreement. A price is only as clear as the list of what it includes.",
      ],
    },
    {
      heading: "When and how to review your prices",
      paragraphs: [
        "A per-user price is set once, but the effort behind it changes every month. One client starts raising twice the tickets, another adds devices without telling you, a third needs more security tooling after an incident. Without a regular check, a profitable agreement can drift below your target margin long before the renewal.",
        "Review each client at least every quarter: hours spent against the price, open incidents and risks, how the service levels went, and whether the scope still matches the agreement. Bring those numbers to the renewal conversation. A price change backed by a clear record of the work delivered is far easier to agree than a percentage increase without context.",
      ],
    },
    {
      heading: "Common MSP pricing mistakes",
      bullets: [
        "Copying a competitor's price without knowing your own cost per user.",
        "Confusing markup with margin.",
        "Counting only ticket time and forgetting proactive work, onboarding and overheads.",
        "Leaving the scope vague, so every extra request becomes a discussion or free work.",
        "Never reviewing a client's real effort until it is time to renew.",
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses, including MSPs and IT service providers. It is not a PSA, billing or remote monitoring tool and does not replace them. It keeps the client relationship in one place: SLA tracking per contract, incidents and risks, client health scores with the reasons behind them, reports and a client portal, and profitability context that shows which clients take more effort than their contract value suggests. That is the record you need when a price review or renewal comes up.",
      "A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients. SLA tracking per contract and the risk and incident modules are part of the Business and Enterprise plans, starting at €599 per month. You can start a 7-day free trial of the Business plan without a credit card, or look around the live demo with sample data first.",
    ],
    links: [
      { label: "Free MSP pricing calculator", href: MARKETING_ROUTES.mspPricingCalculator },
      { label: "Auroranexis for MSPs", href: USE_CASE_ROUTES.msps },
      { label: "Client profitability reporting", href: FEATURE_ROUTES.profitability },
      { label: "Client reporting for MSPs", href: GUIDE_ROUTES.mspClientReporting },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What are the main MSP pricing models?",
      answer:
        "Monitoring only, per device, per user, tiered packages and all-inclusive flat fees. Many providers combine them, for example a per-user price for people and a per-device price for servers and network equipment.",
    },
    {
      question: "How do you calculate an MSP price per user?",
      answer:
        "Add up the monthly cost of one user: support hours × fully loaded hourly cost, tools and licences per user, and a share of overheads. Then divide by (1 − target margin). At €63.75 cost and a 40% margin, the price is €106.25 per user per month.",
    },
    {
      question: "Is per-user or per-device pricing better for an MSP?",
      answer:
        "Per-user pricing is simpler for clients and follows how they think about their team; per-device pricing fits shared machines and heavy infrastructure. Neither is better in general: choose the one that matches what drives your costs, or combine them.",
    },
    {
      question: "How much does an MSP cost per user?",
      answer:
        "Published figures vary with scope. In Kaseya's 2023 Global MSP Benchmark Survey the most common per-user band was $50 to $100 per user per month (22% of respondents), and Huntress cites $100 to $250 per user per month for comprehensive managed IT support. Prices outside the US and for basic monitoring-only services differ.",
    },
    {
      question: "How much should an MSP charge?",
      answer:
        "Enough to cover your cost per user or device and leave your target margin. That number depends on your support time, tool stack, overheads and region, so a price from another provider is only a sanity check. Work out your own cost first.",
    },
    {
      question: "What is the difference between margin and markup in MSP pricing?",
      answer:
        "Markup is profit as a share of cost, margin is profit as a share of price. A 40% markup gives a 28.57% margin; a 40% margin needs a markup of about 66.7%.",
    },
  ],
};

const clientRetentionStrategies: GuideContent = {
  slug: "client-retention-strategies",
  path: GUIDE_ROUTES.clientRetentionStrategies,
  title: "Client retention strategies for agencies and MSPs: 12 that work after the contract is signed",
  seoTitle: "12 Client Retention Strategies for Agencies",
  description:
    "12 client retention strategies for agencies, MSPs and service firms: onboarding, reporting, reviews, early warning signs and renewals, with a 90-day plan.",
  summary:
    "Practical ways for service businesses to keep clients longer: what to do in onboarding, every month, every quarter and before each renewal.",
  published: "2026-12-22",
  updated: "2026-12-22",
  readingMinutes: 10,
  intro: [
    "Client retention is a service business's ability to keep its existing clients and renew their contracts over time. For an agency, MSP or consultancy it usually decides profitability more than new sales do: a client who stays for years pays back the cost of winning and onboarding them many times over, while a client who leaves after one contract often never does.",
    "Client retention strategies are the habits that make clients stay: clear expectations at the start, proof of value every month, honest reviews every quarter, early action when signals turn negative, and a renewal that is prepared long before the notice period. This guide lists twelve that fit agencies and MSPs, shows how to measure retention, and ends with a 90-day plan before each renewal.",
  ],
  sections: [
    {
      heading: "How to measure client retention",
      paragraphs: [
        "Client retention rate is the share of clients you had at the start of a period who are still clients at the end. New clients won during the period are left out, so growth does not hide losses.",
        "Track it together with revenue retention. Losing two small clients and keeping your largest one looks very different in client count and in revenue, and net revenue retention also shows whether existing clients grow with you.",
      ],
      example: {
        title: "Worked example",
        lines: [
          "Clients at the start of the quarter: 40",
          "New clients won during the quarter: 6",
          "Clients at the end of the quarter: 42",
          "Client retention rate: (42 − 6) ÷ 40 × 100 = 90%",
          "Client churn rate: 4 ÷ 40 × 100 = 10%",
        ],
      },
      links: [{ label: "Client retention & churn rate calculator", href: MARKETING_ROUTES.churnCalculator }],
    },
    {
      heading: "12 client retention strategies",
      steps: [
        {
          title: "Agree what success means before work starts",
          text: "Write down two or three outcomes the client expects in the first six months, how you will measure them, and what is out of scope. Most early churn comes from expectations that were never said out loud.",
        },
        {
          title: "Run a structured onboarding",
          text: "Plan the first 30 days: access, contacts on both sides, a kickoff, the first visible result and a check-in at the end of the month. The first weeks set the tone for the whole relationship.",
        },
        {
          title: "Give every client one named owner",
          text: "One person on your side knows the account, its history and its risks. Clients who are passed between people notice it, and warning signs get lost between handovers.",
        },
        {
          title: "Report on outcomes, not only activity",
          text: "A monthly report should start with what changed for the client and what needs a decision, followed by the work delivered. A list of tasks does not show value; a short summary in the client's language does.",
        },
        {
          title: "Hold a quarterly business review",
          text: "Once a quarter, step back from daily work: results against the agreed goals, service levels, open risks and the plan for the next quarter. It is also the meeting where scope and price can be discussed calmly.",
        },
        {
          title: "Make service levels visible",
          text: "If you work under an SLA, show response and resolution times per period, including the misses and what you did about them. Clients trust numbers they can see more than promises.",
        },
        {
          title: "Communicate incidents before the client asks",
          text: "When something goes wrong, tell the client what happened, what it affects and what you are doing, then close the loop with the cause and the fix. A well-handled incident can strengthen a relationship.",
        },
        {
          title: "Watch early warning signs",
          text: "Slower replies, cancelled meetings, a new decision-maker, unread reports, scope questions or a sudden interest in the notice period are signals worth recording. Review them per client every month, not only when a renewal is near.",
        },
        {
          title: "Build relationships with more than one person",
          text: "If your only contact leaves, the account is at risk. Know the decision-maker, the day-to-day contact and, where possible, the person who signs the invoice.",
        },
        {
          title: "Manage scope openly",
          text: "Small extra requests are part of good service, but untracked scope creep turns into frustration on both sides. Keep a simple record of requests outside the agreement and talk about it in the quarterly review.",
        },
        {
          title: "Review price and effort with evidence",
          text: "Compare the hours and costs a client really takes with what they pay, at least every quarter. A price change backed by a clear record of the work delivered is easier to agree than a percentage increase without context.",
        },
        {
          title: "Learn from every client who leaves",
          text: "Ask for a short exit conversation, record the real reason and look for patterns across clients. The same causes tend to repeat: unclear value, a missed expectation, a changed contact or price.",
        },
      ],
    },
    {
      heading: "A 90-day retention plan before each renewal",
      steps: [
        {
          title: "90 days before renewal",
          text: "Check the client's health: results against goals, service levels, open incidents and risks, report engagement and any changes on the client side. Decide whether the account is healthy, needs attention or is at risk.",
        },
        {
          title: "60 days before renewal",
          text: "Hold a review with the decision-maker. Show what was delivered, what improved and what did not, and agree priorities for the next term. Raise scope or price changes here, with the numbers.",
        },
        {
          title: "30 days before renewal",
          text: "Send the renewal proposal with the agreed scope, any changes and the start date. Leave time for questions before the notice period ends.",
        },
        {
          title: "After renewal",
          text: "Record what was agreed and set the goals for the next term, so the next review starts from the same page.",
        },
      ],
    },
    {
      heading: "Common client retention mistakes",
      bullets: [
        "Starting to think about retention when the client gives notice.",
        "Reporting activity instead of results.",
        "Depending on a single contact at the client.",
        "Letting scope creep grow without talking about it.",
        "Treating every client the same, instead of giving more attention to accounts that show warning signs.",
        "Never asking why clients left.",
      ],
      links: [
        { label: "13 client churn warning signs", href: GUIDE_ROUTES.clientChurnWarningSigns },
        { label: "How to run a quarterly business review", href: GUIDE_ROUTES.quarterlyBusinessReview },
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for service businesses. It brings many of the signals in this guide into one workspace: client health indicators built from operational records, incidents, open risks, SLA performance and report engagement, plus an activity history for every client. Health scoring is rule-based and shows the evidence behind each rating, so your team can see which clients need attention and why, and prepare reviews and renewals with facts.",
      "Auroranexis is not a CRM and does not read your email; signals such as a changed contact still need to be recorded by your team. A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients; the incident, risk and SLA modules are part of the Business and Enterprise plans, starting at €599 per month. You can start a 7-day free trial, or look around the live demo with sample data first.",
    ],
    links: [
      { label: "Customer health score software", href: SOLUTION_ROUTES.customerHealthScore },
      { label: "Customer success tools", href: FEATURE_ROUTES.customerSuccess },
      { label: "Customer health score guide", href: GUIDE_ROUTES.customerHealthScore },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What are client retention strategies?",
      answer:
        "Client retention strategies are the practices a business uses to keep existing clients and renew their contracts: clear expectations at the start, structured onboarding, regular reporting on outcomes, quarterly reviews, early action on warning signs and a renewal process that starts months before the notice period.",
    },
    {
      question: "How can an agency improve client retention?",
      answer:
        "Agree measurable goals before work starts, report on outcomes every month, hold a quarterly review with the decision-maker, track early warning signs per client, manage scope openly and start renewal conversations about 90 days before the contract ends.",
    },
    {
      question: "How do you calculate client retention rate?",
      answer:
        "Subtract the new clients won during the period from the clients at the end, divide by the clients at the start and multiply by 100. With 40 clients at the start, 6 new and 42 at the end, retention is (42 − 6) ÷ 40 × 100 = 90%.",
    },
    {
      question: "What is a good client retention rate?",
      answer:
        "It depends on contract length, the type of service and client size, so a single benchmark is not very useful. Compare your own rate over time, calculated the same way each period, and look at which clients left and why.",
    },
    {
      question: "When should you start working on a renewal?",
      answer:
        "About 90 days before the contract ends: check the client's health, hold a review with the decision-maker around 60 days before, and send the renewal proposal about 30 days before, leaving time before the notice period.",
    },
  ],
};

const agencyRetainerReporting: GuideContent = {
  slug: "agency-retainer-reporting",
  path: GUIDE_ROUTES.agencyRetainerReporting,
  title: "Retainer reporting: how agencies show retainer value every month",
  seoTitle: "Retainer Reporting: Show Agency Value Monthly",
  description:
    "How agencies show retainer value every month: what a retainer report includes, how to report hours or credits used, and how to handle under- and over-use.",
  summary:
    "A monthly retainer report that clients read: outcomes first, delivered against agreed, hours or credits used, out-of-scope requests and the plan for next month.",
  published: "2026-12-23",
  updated: "2026-12-23",
  readingMinutes: 9,
  intro: [
    "A retainer is a recurring fee a client pays an agency for an agreed amount of work or access each month: a set number of hours, a bundle of deliverables or credits, or an ongoing service such as content, ads management or website care. Retainer reporting is the monthly update that shows the client what that fee bought, what it achieved and what happens next.",
    "Retainers tend to be questioned when the work becomes invisible: the client sees the same invoice every month, but not the work behind it. A clear retainer report makes the work visible before anyone has to ask. This guide shows what to include, how to report hours or credits used, what to say when a client uses much less or much more than agreed, and a simple monthly routine.",
  ],
  sections: [
    {
      heading: "The three questions every retainer report answers",
      paragraphs: [
        "Clients do not read a retainer report for detail. They read it to answer three questions, usually in this order, and often in the first minute:",
      ],
      bullets: [
        "What did we get for the fee this month? The work delivered, compared with what the retainer includes.",
        "Did it make a difference? Progress on the goals agreed at the start of the retainer, in the client's terms.",
        "What happens next, and what do you need from us? The plan for next month and any approvals or input you are waiting for.",
      ],
      closing:
        "If the report answers these three questions on its first page, many clients will not need the rest. The detail is still there for the person who checks it, and for you when the renewal comes.",
    },
    {
      heading: "What to include in a monthly retainer report",
      steps: [
        {
          title: "1. Summary",
          text: "Three to five sentences in plain language: how the month went, the most important result and the one thing the client should act on. Write it last, after the rest of the report is done.",
        },
        {
          title: "2. Progress against the agreed goals",
          text: "Two or three goals from the retainer agreement or the last quarterly review, with this month's figure, last month's figure and a short comment. If a goal moved in the wrong direction, say so and say what you are changing.",
        },
        {
          title: "3. Delivered against agreed",
          text: "The deliverables or activities the retainer includes, and what was actually delivered. A short table works well: item, agreed per month, delivered, status. Anything carried over to next month is named, with the reason.",
        },
        {
          title: "4. Retainer usage",
          text: "Hours or credits used this month against what is included, broken down into three to five categories the client recognises, plus the running total for the quarter or the retainer term.",
        },
        {
          title: "5. Requests outside the retainer",
          text: "Work the client asked for that is not part of the agreement: what it was, whether you did it, and whether it was absorbed, billed separately or is waiting for approval.",
        },
        {
          title: "6. Waiting on the client",
          text: "Approvals, content, access or feedback you need, each with a date. This shows clearly where delays come from without making it an argument.",
        },
        {
          title: "7. Next month",
          text: "The planned work and key dates, so next month's report has something to be measured against.",
        },
      ],
      links: [
        { label: "Monthly client report outline", href: GUIDE_ROUTES.monthlyClientReportTemplate },
        { label: "Client reporting: what to include and automate", href: GUIDE_ROUTES.automatedClientReporting },
        { label: "AgencyAnalytics alternatives for agency reports", href: MARKETING_ROUTES.agencyAnalyticsAlternative },
      ],
    },
    {
      heading: "How to report hours or credits used",
      paragraphs: [
        "Retainer usage is the part many clients check most carefully, and it is easy to get wrong: either a single total with no breakdown, or a long export from the time tracking tool that nobody reads.",
        "Group the time into a few categories that match what the client buys, such as strategy, content, campaign management, and reporting and meetings. Show this month, what is included and the running total for the period your agreement uses. If your retainer is based on deliverables or credits instead of hours, use the same layout with credits or items.",
      ],
      example: {
        title: "Example — hours-based retainer, one month (example figures)",
        lines: [
          "Retainer: €6,000 per month for up to 40 hours",
          "Strategy and planning: 6 h",
          "Content production: 16 h",
          "Campaign management: 8 h",
          "Reporting and meetings: 4 h",
          "Used this month: 6 + 16 + 8 + 4 = 34 h of 40 h (85%)",
          "Quarter to date: 34 + 38 + 46 = 118 h of 120 h (98%)",
        ],
      },
      closing:
        "Keep the categories the same every month. When they change, month-to-month comparison breaks and the client has to learn the report again. Raw time entries can go into an appendix or be available on request.",
      links: [{ label: "Billable hours & retainer rate calculator", href: MARKETING_ROUTES.billableHoursCalculator }],
    },
    {
      heading: "Under-use and over-use: what to say",
      paragraphs: [
        "Usage that is far from the agreed amount is not a problem in itself, but it is a signal that needs a sentence in the report and, if it repeats, a conversation.",
        "Under-use is the quieter risk. A client who pays for 40 hours and uses 25 for several months is paying more per hour of work than agreed, even if nobody says it yet. Find the reason: are you waiting on their approvals, has their priority shifted, or is the retainer simply larger than they need? Then propose something concrete, such as moving the unused capacity to a piece of work they have postponed, or adjusting the retainer at the next review. Only roll unused hours over if your agreement says so.",
        "Over-use is the more visible risk. If the work regularly goes beyond what is included, the client gets used to it and your margin quietly shrinks. Report it every month, agree in writing which requests go beyond the retainer, and follow your agreement for overage: billed at an agreed rate, approved in advance, or absorbed as a deliberate goodwill decision that you name in the report.",
      ],
      example: {
        title: "Example — what the numbers mean (example figures)",
        lines: [
          "Contracted rate: €6,000 ÷ 40 h = €150 per hour",
          "Month with 34 h used: €6,000 ÷ 34 h ≈ €176 per hour used",
          "Month with 46 h used: 6 h over the retainer",
          "Overage at the contracted rate: 6 h × €150 = €900, billed or absorbed as agreed",
        ],
      },
    },
    {
      heading: "Turn activity into value",
      paragraphs: [
        "A list of tasks proves that people were busy. It does not prove that the retainer was worth it. For each main item, add one sentence that links the work to a goal the client cares about, and keep the activity detail below it.",
      ],
      example: {
        title: "Example — the same month, written two ways",
        lines: [
          "Activity only: \"Published 4 blog posts, sent 2 newsletters, updated 12 product pages.\"",
          "With the value: \"The 12 updated product pages cover the range the client wants to sell more of this quarter; the two newsletters went to the new trial sign-ups we agreed to focus on.\"",
        ],
      },
      closing:
        "Be careful with cause and effect. If a figure went up, say what you did and what changed, but do not claim that your work alone caused it when other factors, such as seasonality, pricing or a sales campaign, also played a part. Clients notice overclaiming, and it costs trust in the months when results are weaker.",
    },
    {
      heading: "A monthly retainer reporting routine",
      steps: [
        {
          title: "Last working day of the month: close the time",
          text: "Ask the team to finish their time entries or deliverable updates for the month, so usage is complete before you start writing.",
        },
        {
          title: "Day 1–2: collect the figures",
          text: "Pull usage per category, the status of each agreed deliverable, the goal figures and the list of requests outside the retainer.",
        },
        {
          title: "Day 2–3: write the draft",
          text: "Fill in the template, then write the summary. Flag anything unusual: usage far from the agreed amount, a goal moving the wrong way, a deliverable carried over twice.",
        },
        {
          title: "Day 3: review",
          text: "The account owner reads the draft as the client would, checks the figures and the tone, and removes internal notes. Fifteen minutes is usually enough with a fixed template.",
        },
        {
          title: "Day 4–5: send and keep the record",
          text: "Send the report with a short cover email that repeats the one action you need from the client. Keep each published report, so the renewal conversation can start from a record of the whole term.",
        },
      ],
    },
    {
      heading: "Review the retainer itself every quarter",
      paragraphs: [
        "The monthly report shows how the retainer is used. Once a quarter, step back and check whether the retainer still fits: usage over three months, results against goals, the requests that fell outside the scope, and the effort and cost the account really takes compared with its fee. This is the right moment to move hours between categories, change the scope or adjust the price, with the evidence from the monthly reports on the table.",
      ],
      links: [
        { label: "How to run a quarterly business review", href: GUIDE_ROUTES.quarterlyBusinessReview },
        { label: "Client profitability analysis", href: GUIDE_ROUTES.clientProfitabilityAnalysis },
        { label: "Client retention strategies", href: GUIDE_ROUTES.clientRetentionStrategies },
      ],
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Reporting only a total number of hours, with no breakdown and no link to results.",
        "Sending a raw export from the time tracking or analytics tool instead of a report.",
        "Changing the report layout every month, so nothing can be compared.",
        "Doing out-of-scope work quietly, then raising it for the first time at the renewal.",
        "Hiding under-use until the client notices it themselves.",
        "Claiming every good result as the agency's work.",
        "Sending the report late, so it arrives when the client is already looking at next month.",
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for agencies, MSPs and other service businesses. Its Reports module gives you report templates with configurable sections, scheduled generation and a draft, review and publish workflow, with PDF export and delivery through a client portal. Each client sees only what you publish, and you keep a history of every report sent. Profitability views put delivery effort next to each client's revenue context, so you can prepare a quarterly retainer review with the evidence in one place.",
      "Auroranexis is not a time tracking or accounting tool: hours used still come from the system your team logs time in. AI-assisted narrative is available for executive reports, and a person reviews before anything is published. A Free plan covers up to 5 clients; paid plans start at €179 per month for up to 25 clients, including the client portal and the AI report assistant; the Business plan from €599 per month adds SLA tracking and risk and incident management. You can start a 7-day free trial of the Business plan without a credit card, and the first customers get launch pricing for 3 months.",
    ],
    links: [
      { label: "Client reports", href: FEATURE_ROUTES.reports },
      { label: "Client portal", href: FEATURE_ROUTES.clientPortal },
      { label: "Client profitability", href: FEATURE_ROUTES.profitability },
      { label: "For marketing agencies", href: USE_CASE_ROUTES.marketingAgencies },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What is retainer reporting?",
      answer:
        "Retainer reporting is the regular, usually monthly, update an agency gives a retainer client: the work delivered against what the retainer includes, the hours or credits used, progress on the agreed goals, requests outside the scope and the plan for next month.",
    },
    {
      question: "What should a retainer report include?",
      answer:
        "A short summary, progress against two or three agreed goals, delivered against agreed, retainer usage by category with a running total, requests outside the retainer, what you are waiting on from the client, and the plan for next month.",
    },
    {
      question: "How do you show the value of a retainer to a client?",
      answer:
        "Start with results against the goals agreed at the start, then show the work that led to them. For each main item, add one sentence that links it to something the client cares about, and keep the activity detail and the hours below that.",
    },
    {
      question: "What should you do when a client uses less of the retainer than agreed?",
      answer:
        "Mention it in the report and find the reason, such as delayed approvals, a change in priorities or a retainer that is too large. Propose moving the capacity to postponed work or adjusting the retainer at the next review. Roll unused hours over only if your agreement allows it.",
    },
    {
      question: "How often should agencies send retainer reports?",
      answer:
        "Monthly is the usual rhythm, sent within the first few working days of the next month, with a broader review of the retainer every quarter. Some clients also want a short weekly update during busy periods.",
    },
  ],
};

const clientIncidentReport: GuideContent = {
  slug: "client-incident-report",
  path: GUIDE_ROUTES.clientIncidentReport,
  title: "How to report an incident to a client: first notice, updates and the incident report",
  seoTitle: "How to Report an Incident to a Client",
  description:
    "How service providers report an incident to a client: when to tell them, the first notice, regular updates and a written incident report with examples.",
  summary:
    "Client incident communication in three steps: a short first notice, updates at agreed intervals and a written incident report with impact, timeline, cause and actions.",
  published: "2026-12-30",
  updated: "2026-12-30",
  readingMinutes: 9,
  intro: [
    "An incident is an unplanned event that disrupts or degrades a service you deliver to a client: an outage, a failed backup, a campaign sent to the wrong list, a missed delivery, a data problem. Reporting it to the client happens at two moments. While the incident is still open, you send a first notice and regular updates. Once it is resolved, you send a written incident report that explains what happened, what it affected and what you are changing.",
    "A single incident does not have to cost you a client. Trust suffers most when the client hears about it from someone else, when updates stop, or when the same problem comes back without explanation. This guide shows when to tell a client, what to write in the first message and in the updates, how to structure the incident report, and the mistakes that cost the most trust.",
  ],
  sections: [
    {
      heading: "When should a client hear about an incident?",
      paragraphs: [
        "Not every internal alert needs a client message. But the threshold should be agreed and written down, so the decision is not made under pressure by whoever is on duty. Tell the client when at least one of these is true:",
      ],
      bullets: [
        "The client or their customers are affected, or are likely to notice, even if only briefly.",
        "The incident may affect a service level in the contract, such as availability or resolution time.",
        "Client data may have been exposed, lost or changed.",
        "The client has to do something, such as pause a campaign, inform their staff or change a password.",
        "The contract or your incident policy says this type or severity of incident must be reported.",
      ],
      closing:
        "When in doubt, tell the client early with what you know. A short message that turns out to be about a minor issue costs little. A client who discovers an incident you did not mention starts to wonder what else they have not been told.",
    },
    {
      heading: "The first notice: short, factual and fast",
      paragraphs: [
        "The first message is not the place for a root cause or a long apology. Its job is to show that you know, that someone is working on it and when the client will hear from you next. Send it as soon as you have confirmed that the client is affected; for the most serious incidents, aim for minutes rather than hours, in line with the response targets in your SLA.",
        "Use the same four parts every time: what is happening, what is affected and what still works, what you are doing now, and when the next update will come. Say what you do not know yet instead of guessing.",
      ],
      example: {
        title: "Example — first notice to a client",
        lines: [
          "Subject: Incident: online shop checkout unavailable since 09:12",
          "What is happening: since about 09:12, customers cannot complete payment in your online shop.",
          "What is affected: checkout and payment. Product pages, search and customer accounts are working.",
          "What we are doing: our team is investigating the payment connection. The cause is not yet confirmed.",
          "Next update: by 10:00, or earlier if the situation changes.",
          "Your contact: the incident lead, by reply to this email or through the client portal.",
        ],
      },
      links: [{ label: "Incident response playbook template", href: TEMPLATE_ROUTES.incidentResponse }],
    },
    {
      heading: "Updates while the incident is open",
      paragraphs: [
        "Agree the update interval per severity in advance and keep to it, even when there is nothing new to say. \"No change, we are still working on it, next update at 11:00\" is a useful message: it tells the client the incident has not been forgotten. Silence is what makes clients call.",
        "Each update repeats the current state in one or two sentences, says what changed since the last one and gives the time of the next update. Send updates through one channel, and use the same subject line or thread, so the client can follow the history without searching.",
      ],
      bullets: [
        "One person owns client communication for each incident, so the client does not get different stories from different people.",
        "Technical detail is kept short; the client wants to know about impact and timing.",
        "Workarounds are named clearly, with what the client needs to do.",
        "The final update says that service is restored, asks the client to confirm everything works for them, and says when the written incident report will follow.",
      ],
    },
    {
      heading: "What to include in the incident report",
      paragraphs: [
        "The written incident report, sometimes called a post-incident report or incident summary, is what the client keeps, forwards to their management and remembers at the next review. It should be readable by someone who did not follow the updates.",
      ],
      steps: [
        {
          title: "1. Summary",
          text: "Three or four sentences: what happened, how long it lasted, what was affected and whether the service is now fully restored. Write it last.",
        },
        {
          title: "2. Impact on the client",
          text: "Which services, users, sites or customers were affected, for how long, and anything the client may need to check, such as orders placed during the incident. Be specific, and say if the impact is still being assessed.",
        },
        {
          title: "3. Timeline",
          text: "Key moments with times and time zone: when it started, when it was detected, when the client was informed, the main actions, when service was restored and when the incident was closed.",
        },
        {
          title: "4. Cause",
          text: "What caused the incident, in plain language. If the investigation is not finished, say what is known, what is still being checked and when you will confirm the cause.",
        },
        {
          title: "5. What we did",
          text: "How the incident was contained and resolved, including any temporary fix that still needs a permanent one.",
        },
        {
          title: "6. Service level impact",
          text: "Whether the incident affected a service level in the contract, with the figures, and any service credit or other consequence the contract defines.",
        },
        {
          title: "7. Actions to prevent a repeat",
          text: "Each action with an owner and a date. Name actions on the client's side separately, and politely, if there are any.",
        },
        {
          title: "8. Contact",
          text: "Who the client can ask about the report, and where they will see progress on the actions.",
        },
      ],
    },
    {
      heading: "Example: timeline and SLA impact",
      paragraphs: [
        "A timeline and an honest SLA calculation answer most of the questions a client would otherwise ask. The figures below are an example, not a benchmark; use the definitions and the measurement period from your own contract.",
      ],
      example: {
        title: "Example — monthly availability target of 99.9% (example figures)",
        lines: [
          "09:12 Checkout errors start (from monitoring)",
          "09:16 Alert confirmed, incident opened at the highest severity",
          "09:20 First notice sent to the client",
          "10:00 and 11:00 Updates sent",
          "11:40 Payment connection restored, client asked to confirm",
          "Downtime: 09:12 to 11:40 = 2 h 28 min = 148 minutes",
          "Minutes in a 30-day month: 30 × 24 × 60 = 43,200",
          "Allowed downtime at 99.9%: 43,200 × 0.1% = 43.2 minutes",
          "Availability this month: (43,200 − 148) ÷ 43,200 ≈ 99.66%, below the 99.9% target",
        ],
      },
      closing:
        "If the incident caused an SLA breach, say so in the report before the client works it out. Then apply what the contract says, such as a service credit, without waiting to be asked.",
      links: [
        { label: "SLA uptime calculator", href: MARKETING_ROUTES.slaCalculator },
        { label: "SLA reporting guide", href: GUIDE_ROUTES.slaReporting },
      ],
    },
    {
      heading: "How to write it: tone and wording",
      bullets: [
        "Take responsibility for your part without blaming individuals, suppliers or the client. \"Our change to the payment settings caused the failure\" is clearer and more credible than a passive \"an error occurred\".",
        "Apologise once, sincerely and specifically, for the impact on the client. Repeated apologies read as filler.",
        "Separate facts from assumptions. Mark anything not yet confirmed as preliminary.",
        "Use the client's words for their systems and their customers, not your internal ticket names or tool names.",
        "Give times with the time zone, and use the same times in the updates and the report.",
        "Keep it short. Two pages are enough for most incidents; technical detail can go into an appendix.",
      ],
    },
    {
      heading: "Security incidents and personal data",
      paragraphs: [
        "If an incident may involve unauthorised access, malware or personal data, the communication follows additional rules. Depending on the country, the sector and your contract, you or your client may have legal reporting duties to authorities and to affected people, with fixed time limits, and your contract may require you to inform the client within a set time. Check these duties with whoever handles legal and data protection questions in your company, agree them with each client before an incident happens, and keep security details that could help an attacker out of messages until the incident is contained.",
      ],
    },
    {
      heading: "When to send the report, and the review afterwards",
      paragraphs: [
        "Send the written report within the time your contract or incident policy sets. If it sets none, agree one, for example a few working days after the incident is resolved, and tell the client the date in the final update. If the cause needs longer to confirm, send the report on time with a preliminary cause and a date for the final one.",
        "For the most serious incidents, offer a short review with the client after they have read the report, and track the agreed actions until they are done. Mention completed actions in the next regular report, so the incident ends with visible follow-through instead of a promise.",
      ],
      links: [
        { label: "MSP client reporting", href: GUIDE_ROUTES.mspClientReporting },
        { label: "How to run a quarterly business review", href: GUIDE_ROUTES.quarterlyBusinessReview },
      ],
    },
    {
      heading: "Common mistakes",
      bullets: [
        "Waiting until the cause is known before telling the client anything.",
        "Promising a fix time you cannot keep, instead of a time for the next update.",
        "Letting updates stop once the team is busy fixing the problem.",
        "Several people sending the client different messages.",
        "Writing the report in internal jargon, or as an export from the ticket system.",
        "Leaving out the SLA impact, so the client calculates it themselves.",
        "Listing actions without owners or dates, then never reporting on them again.",
      ],
    },
  ],
  productFit: {
    heading: "Where Auroranexis fits",
    paragraphs: [
      "Auroranexis is client operations software for MSPs, agencies and other service businesses. Its incident management keeps one record per incident with severity, status, owner, the affected client and the response timeline, evaluates incidents against the SLA policies you assign to each client and shows warnings and breaches. Through the client portal you decide which incident status each client can see, and the activity history and audit logs support the post-incident review. Incidents, SLA results and open risks can also feed the regular client reports.",
      "Auroranexis is not an on-call paging or infrastructure monitoring tool: alerts still come from your existing monitoring, paging or ticketing tools. Incident and risk management and SLA tracking are part of the Business plan, from €599 per month for up to 100 clients, and Enterprise. A Free plan covers up to 5 clients, and the Professional plan from €179 per month covers up to 25 clients with report templates and scheduling. You can start a 7-day free trial of the Business plan without a credit card.",
    ],
    links: [
      { label: "Incident management", href: FEATURE_ROUTES.incidents },
      { label: "Incident management for service providers", href: SOLUTION_ROUTES.incidentManagement },
      { label: "Client portal", href: FEATURE_ROUTES.clientPortal },
      { label: "Pricing", href: MARKETING_ROUTES.pricing },
    ],
  },
  faq: [
    {
      question: "What should an incident report to a client include?",
      answer:
        "A short summary, the impact on the client, a timeline with times and time zone, the cause in plain language, what you did to resolve it, the effect on any service level in the contract, actions to prevent a repeat with owners and dates, and a contact for questions.",
    },
    {
      question: "How quickly should you tell a client about an incident?",
      answer:
        "As soon as you have confirmed that the client is affected, without waiting for the cause. The exact time should follow the response targets in your SLA or incident policy, usually shorter for more severe incidents.",
    },
    {
      question: "How often should you update a client during an incident?",
      answer:
        "At an interval agreed in advance for each severity level, and always at the time you promised in the last update, even if nothing has changed. Each update gives the current state, what changed and the time of the next update.",
    },
    {
      question: "When should the written incident report be sent?",
      answer:
        "Within the time your contract or incident policy sets. If none is set, agree one, for example a few working days after resolution. If the cause is not yet confirmed, send the report on time with a preliminary cause and a date for the final one.",
    },
    {
      question: "Should you mention an SLA breach in the incident report?",
      answer:
        "Yes. Show the calculation using the contract's definitions, say whether the target was missed and apply any service credit the contract defines. Clients trust a provider who reports a breach more than one who waits for them to find it.",
    },
  ],
};

export const GUIDES: readonly GuideContent[] = [
  automatedClientReporting,
  clientProfitabilityAnalysis,
  slaReporting,
  customerHealthScore,
  clientChurnWarningSigns,
  quarterlyBusinessReview,
  monthlyClientReportTemplate,
  mspClientReporting,
  clientDeadlineTrackingAccounting,
  facilityServicesSlaReporting,
  mspPricingModels,
  clientRetentionStrategies,
  agencyRetainerReporting,
  clientIncidentReport,
];

export const GUIDE_PAGES: Record<string, GuideContent> = Object.fromEntries(
  GUIDES.map((guide) => [guide.slug, guide]),
);

export const GUIDE_SLUGS = GUIDES.map((guide) => guide.slug);

export const GUIDES_HUB = {
  path: MARKETING_ROUTES.guides,
  title: "Guides for service businesses with recurring clients",
  seoTitle: "Client Operations Guides",
  description:
    "Practical guides on client reporting, QBRs, profitability, SLA reporting, customer health and churn signs for service businesses with recurring clients.",
} as const;
