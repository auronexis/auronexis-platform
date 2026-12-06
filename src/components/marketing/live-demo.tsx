"use client";

import { useId, useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  ShieldAlert,
  Users,
} from "lucide-react";
import {
  DEMO_CLIENTS,
  DEMO_SEGMENT_LABELS,
  DEMO_TODAY_LABEL,
  type DemoClient,
  type DemoSegment,
  demoHealthLabel,
  demoHealthScore,
  demoHealthStatus,
  draftClientUpdate,
  filterBySegment,
  formatEuro,
  incidentWithinTarget,
  sortByPriority,
  summarize,
} from "@/lib/demo/sample-workspace";
import { cn } from "@/lib/utils/cn";
import { focusRing } from "@/lib/ui/tokens";

const cardClass = "rounded-2xl border border-white/10 bg-white/[0.03]";
const chipBase = cn(
  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
  focusRing,
);

const statusTone = {
  excellent: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  healthy: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  watch: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  critical: "text-rose-300 border-rose-400/30 bg-rose-400/10",
} as const;

const severityTone = {
  Critical: "text-rose-300",
  High: "text-rose-200",
  Medium: "text-amber-200",
  Low: "text-primary-foreground/70",
} as const;

function Metric({
  icon: IconComponent,
  label,
  value,
  tone = "default",
}: {
  icon: typeof Users;
  label: string;
  value: string;
  tone?: "default" | "warning" | "danger";
}) {
  return (
    <div className={cn(cardClass, "p-4")}>
      <IconComponent
        aria-hidden
        className={cn(
          "h-4 w-4",
          tone === "danger" ? "text-rose-300" : tone === "warning" ? "text-amber-300" : "text-primary-foreground/70",
        )}
      />
      <p className="mt-3 text-2xl font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-1 text-xs text-primary-foreground/70">{label}</p>
    </div>
  );
}

function HealthBadge({ client }: { client: DemoClient }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-semibold",
        statusTone[demoHealthStatus(client)],
      )}
    >
      {demoHealthScore(client)}
      <span className="font-medium">· {demoHealthLabel(client)}</span>
    </span>
  );
}

