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
  seoTitle: "Churn Rate, Retention & LTV Calculator",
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
