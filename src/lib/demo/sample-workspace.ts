/**
 * Sample workspace for the public live demo (/demo). Everything here is invented example data:
 * no real clients, people or figures. The page says so next to every view.
 *
 * Kept pure (no React, no I/O) so the numbers shown on the page can be tested.
 */
import { HEALTH_STATUS_LABELS, scoreToHealthStatus, type HealthStatus } from "@/lib/health/types";

export type DemoSegment = "agency" | "msp" | "recruitment";

export const DEMO_SEGMENT_LABELS: Record<DemoSegment, string> = {
  agency: "Marketing agency",
  msp: "MSP / IT services",
  recruitment: "Recruitment",
};

export type DemoSignal = {
  /** Points taken off the starting score of 100. */
  points: number;
  reason: string;
};

export type DemoIncident = {
  title: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "Open" | "In progress" | "Resolved";
  /** Minutes until first response, or null while nobody has responded. */
  respondedAfterMinutes: number | null;
  targetMinutes: number;
};

export type DemoClient = {
  id: string;
  name: string;
  segment: DemoSegment;
  owner: string;
  monthlyRevenue: number;
  /** Share of tickets/tasks answered within the agreed response time, last 30 days. */
  slaWithinTargetPercent: number;
  nextReportDue: string;
  reportOverdueDays: number;
  signals: readonly DemoSignal[];
  incidents: readonly DemoIncident[];
  risks: readonly string[];
  lastUpdate: string;
};

export const DEMO_TODAY_LABEL = "Monday, 9:00";

export const DEMO_CLIENTS: readonly DemoClient[] = [
  {
    id: "northwind-dental",
    name: "Northwind Dental Group",
    segment: "agency",
    owner: "Lena (Account lead)",
    monthlyRevenue: 4200,
    slaWithinTargetPercent: 71,
    nextReportDue: "Overdue",
    reportOverdueDays: 6,
    signals: [
      { points: 20, reason: "Monthly report is 6 days overdue" },
      { points: 15, reason: "Leads down 28% for two months in a row" },
      { points: 10, reason: "Client contact skipped the last two check-ins" },
    ],
    incidents: [
      { title: "Landing page form not sending leads", severity: "High", status: "In progress", respondedAfterMinutes: 95, targetMinutes: 60 },
    ],
    risks: ["Contract renewal in 7 weeks", "New marketing director started last month"],
    lastUpdate: "12 days ago",
  },
  {
    id: "harbor-logistics",
    name: "Harbor Logistics",
    segment: "msp",
    owner: "Tom (Service manager)",
    monthlyRevenue: 6800,
    slaWithinTargetPercent: 82,
    nextReportDue: "Friday",
    reportOverdueDays: 0,
    signals: [
      { points: 25, reason: "Critical incident open for 3 hours" },
      { points: 10, reason: "Two responses outside the 1-hour target this week" },
      { points: 5, reason: "Backup check failed once in the last 7 days" },
    ],
    incidents: [
      { title: "Warehouse scanners offline at site 2", severity: "Critical", status: "Open", respondedAfterMinutes: 22, targetMinutes: 30 },
      { title: "VPN drops for remote staff", severity: "Medium", status: "In progress", respondedAfterMinutes: 140, targetMinutes: 120 },
    ],
    risks: ["Firewall end of support in Q2"],
    lastUpdate: "Today",
  },
  {
    id: "brightpath-recruiting",
    name: "Brightpath Health (hiring client)",
    segment: "recruitment",
    owner: "Sara (Delivery lead)",
    monthlyRevenue: 3500,
    slaWithinTargetPercent: 88,
    nextReportDue: "Wednesday",
    reportOverdueDays: 0,
    signals: [
      { points: 15, reason: "3 of 8 open roles have had no shortlist for 3 weeks" },
      { points: 10, reason: "Hiring manager asked for a status update twice" },
    ],
    incidents: [],
    risks: ["Two roles at risk of going to another agency"],
    lastUpdate: "4 days ago",
  },
  {
    id: "alder-finance",
    name: "Alder & Co. Finance",
    segment: "msp",
    owner: "Tom (Service manager)",
    monthlyRevenue: 5200,
    slaWithinTargetPercent: 96,
    nextReportDue: "Next week",
    reportOverdueDays: 0,
    signals: [{ points: 10, reason: "Patch window moved twice at the client's request" }],
    incidents: [
      { title: "Printer queue stuck in accounts", severity: "Low", status: "Resolved", respondedAfterMinutes: 35, targetMinutes: 240 },
    ],
    risks: [],
    lastUpdate: "Yesterday",
  },
  {
    id: "lumen-outdoor",
    name: "Lumen Outdoor",
    segment: "agency",
    owner: "Lena (Account lead)",
    monthlyRevenue: 2900,
    slaWithinTargetPercent: 97,
    nextReportDue: "Thursday",
    reportOverdueDays: 0,
    signals: [{ points: 5, reason: "Ad spend slightly above plan this month" }],
    incidents: [],
    risks: [],
    lastUpdate: "Yesterday",
  },
  {
    id: "keystone-retail",
    name: "Keystone Retail (hiring client)",
    segment: "recruitment",
    owner: "Sara (Delivery lead)",
    monthlyRevenue: 4100,
    slaWithinTargetPercent: 99,
    nextReportDue: "Friday",
    reportOverdueDays: 0,
    signals: [],
    incidents: [],
    risks: [],
    lastUpdate: "Today",
  },
] as const;