function ClientDetail({ client }: { client: DemoClient }) {
  const [draft, setDraft] = useState<string | null>(null);
  const titleId = useId();
  const open = client.incidents.filter((incident) => incident.status !== "Resolved");

  return (
    <section aria-labelledby={titleId} className={cn(cardClass, "p-5")}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id={titleId} className="text-lg font-semibold text-white">
            {client.name}
          </h3>
          <p className="mt-1 text-xs text-primary-foreground/70">
            {DEMO_SEGMENT_LABELS[client.segment]} · Owner: {client.owner} · {formatEuro(client.monthlyRevenue)} / month
          </p>
        </div>
        <HealthBadge client={client} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/70">
            Why this score
          </h4>
          {client.signals.length === 0 ? (
            <p className="mt-2 text-sm text-primary-foreground/80">No warning signals. Starts at 100 and nothing was taken off.</p>
          ) : (
            <ul className="mt-2 space-y-1.5 text-sm text-primary-foreground/85">
              <li className="text-primary-foreground/60">Starts at 100</li>
              {client.signals.map((signal) => (
                <li key={signal.reason} className="flex gap-2">
                  <span className="w-10 shrink-0 font-mono text-rose-200">−{signal.points}</span>
                  <span>{signal.reason}</span>
                </li>
              ))}
            </ul>
          )}

          <h4 className="mt-5 text-xs font-semibold uppercase tracking-wide text-primary-foreground/70">
            Service levels
          </h4>
          <p className="mt-2 text-sm text-primary-foreground/85">
            <span className="font-semibold text-white">{client.slaWithinTargetPercent}%</span> answered within the agreed
            response time (last 30 days)
          </p>
          <div
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10"
            role="img"
            aria-label={`${client.slaWithinTargetPercent}% within target`}
          >
            <div
              className={cn(
                "h-full rounded-full",
                client.slaWithinTargetPercent >= 95
                  ? "bg-emerald-400"
                  : client.slaWithinTargetPercent >= 85
                    ? "bg-amber-400"
                    : "bg-rose-400",
              )}
              style={{ width: `${client.slaWithinTargetPercent}%` }}
            />
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/70">
            Incidents
          </h4>
          {client.incidents.length === 0 ? (
            <p className="mt-2 text-sm text-primary-foreground/80">No incidents in the last 30 days.</p>
          ) : (
            <ul className="mt-2 space-y-2 text-sm">
              {client.incidents.map((incident) => {
                const within = incidentWithinTarget(incident);
                return (
                  <li key={incident.title} className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
                    <p className="text-primary-foreground/90">{incident.title}</p>
                    <p className="mt-0.5 text-xs text-primary-foreground/65">
                      <span className={severityTone[incident.severity]}>{incident.severity}</span> · {incident.status} ·
                      first response {incident.respondedAfterMinutes ?? "–"} min (target {incident.targetMinutes} min){" "}
                      {within === null ? null : within ? (
                        <span className="text-emerald-300">within target</span>
                      ) : (
                        <span className="text-rose-300">late</span>
                      )}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}

          <h4 className="mt-5 text-xs font-semibold uppercase tracking-wide text-primary-foreground/70">
            Risks & reporting
          </h4>
          <ul className="mt-2 space-y-1 text-sm text-primary-foreground/85">
            {client.risks.length === 0 ? <li>No open risks.</li> : client.risks.map((risk) => <li key={risk}>• {risk}</li>)}
            <li>
              Next client report:{" "}
              <span className={client.reportOverdueDays > 0 ? "font-semibold text-rose-200" : "text-white"}>
                {client.reportOverdueDays > 0 ? `${client.reportOverdueDays} days overdue` : client.nextReportDue}
              </span>
            </li>
            <li className="text-primary-foreground/60">Last update to the client: {client.lastUpdate}</li>
          </ul>
        </div>
      </div>

      <div className="mt-6 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={() => setDraft(draftClientUpdate(client))}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground",
            "hover:opacity-90",
            focusRing,
          )}
        >
          <FileText aria-hidden className="h-4 w-4" />
          Draft the client update
        </button>
        <p className="mt-2 text-xs text-primary-foreground/60">
          {open.length > 0 ? `${open.length} open incident${open.length === 1 ? "" : "s"} included. ` : null}
          Built from the data above — in your workspace you review and edit before anything is sent.
        </p>
        {draft ? (
          <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-white/10 bg-black/20 p-4 font-sans text-sm leading-relaxed text-primary-foreground/90">
            {draft}
          </pre>
        ) : null}
      </div>
    </section>
  );
}

export function LiveDemo() {
  const [segment, setSegment] = useState<DemoSegment | "all">("all");
  const clients = useMemo(() => sortByPriority(filterBySegment(DEMO_CLIENTS, segment)), [segment]);
  const [selectedId, setSelectedId] = useState<string>(sortByPriority(DEMO_CLIENTS)[0].id);
  const selected = clients.find((client) => client.id === selectedId) ?? clients[0];
  const summary = summarize(clients);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-primary-foreground/80">
          <span className="font-semibold text-white">{DEMO_TODAY_LABEL}</span> — the morning view of a sample workspace.
          <span className="ml-2 rounded-full border border-white/15 px-2 py-0.5 text-[11px] uppercase tracking-wide text-primary-foreground/70">
            Sample data
          </span>
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter clients by type">
          {(["all", "agency", "msp", "recruitment"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={segment === value}
              onClick={() => setSegment(value)}
              className={cn(
                chipBase,
                segment === value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-white/15 text-primary-foreground/80 hover:border-white/30",
              )}
            >
              {value === "all" ? "All clients" : DEMO_SEGMENT_LABELS[value]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <Metric icon={Users} label="Need attention" value={`${summary.needAttention} of ${summary.clients}`} tone={summary.needAttention > 0 ? "warning" : "default"} />
        <Metric icon={ShieldAlert} label="Open critical incidents" value={String(summary.openCriticalIncidents)} tone={summary.openCriticalIncidents > 0 ? "danger" : "default"} />
        <Metric icon={Clock} label="Within response target" value={`${summary.averageSlaPercent}%`} />
        <Metric icon={FileText} label="Reports overdue" value={String(summary.overdueReports)} tone={summary.overdueReports > 0 ? "danger" : "default"} />
        <Metric icon={AlertTriangle} label="Monthly revenue at risk" value={formatEuro(summary.revenueAtRisk)} tone={summary.revenueAtRisk > 0 ? "warning" : "default"} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,20rem)_1fr]">
        <section className={cn(cardClass, "p-3")} aria-label="Clients, highest priority first">
          <p className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground/70">
            Highest priority first
          </p>
          <ul className="space-y-1">
            {clients.map((client) => (
              <li key={client.id}>
                <button
                  type="button"
                  aria-current={client.id === selected?.id ? "true" : undefined}
                  onClick={() => setSelectedId(client.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left",
                    client.id === selected?.id ? "bg-white/10" : "hover:bg-white/5",
                    focusRing,
                  )}
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-white">{client.name}</span>
                    <span className="block text-xs text-primary-foreground/60">{DEMO_SEGMENT_LABELS[client.segment]}</span>
                  </span>
                  <HealthBadge client={client} />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-1.5 px-2 pb-1 text-[11px] text-primary-foreground/55">
            <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />
            Click a client to see why it is ranked here.
          </p>
        </section>

        {selected ? <ClientDetail key={selected.id} client={selected} /> : null}
      </div>
    </div>
  );
}
