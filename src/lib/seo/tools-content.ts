/**
 * Copy for the free tools under /tools. Tools answer a concrete question (for example "how much
 * downtime does 99.9% allow?") on the page itself, so they rank for that question and get cited
 * and linked by others. Keep every claim checkable: formulas are shown, assumptions are stated.
 */
import {
  GUIDE_ROUTES,
  MARKETING_ROUTES,
  SOLUTION_ROUTES,
  TEMPLATE_ROUTES,
  USE_CASE_ROUTES,
} from "@/lib/company/company-links";

export type ToolPageContent = {
  path: string;
  title: string;
  /** <title> text without the " | Auroranexis" suffix; at most 47 characters. */
  seoTitle: string;
  metaDescription: string;
  description: string;
  intro: string;
  formula: ReadonlyArray<{ label: string; expression: string; example: string }>;
  assumptions: readonly string[];
  guidance: ReadonlyArray<{ heading: string; paragraphs: readonly string[] }>;
  faq: ReadonlyArray<{ question: string; answer: string }>;
  relatedLinks: ReadonlyArray<{ label: string; href: string }>;
  /** Text other sites can paste to cite the tool. */
  citation: { anchor: string; credit: string };
};

export const SLA_CALCULATOR_PAGE: ToolPageContent = {
  path: MARKETING_ROUTES.slaCalculator,
  title: "SLA & uptime calculator",
  seoTitle: "SLA Calculator: Uptime % to Allowed Downtime",
  metaDescription:
    "Free SLA and uptime calculator: turn 99.9% into allowed downtime per day, week, month and year, work back from an outage, and combine SLAs of several services.",
  description:
    "Turn an availability target into the downtime it allows per day, week, month, quarter and year, work out the uptime you actually delivered after an outage, and combine the SLAs of services that depend on each other.",
  intro:
    "An SLA of 99.9% sounds close to perfect, but it still allows 43 minutes of downtime a month. Use the calculator to see what a target means in real time before you promise it to a client, and to check whether last month's outages kept you inside the agreement.",
  formula: [
    {
      label: "Allowed downtime",
      expression: "period × (1 − SLA ÷ 100)",
      example: "Month (30.44 days) × (1 − 0.999) = 43m 49s",
    },
    {
      label: "Achieved uptime",
      expression: "(period − downtime) ÷ period × 100",
      example: "(43,830 min − 90 min) ÷ 43,830 min × 100 = 99.79%",
    },
    {
      label: "Services in series (all must work)",
      expression: "SLA₁ × SLA₂ × … × SLAₙ",
      example: "99.9% × 99.9% × 99.95% = 99.75%",
    },
    {
      label: "Redundant services (one is enough)",
      expression: "1 − (1 − SLA₁) × (1 − SLA₂) × …",
      example: "Two independent 99% links = 99.99%",
    },
  ],
  assumptions: [
    "A year is 365.25 days; a month is a twelfth of that (30.44 days) and a quarter a quarter of it.",
    "Allowed downtime is rounded down to the second, so the result never exceeds what the SLA allows.",
    "The calculation covers the full period (24/7). If your SLA only counts service hours or excludes planned maintenance, measure against those hours instead.",
    "Redundancy assumes the services fail independently. Shared power, network or software usually makes real redundancy lower.",
  ],
  guidance: [
    {
      heading: "Uptime SLAs and response-time SLAs are different promises",
      paragraphs: [
        "An uptime SLA (\"99.9% availability\") limits how long a service may be unavailable. A response-time SLA (\"critical tickets answered within 30 minutes\") limits how long a client waits for a person. MSPs and agencies usually need both: the first for the systems they run, the second for their service desk.",
        "Report each one the way it is defined: uptime as a percentage per month, response and resolution times as the share of tickets inside target per priority.",
      ],
    },
    {
      heading: "Before you promise a number to a client",
      paragraphs: [
        "Check what the services you depend on promise. If your hosting provider commits to 99.9% and your own application adds risk on top, you cannot honestly offer 99.95% end to end.",
        "Agree in writing how downtime is measured: from when (first alert or client report), what is excluded (planned maintenance announced in advance, client-caused outages) and what happens on a breach (service credits, a report, a review).",
      ],
    },
    {
      heading: "Tracking SLAs across many clients",
      paragraphs: [
        "A calculator answers one question at a time. When every client has its own targets, it helps to keep incidents, SLA results and client reports per client in one place, so monthly SLA reporting is a review instead of a spreadsheet exercise.",
      ],
    },
  ],
  faq: [
    {
      question: "How much downtime is 99.9% uptime?",
      answer:
        "99.9% (three nines) allows about 1m 26s per day, 10m 4s per week, 43m 49s per month and 8h 45m 57s per year.",
    },
    {
      question: "How much downtime is 99.99% uptime?",
      answer:
        "99.99% (four nines) allows about 8.6 seconds per day, 1 minute per week, 4m 22s per month and 52m 35s per year.",
    },
    {
      question: "How much downtime is 99.5% uptime?",
      answer: "99.5% allows about 7m 12s per day, 3h 39m per month and 1d 19h 49m per year.",
    },
    {
      question: "How do you calculate an SLA percentage?",
      answer:
        "Divide the time the service was available by the total time in the period and multiply by 100. A month with 90 minutes of downtime is (43,830 − 90) ÷ 43,830 × 100 ≈ 99.79% uptime.",
    },
    {
      question: "How do you calculate the combined SLA of several services?",
      answer:
        "If every service must work, multiply their availabilities: 99.9% × 99.9% × 99.95% ≈ 99.75%. If any one of several redundant copies is enough, subtract the chance that all are down at once from 100%.",
    },
    {
      question: "Does planned maintenance count as downtime?",
      answer:
        "Only if the SLA says so. Many SLAs exclude maintenance that was announced in advance and happens in an agreed window. Write the rule into the agreement and apply it the same way every month.",
    },
    {
      question: "What is the difference between an SLA, an SLO and an SLI?",
      answer:
        "The SLA is the promise to the client (often with consequences), the SLO is the internal target you aim for (usually stricter than the SLA), and the SLI is the measurement itself, such as the uptime percentage you actually recorded.",
    },
  ],
  relatedLinks: [
    { label: "SLA policy template", href: TEMPLATE_ROUTES.slaPolicy },
    { label: "SLA reporting guide", href: GUIDE_ROUTES.slaReporting },
    { label: "SLA tracking for MSPs and agencies", href: SOLUTION_ROUTES.slaManagement },
    { label: "Incident response playbook template", href: TEMPLATE_ROUTES.incidentResponse },
  ],
  citation: {
    anchor: "SLA & uptime calculator",
    credit: "by Auroranexis",
  },
};

