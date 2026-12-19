"use client";

import { useId, useMemo, useState } from "react";
import {
  averageLifetimePeriods,
  clientLifetimeValue,
  clientRetention,
  compoundChurn,
  formatMoney,
  formatMonths,
  formatRate,
  revenueRetention,
} from "@/lib/tools/churn-calculator";
import { cn } from "@/lib/utils/cn";
import { focusRing } from "@/lib/ui/tokens";

const inputClass = cn(
  "w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white",
  "placeholder:text-primary-foreground/40",
  focusRing,
);
const labelClass = "mb-1 block text-xs font-medium uppercase tracking-wide text-primary-foreground/70";
const cardClass = "rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6";

function parseNumber(raw: string): number {
  const cleaned = raw.replace(/[\s€$£]/g, "").replace(/,(?=\d{3}(\D|$))/g, "").replace(",", ".");
  return cleaned === "" ? Number.NaN : Number(cleaned);
}

function safe<T>(fn: () => T): { value: T; error: null } | { value: null; error: string } {
  try {
    return { value: fn(), error: null };
  } catch (error) {
    return { value: null, error: error instanceof Error ? error.message : "Check the numbers" };
  }
}

function Field({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className={labelClass}>{label}</span>
      <input id={id} inputMode="decimal" className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl border border-white/10 p-3">
      <dt className="text-xs text-primary-foreground/65">{label}</dt>
      <dd className="mt-1 text-xl font-semibold text-white">{value}</dd>
      {hint ? <dd className="text-xs text-primary-foreground/65">{hint}</dd> : null}
    </div>
  );
}

function ErrorText({ message }: { message: string }) {
  return (
    <p className="mt-4 text-sm text-amber-300" role="alert">
      {message}.
    </p>
  );
}

function ClientChurn() {
  const id = useId();
  const [start, setStart] = useState("40");
  const [added, setAdded] = useState("6");
  const [end, setEnd] = useState("42");
  const result = useMemo(
    () => safe(() => clientRetention(parseNumber(start), parseNumber(added), parseNumber(end))),
    [start, added, end],
  );

  return (
    <section className={cardClass} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-lg font-semibold text-white">
        1. Client retention and churn rate
      </h2>
      <p className="mt-2 text-sm text-primary-foreground/75">Count clients for one period, such as a month or a quarter.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Field id={`${id}-s`} label="Clients at the start" value={start} onChange={setStart} />
        <Field id={`${id}-n`} label="New clients won" value={added} onChange={setAdded} />
        <Field id={`${id}-e`} label="Clients at the end" value={end} onChange={setEnd} />
      </div>
      {result.value ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-4" aria-live="polite">
          <Stat label="Retention rate" value={formatRate(result.value.retentionRate)} />
          <Stat label="Churn rate" value={formatRate(result.value.churnRate)} />
          <Stat label="Clients kept" value={String(result.value.retained)} />
          <Stat label="Clients lost" value={String(result.value.lost)} />
        </dl>
      ) : (
        <ErrorText message={result.error ?? "Check the numbers"} />
      )}
    </section>
  );
}