export function demoHealthScore(client: DemoClient): number {
  const lost = client.signals.reduce((sum, signal) => sum + signal.points, 0);
  return Math.max(0, Math.min(100, 100 - lost));
}

export function demoHealthStatus(client: DemoClient): HealthStatus {
  return scoreToHealthStatus(demoHealthScore(client));
}

export function demoHealthLabel(client: DemoClient): string {
  return HEALTH_STATUS_LABELS[demoHealthStatus(client)];
}

export function needsAttention(client: DemoClient): boolean {
  const status = demoHealthStatus(client);
  return status === "watch" || status === "critical";
}

/** Lowest health first; ties broken by revenue (more revenue first). */
export function sortByPriority(clients: readonly DemoClient[]): DemoClient[] {
  return [...clients].sort(
    (a, b) => demoHealthScore(a) - demoHealthScore(b) || b.monthlyRevenue - a.monthlyRevenue,
  );
}

export function filterBySegment(clients: readonly DemoClient[], segment: DemoSegment | "all"): DemoClient[] {
  return segment === "all" ? [...clients] : clients.filter((client) => client.segment === segment);
}

export type DemoSummary = {
  clients: number;
  needAttention: number;
  openCriticalIncidents: number;
  overdueReports: number;
  /** Monthly revenue of clients that need attention. */
  revenueAtRisk: number;
  /** Average of the clients' SLA-within-target percentages, rounded. */
  averageSlaPercent: number;
};

export function summarize(clients: readonly DemoClient[]): DemoSummary {
  const attention = clients.filter(needsAttention);
  return {
    clients: clients.length,
    needAttention: attention.length,
    openCriticalIncidents: clients
      .flatMap((client) => client.incidents)
      .filter((incident) => incident.severity === "Critical" && incident.status !== "Resolved").length,
    overdueReports: clients.filter((client) => client.reportOverdueDays > 0).length,
    revenueAtRisk: attention.reduce((sum, client) => sum + client.monthlyRevenue, 0),
    averageSlaPercent:
      clients.length === 0
        ? 0
        : Math.round(clients.reduce((sum, client) => sum + client.slaWithinTargetPercent, 0) / clients.length),
  };
}

export function incidentWithinTarget(incident: DemoIncident): boolean | null {
  if (incident.respondedAfterMinutes === null) {
    return null;
  }
  return incident.respondedAfterMinutes <= incident.targetMinutes;
}

/** The short client update the demo "drafts" — plain text, built only from the sample data. */
export function draftClientUpdate(client: DemoClient): string {
  const score = demoHealthScore(client);
  const open = client.incidents.filter((incident) => incident.status !== "Resolved");
  const lines = [
    `Hi ${client.name.replace(/ \(.*\)$/, "")} team,`,
    "",
    "Here is your update for this week:",
    `- Service levels: ${client.slaWithinTargetPercent}% of requests were answered within the agreed time (last 30 days).`,
    open.length === 0
      ? "- Incidents: nothing open right now."
      : `- Incidents: ${open.length} open — ${open.map((incident) => `${incident.title} (${incident.status.toLowerCase()})`).join("; ")}.`,
    client.risks.length === 0 ? "- Risks: none we are tracking." : `- What we are watching: ${client.risks.join("; ")}.`,
    `- Next report: ${client.nextReportDue === "Overdue" ? "coming this week" : client.nextReportDue}.`,
    "",
    score < 70
      ? "We know a few things need attention. We will follow up on each point above before Friday."
      : "Everything is on track. Reply to this message if anything changes on your side.",
    "",
    `${client.owner.split(" ")[0]}`,
  ];
  return lines.join("\n");
}

export function formatEuro(amount: number): string {
  return `€${amount.toLocaleString("en-GB")}`;
}