export const CHURN_CALCULATOR_PAGE: ToolPageContent = {
  path: MARKETING_ROUTES.churnCalculator,
  title: "Churn rate, retention & client lifetime value calculator",
  seoTitle: "Client Retention & Churn Rate Calculator",
  metaDescription:
    "Free calculator for service businesses: client retention and churn rate, revenue churn, NRR and GRR, monthly to annual churn, and client lifetime value (LTV).",
  description:
    "Work out how many clients you kept, how much recurring revenue you lost or grew, what a monthly churn rate means over a year, and what an average client is worth over its lifetime.",
  intro:
    "Losing one client in twenty each month sounds small. Over a year it means roughly 46% of the clients you started with are gone. Enter your own numbers to see your retention and churn for a period, your net revenue retention, and the lifetime value an average client brings in.",
  formula: [
    {
      label: "Client retention rate",
      expression: "(clients at end − new clients) ÷ clients at start × 100",
      example: "(42 − 6) ÷ 40 × 100 = 90%",
    },
    {
      label: "Client churn rate",
      expression: "clients lost ÷ clients at start × 100",
      example: "4 ÷ 40 × 100 = 10%",
    },
    {
      label: "Net revenue retention (NRR)",
      expression: "(start + expansion − contraction − churned) ÷ start × 100",
      example: "(€60,000 + €4,000 − €1,500 − €5,000) ÷ €60,000 = 95.83%",
    },
    {
      label: "Gross revenue retention (GRR)",
      expression: "(start − contraction − churned) ÷ start × 100",
      example: "(€60,000 − €1,500 − €5,000) ÷ €60,000 = 89.17%",
    },
    {
      label: "Monthly churn over a year",
      expression: "1 − (1 − monthly churn)¹²",
      example: "1 − (1 − 0.02)¹² = 21.53%",
    },
    {
      label: "Client lifetime value (LTV)",
      expression: "revenue per client per month × gross margin ÷ monthly churn",
      example: "€1,500 × 60% ÷ 2% = €45,000 gross profit over 50 months",
    },
  ],
  assumptions: [
    "Clients and revenue are counted for the same period (for example one month or one quarter). New clients won during the period are left out of retention, so growth does not hide churn.",
    "Revenue figures are recurring revenue (retainers, subscriptions, managed-service contracts), not one-off project fees.",
    "Expansion is extra recurring revenue from existing clients; contraction is a reduction from clients who stayed; churned revenue is what clients who left were paying.",
    "Lifetime value assumes the churn rate stays constant. It is an estimate for planning, not a forecast for a single client.",
  ],
  guidance: [
    {
      heading: "Client churn and revenue churn tell different stories",
      paragraphs: [
        "Client (logo) churn counts how many clients left. Revenue churn weighs each loss by what the client paid. Losing two small clients and keeping your largest one can look bad in client churn and fine in revenue churn, and the other way round.",
        "Track both. Client churn shows how well you keep relationships; revenue churn and NRR show what that means for the business. An NRR above 100% means growth from existing clients outweighed everything you lost.",
      ],
    },
    {
      heading: "What is a good churn rate?",
      paragraphs: [
        "There is no single benchmark that fits every business. Churn depends on contract length, client size and how essential the service is. A managed IT contract with a one-year term behaves differently from a month-to-month marketing retainer.",
        "The most useful comparison is your own trend: calculate the same rate the same way every month or quarter, and look at which clients left and why. A rising churn rate is a signal to look closer before renewals come up.",
      ],
    },
    {
      heading: "Spotting churn before it shows up in the numbers",
      paragraphs: [
        "A churn rate is a lagging number: by the time it moves, the clients are already gone. The earlier signals are in day-to-day delivery: slower replies, missed SLAs, open incidents, fewer meetings, a new contact on the client side.",
        "Keeping those signals per client in one place, for example as a client health score, lets you act while there is still time to fix the relationship.",
      ],
    },
  ],
  faq: [
    {
      question: "How do you calculate client churn rate?",
      answer:
        "Divide the number of clients lost during a period by the number of clients at the start of that period and multiply by 100. Losing 4 of 40 clients in a quarter is a 10% quarterly churn rate.",
    },
    {
      question: "How do you calculate client retention rate?",
      answer:
        "Subtract the new clients won during the period from the clients at the end, divide by the clients at the start and multiply by 100. With 40 clients at the start, 6 new and 42 at the end: (42 − 6) ÷ 40 × 100 = 90%.",
    },
    {
      question: "What is the difference between churn rate and retention rate?",
      answer:
        "They describe the same clients from two sides. Retention is the share of starting clients you kept, churn the share you lost, so for the same period they add up to 100%.",
    },
    {
      question: "How do you convert a monthly churn rate to an annual churn rate?",
      answer:
        "Compound it rather than multiplying by 12: annual churn = 1 − (1 − monthly churn)¹². A 2% monthly churn rate is about 21.5% a year, not 24%.",
    },
    {
      question: "What is net revenue retention (NRR)?",
      answer:
        "NRR is recurring revenue at the end of a period from the clients you had at the start, including upgrades and minus downgrades and lost clients, divided by the starting revenue. Above 100% means existing clients grew faster than you lost revenue.",
    },
    {
      question: "How do you calculate client lifetime value?",
      answer:
        "Multiply the average monthly revenue per client by your gross margin and divide by the monthly churn rate. At €1,500 a month, a 60% margin and 2% monthly churn, an average client brings about €45,000 in gross profit over 50 months.",
    },
    {
      question: "How long does an average client stay?",
      answer:
        "On average about 1 ÷ churn rate periods. At 2% monthly churn the average client stays 50 months; at 5% it is 20 months.",
    },
  ],
  relatedLinks: [
    { label: "13 client churn warning signs", href: GUIDE_ROUTES.clientChurnWarningSigns },
    { label: "12 client retention strategies", href: GUIDE_ROUTES.clientRetentionStrategies },
    { label: "Customer health score guide", href: GUIDE_ROUTES.customerHealthScore },
    { label: "Customer health score template", href: TEMPLATE_ROUTES.customerHealthScore },
    { label: "Client profitability analysis", href: GUIDE_ROUTES.clientProfitabilityAnalysis },
    { label: "Client health scores in Auroranexis", href: SOLUTION_ROUTES.customerHealthScore },
    { label: "SLA & uptime calculator", href: MARKETING_ROUTES.slaCalculator },
  ],
  citation: {
    anchor: "Churn rate, retention & LTV calculator",
    credit: "by Auroranexis",
  },
};