function RevenueRetention() {
  const id = useId();
  const [startingRevenue, setStartingRevenue] = useState("60000");
  const [expansion, setExpansion] = useState("4000");
  const [contraction, setContraction] = useState("1500");
  const [churned, setChurned] = useState("5000");
  const result = useMemo(
    () =>
      safe(() =>
        revenueRetention({
          startingRevenue: parseNumber(startingRevenue),
          expansion: parseNumber(expansion || "0"),
          contraction: parseNumber(contraction || "0"),
          churned: parseNumber(churned || "0"),
        }),
      ),
    [startingRevenue, expansion, contraction, churned],
  );

  return (
    <section className={cardClass} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-lg font-semibold text-white">
        2. Revenue churn, NRR and GRR
      </h2>
      <p className="mt-2 text-sm text-primary-foreground/75">
        Recurring revenue (retainers, subscriptions, managed-service fees) from the clients you had at the start.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-4">
        <Field id={`${id}-r`} label="Revenue at the start" value={startingRevenue} onChange={setStartingRevenue} />
        <Field id={`${id}-x`} label="Expansion (upgrades)" value={expansion} onChange={setExpansion} />
        <Field id={`${id}-c`} label="Contraction (downgrades)" value={contraction} onChange={setContraction} />
        <Field id={`${id}-l`} label="Revenue of lost clients" value={churned} onChange={setChurned} />
      </div>
      {result.value ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-4" aria-live="polite">
          <Stat
            label="Net revenue retention"
            value={formatRate(result.value.netRevenueRetention)}
            hint={result.value.netRevenueRetention >= 100 ? "Existing clients grew" : "Existing clients shrank"}
          />
          <Stat label="Gross revenue retention" value={formatRate(result.value.grossRevenueRetention)} />
          <Stat label="Gross revenue churn" value={formatRate(result.value.grossRevenueChurn)} />
          <Stat label="Revenue at the end" value={formatMoney(result.value.endingRevenue)} hint="From starting clients" />
        </dl>
      ) : (
        <ErrorText message={result.error ?? "Check the numbers"} />
      )}
    </section>
  );
}

function AnnualChurn() {
  const id = useId();
  const [monthly, setMonthly] = useState("2");
  const result = useMemo(
    () =>
      safe(() => {
        const rate = parseNumber(monthly);
        return { annual: compoundChurn(rate, 12), lifetime: averageLifetimePeriods(rate) };
      }),
    [monthly],
  );

  return (
    <section className={cardClass} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-lg font-semibold text-white">
        3. Monthly churn over a year
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,14rem)_1fr]">
        <Field id={`${id}-m`} label="Monthly churn rate (%)" value={monthly} onChange={setMonthly} />
      </div>
      {result.value ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
          <Stat label="Churn over 12 months" value={formatRate(result.value.annual)} />
          <Stat label="Clients still with you after a year" value={formatRate(100 - result.value.annual)} />
          <Stat label="Average client lifetime" value={formatMonths(result.value.lifetime)} />
        </dl>
      ) : (
        <ErrorText message={result.error ?? "Check the numbers"} />
      )}
    </section>
  );
}

function LifetimeValue() {
  const id = useId();
  const [revenue, setRevenue] = useState("1500");
  const [margin, setMargin] = useState("60");
  const [churn, setChurn] = useState("2");
  const result = useMemo(
    () =>
      safe(() =>
        clientLifetimeValue({
          monthlyRevenuePerClient: parseNumber(revenue),
          grossMarginPercent: parseNumber(margin),
          monthlyChurnPercent: parseNumber(churn),
        }),
      ),
    [revenue, margin, churn],
  );

  return (
    <section className={cardClass} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-lg font-semibold text-white">
        4. Client lifetime value (LTV)
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Field id={`${id}-v`} label="Revenue per client per month" value={revenue} onChange={setRevenue} />
        <Field id={`${id}-g`} label="Gross margin (%)" value={margin} onChange={setMargin} />
        <Field id={`${id}-c`} label="Monthly churn rate (%)" value={churn} onChange={setChurn} />
      </div>
      {result.value ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
          <Stat label="Lifetime value (gross profit)" value={formatMoney(result.value.lifetimeGrossProfit)} />
          <Stat label="Lifetime revenue" value={formatMoney(result.value.lifetimeRevenue)} />
          <Stat label="Average lifetime" value={formatMonths(result.value.lifetimeMonths)} />
        </dl>
      ) : (
        <ErrorText message={result.error ?? "Check the numbers"} />
      )}
    </section>
  );
}

export function ChurnCalculator() {
  return (
    <div className="grid gap-5">
      <ClientChurn />
      <RevenueRetention />
      <AnnualChurn />
      <LifetimeValue />
    </div>
  );
}