export const BILLABLE_HOURS_CALCULATOR_PAGE: ToolPageContent = {
  path: MARKETING_ROUTES.billableHoursCalculator,
  title: "Billable hours, utilization & retainer rate calculator",
  seoTitle: "Billable Hours & Utilization Calculator",
  metaDescription:
    "Free calculator for agencies, MSPs and consultancies: utilization rate, billable hours per year, revenue capacity, and the real hourly rate of a retainer.",
  description:
    "Work out your utilization rate, how many billable hours a person or team really has in a year, what that capacity is worth, and what hourly rate a monthly retainer actually pays once you count the hours spent.",
  intro:
    "A 40-hour week does not mean 2,080 billable hours a year. After holidays, meetings, sales and admin, a full-time person at 75% utilization bills about 1,380 hours. And a €3,000 retainer that takes 40 hours a month pays €75 an hour, whatever the rate card says. Enter your own numbers below.",
  formula: [
    {
      label: "Utilization rate",
      expression: "billable hours ÷ hours worked × 100",
      example: "30 h ÷ 40 h × 100 = 75%",
    },
    {
      label: "Available hours per year",
      expression: "(52 − weeks off) × hours per week",
      example: "(52 − 6) × 40 h = 1,840 h",
    },
    {
      label: "Billable hours per year",
      expression: "available hours × target utilization",
      example: "1,840 h × 75% = 1,380 h (30 h a week)",
    },
    {
      label: "Revenue capacity",
      expression: "billable hours × hourly rate",
      example: "1,380 h × €95 = €131,100",
    },
    {
      label: "Effective hourly rate of a retainer",
      expression: "monthly fee ÷ hours spent",
      example: "€3,000 ÷ 40 h = €75 per hour",
    },
    {
      label: "Retainer margin",
      expression: "(fee − hours × cost per hour) ÷ fee × 100",
      example: "(€3,000 − 40 h × €45) ÷ €3,000 = 40%",
    },
  ],
  assumptions: [
    "A year has 52 weeks. Weeks off covers public holidays, vacation and expected sick leave together; 6 weeks is a common starting point in Europe.",
    "Hours worked are all paid working hours, including internal meetings, sales, training and admin. Billable hours are the hours you can charge to a client or attribute to a client's retainer.",
    "Cost per hour should be fully loaded: salary, employer costs and a share of overheads such as tools, office and management, divided by the hours a person works.",
    "Revenue capacity is the maximum at that rate and utilization. Real revenue also depends on having enough client work to fill the hours.",
  ],
  guidance: [
    {
      heading: "Retainers hide their real hourly rate",
      paragraphs: [
        "A fixed monthly fee feels safe, but the work behind it tends to grow: an extra report here, a quick change there, a meeting that becomes weekly. If nobody compares the hours spent with the fee, a retainer can drift well below your target rate without anyone noticing.",
        "Check the effective rate per client every month or quarter. Where it falls below your target, either agree a new scope, raise the fee at renewal, or plan the work differently.",
      ],
    },
    {
      heading: "What utilization target is realistic?",
      paragraphs: [
        "It depends on the role. Delivery staff who spend most of the day on client work can carry a much higher target than team leads, account managers or founders, who also sell, hire and manage. A single target for everyone usually means some people are overloaded and others are measured against work they are not meant to do.",
        "Set the target per role, track it per person and month, and look at the trend rather than single weeks.",
      ],
    },
    {
      heading: "From hours to client profitability",
      paragraphs: [
        "Utilization tells you how busy the team is; it does not tell you which clients pay for that time. The next step is to compare, per client, the revenue with the hours and costs spent, together with signals such as scope creep, escalations and SLA pressure.",
      ],
    },
  ],
  faq: [
    {
      question: "How do you calculate utilization rate?",
      answer:
        "Divide billable hours by total hours worked in the same period and multiply by 100. Someone who billed 30 of 40 hours in a week has a 75% utilization rate.",
    },
    {
      question: "How many billable hours are there in a year?",
      answer:
        "With a 40-hour week and 6 weeks off for holidays, vacation and sickness, one person has about 1,840 working hours. At 75% utilization that is about 1,380 billable hours, or 30 hours a week.",
    },
    {
      question: "How do you calculate billable hours?",
      answer:
        "Multiply the available working hours in a period by your target utilization. Available hours are the working weeks (52 minus weeks off) times the hours per week.",
    },
    {
      question: "How do you calculate the effective hourly rate of a retainer?",
      answer:
        "Divide the monthly retainer fee by the hours actually spent on that client in the month. A €3,000 retainer that took 40 hours pays €75 per hour.",
    },
    {
      question: "How do you know if a retainer is profitable?",
      answer:
        "Subtract the cost of the hours spent (hours × fully loaded cost per hour) from the fee and divide by the fee. €3,000 minus 40 hours at €45 leaves €1,200, a 40% margin. Compare the result across clients and over time.",
    },
    {
      question: "What is the difference between utilization and productivity?",
      answer:
        "Utilization measures how much working time was billable. It says nothing about the value of that time. A team can be highly utilized on underpriced work and still be unprofitable.",
    },
  ],
  relatedLinks: [
    { label: "Client profitability analysis", href: GUIDE_ROUTES.clientProfitabilityAnalysis },
    { label: "Churn rate & client lifetime value calculator", href: MARKETING_ROUTES.churnCalculator },
    { label: "13 client churn warning signs", href: GUIDE_ROUTES.clientChurnWarningSigns },
    { label: "Operations for marketing agencies", href: USE_CASE_ROUTES.marketingAgencies },
    { label: "Operations for MSPs", href: USE_CASE_ROUTES.msps },
    { label: "SLA & uptime calculator", href: MARKETING_ROUTES.slaCalculator },
  ],
  citation: {
    anchor: "Billable hours & utilization calculator",
    credit: "by Auroranexis",
  },
};

export const MSP_PRICING_CALCULATOR_PAGE: ToolPageContent = {
  path: MARKETING_ROUTES.mspPricingCalculator,
  title: "MSP pricing calculator: per-user price, margin and markup",
  seoTitle: "MSP Pricing Calculator: Per User & Margin",
  metaDescription:
    "Free MSP pricing calculator: build your per-user or per-device price from support hours, tools and overhead, hit a target margin and check client quotes.",
  description:
    "Work out what one user (or device) really costs you to support each month, the price that gives your target margin, and what a client agreement is worth, without mixing up margin and markup.",
  intro:
    "Most managed service providers price per user or per device. The price only works if it covers three things: the technician time a user needs, the licences and tools you pay for per user, and a fair share of your overheads. Enter your own costs below. The calculator gives the per-user price for the margin you want and shows how far a 40% markup falls short of a 40% margin.",
  formula: [
    {
      label: "Cost per user per month",
      expression: "support hours × loaded hourly cost + tools + overhead",
      example: "0.75 h × €45 + €18 + €12 = €63.75",
    },
    {
      label: "Price at target margin",
      expression: "cost ÷ (1 − margin)",
      example: "€63.75 ÷ (1 − 0.40) = €106.25 per user",
    },
    {
      label: "Margin of a price",
      expression: "(price − cost) ÷ price × 100",
      example: "(€85 − €63.75) ÷ €85 = 25%",
    },
    {
      label: "Markup is not margin",
      expression: "margin = markup ÷ (1 + markup)",
      example: "€63.75 + 40% markup = €89.25, a margin of only 28.57%",
    },
    {
      label: "Client agreement",
      expression: "users × price per user (+ fixed fees)",
      example: "25 users × €106.25 = €2,656.25 a month, €1,062.50 gross profit",
    },
  ],
  assumptions: [
    "Support hours are the average technician time one user needs per month: tickets, maintenance, patching, onboarding and offboarding, and proactive work. Take them from your PSA or ticket history where you can.",
    "Loaded hourly cost is a technician's salary plus employer costs, divided by the hours they actually work, not just billable hours.",
    "Tool cost is everything you pay per user or device: RMM, PSA seat share, endpoint security, backup, email security and similar licences.",
    "Overhead per user is a share of costs that do not scale directly with users, such as management, sales, office and insurance, divided by the users you support.",
    "Prices are excluding VAT. Projects, hardware and one-off work are priced separately.",
  ],
  guidance: [
    {
      heading: "Per user or per device?",
      paragraphs: [
        "Per-user pricing follows how clients think: people, not machines. It stays simple when users have several devices and makes growth easy to price. Per-device pricing fits clients with shared machines, servers and network gear, or where the device count drives your tool costs.",
        "Many MSPs combine both: a per-user price for the people and a per-device price for servers and network devices. The calculator works the same way for either unit.",
      ],
    },
    {
      heading: "The margin and markup mistake",
      paragraphs: [
        "Adding 40% to your cost does not give you a 40% margin. A 40% markup on €63.75 is €89.25, which leaves a margin of 28.57%. To keep 40% of the price as gross profit you need a markup of about 66.7%.",
        "Decide in margin terms, because that is how profit and loss reports show it, and convert to a price with cost ÷ (1 − margin).",
      ],
    },
    {
      heading: "Keep the price honest after the contract is signed",
      paragraphs: [
        "A per-user price is set once but the effort behind it moves every month. One client starts raising twice the tickets, another adds devices without telling you, and a third needs more security tools. Compare the actual hours and costs per client with the price at least every quarter, and adjust at renewal with the numbers in hand.",
      ],
    },
  ],
  faq: [
    {
      question: "How do you price managed IT services?",
      answer:
        "Start from your cost per user or device per month: technician time, tools and licences, and a share of overheads. Then set the price that leaves your target margin with price = cost ÷ (1 − margin). At €63.75 cost and a 40% target margin the price is €106.25 per user.",
    },
    {
      question: "How much should an MSP charge per user?",
      answer:
        "There is no single right number: it depends on what is included, the support time your clients need, your tool stack and your region. Work out your own cost per user first, then choose the margin you need. A price copied from a competitor can be loss-making if your costs are higher.",
    },
    {
      question: "What is the difference between margin and markup?",
      answer:
        "Markup is profit as a share of cost; margin is profit as a share of price. The same euro of profit is a bigger markup than margin: a 40% markup gives a 28.57% margin, and a 40% margin needs a 66.7% markup.",
    },
    {
      question: "What should be included in the cost per user?",
      answer:
        "Average technician hours per user per month at a fully loaded hourly cost, every per-user licence and tool (RMM, PSA, security, backup, email protection), and a share of overheads such as management, sales and office costs.",
    },
    {
      question: "Should MSPs charge per user or per device?",
      answer:
        "Per user is simpler and matches how clients think about their team. Per device fits shared machines and infrastructure. Many providers charge per user for people and add a per-device price for servers and network equipment.",
    },
    {
      question: "How often should an MSP review its prices?",
      answer:
        "Check the real hours and tool costs per client at least quarterly and review the price at each renewal. Clients change over time, and a price that was profitable at signing can drift below your target margin.",
    },
  ],
  relatedLinks: [
    { label: "Client operations for MSPs", href: USE_CASE_ROUTES.msps },
    { label: "MSP pricing models guide", href: GUIDE_ROUTES.mspPricingModels },
    { label: "Billable hours & retainer rate calculator", href: MARKETING_ROUTES.billableHoursCalculator },
    { label: "Client profitability analysis", href: GUIDE_ROUTES.clientProfitabilityAnalysis },
    { label: "SLA & uptime calculator", href: MARKETING_ROUTES.slaCalculator },
    { label: "Churn rate & client lifetime value calculator", href: MARKETING_ROUTES.churnCalculator },
  ],
  citation: {
    anchor: "MSP pricing calculator",
    credit: "by Auroranexis",
  },
};

/** All free calculators, in the order the /tools hub and /resources list them. */
export const FREE_TOOLS: ReadonlyArray<{ page: ToolPageContent; summary: string }> = [
  {
    page: MSP_PRICING_CALCULATOR_PAGE,
    summary: "Per-user or per-device cost, the price for your target margin, and why a 40% markup is not a 40% margin.",
  },
  {
    page: CHURN_CALCULATOR_PAGE,
    summary: "Client retention and churn, NRR and GRR, monthly churn over a year, and client lifetime value.",
  },
  {
    page: BILLABLE_HOURS_CALCULATOR_PAGE,
    summary: "Utilization rate, billable hours per year, revenue capacity, and the real hourly rate of a retainer.",
  },
  {
    page: SLA_CALCULATOR_PAGE,
    summary: "Allowed downtime for any SLA percentage, achieved uptime from real outages, and combined SLAs.",
  },
];

export const TOOLS_HUB = {
  path: MARKETING_ROUTES.tools,
  title: "Free calculators for agencies, MSPs and service businesses",
  seoTitle: "Free Calculators for Agencies & MSPs",
  metaDescription:
    "Free calculators for agencies and MSPs: MSP pricing and margin, client churn and lifetime value, billable hours and utilization, SLA uptime. No sign-up.",
  description:
    "Small, free tools for the numbers service businesses work with every month: pricing, retention, utilization and SLAs. Every formula is shown on the page, no sign-up is needed and the numbers you enter are not saved.",
} as const;
