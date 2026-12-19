"use client";

import { useId, useMemo, useState } from "react";
import {
  billableCapacity,
  formatHours,
  retainerEconomics,
  utilizationRate,
} from "@/lib/tools/billable-hours-calculator";
import { formatMoney, formatRate } from "@/lib/tools/churn-calculator";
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

function Field({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block" htmlFor={id}>
      <span className={labelClass}>{label}</span>
      <input id={id} inputMode="decimal" className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Stat({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: "good" | "bad" }) {
  return (
    <div className="rounded-xl border border-white/10 p-3">
      <dt className="text-xs text-primary-foreground/65">{label}</dt>
      <dd className="mt-1 text-xl font-semibold text-white">{value}</dd>
      {hint ? (
        <dd
          className={cn(
            "text-xs",
            tone === "good" ? "text-emerald-300" : tone === "bad" ? "text-rose-300" : "text-primary-foreground/65",
          )}
        >
          {hint}
        </dd>
      ) : null}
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

function Utilization() {
  const id = useId();
  const [billable, setBillable] = useState("30");
  const [worked, setWorked] = useState("40");
  const result = useMemo(() => safe(() => utilizationRate(parseNumber(billable), parseNumber(worked))), [billable, worked]);

  return (
    <section className={cardClass} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-lg font-semibold text-white">
        1. Utilization rate
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Field id={`${id}-b`} label="Billable hours" value={billable} onChange={setBillable} />
        <Field id={`${id}-w`} label="Hours worked" value={worked} onChange={setWorked} />
      </div>
      {result.value !== null ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
          <Stat label="Utilization rate" value={formatRate(result.value, 1)} />
          <Stat label="Non-billable share" value={formatRate(100 - result.value, 1)} />
        </dl>
      ) : (
        <ErrorText message={result.error ?? "Check the numbers"} />
      )}
    </section>
  );
}

function Capacity() {
  const id = useId();
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksOff, setWeeksOff] = useState("6");
  const [target, setTarget] = useState("75");
  const [rate, setRate] = useState("95");
  const [people, setPeople] = useState("1");
  const result = useMemo(
    () =>
      safe(() =>
        billableCapacity({
          hoursPerWeek: parseNumber(hoursPerWeek),
          weeksOff: parseNumber(weeksOff || "0"),
          targetUtilizationPercent: parseNumber(target),
          hourlyRate: parseNumber(rate || "0"),
          people: parseNumber(people),
        }),
      ),
    [hoursPerWeek, weeksOff, target, rate, people],
  );

  return (
    <section className={cardClass} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-lg font-semibold text-white">
        2. Billable hours and revenue capacity per year
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-5">
        <Field id={`${id}-h`} label="Hours per week" value={hoursPerWeek} onChange={setHoursPerWeek} />
        <Field id={`${id}-o`} label="Weeks off per year" value={weeksOff} onChange={setWeeksOff} />
        <Field id={`${id}-t`} label="Target utilization (%)" value={target} onChange={setTarget} />
        <Field id={`${id}-r`} label="Hourly rate" value={rate} onChange={setRate} />
        <Field id={`${id}-p`} label="People" value={people} onChange={setPeople} />
      </div>
      {result.value ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-4" aria-live="polite">
          <Stat label="Available hours" value={formatHours(result.value.availableHours)} />
          <Stat label="Billable hours" value={formatHours(result.value.billableHours)} />
          <Stat label="Billable per person per week" value={`${formatHours(result.value.billableHoursPerWeek)} h`} />
          <Stat label="Revenue capacity" value={formatMoney(result.value.revenueCapacity)} hint="Per year, if the hours are filled" />
        </dl>
      ) : (
        <ErrorText message={result.error ?? "Check the numbers"} />
      )}
    </section>
  );
}

function Retainer() {
  const id = useId();
  const [fee, setFee] = useState("3000");
  const [hours, setHours] = useState("40");
  const [cost, setCost] = useState("45");
  const [target, setTarget] = useState("95");
  const result = useMemo(
    () =>
      safe(() =>
        retainerEconomics({
          monthlyFee: parseNumber(fee),
          hoursSpent: parseNumber(hours),
          costPerHour: parseNumber(cost || "0"),
          targetRate: target.trim() === "" ? undefined : parseNumber(target),
        }),
      ),
    [fee, hours, cost, target],
  );

  const gap = result.value?.gapToTarget ?? null;

  return (
    <section className={cardClass} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-lg font-semibold text-white">
        3. Real hourly rate of a retainer
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-4">
        <Field id={`${id}-f`} label="Monthly retainer fee" value={fee} onChange={setFee} />
        <Field id={`${id}-s`} label="Hours spent per month" value={hours} onChange={setHours} />
        <Field id={`${id}-c`} label="Cost per hour" value={cost} onChange={setCost} />
        <Field id={`${id}-g`} label="Target hourly rate" value={target} onChange={setTarget} />
      </div>
      {result.value ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-4" aria-live="polite">
          <Stat label="Effective hourly rate" value={formatMoney(result.value.effectiveRate)} />
          <Stat
            label="Margin"
            value={formatRate(result.value.margin, 1)}
            tone={result.value.margin >= 0 ? undefined : "bad"}
            hint={result.value.margin >= 0 ? undefined : "The retainer costs more than it earns"}
          />
          <Stat label="Delivery cost" value={formatMoney(result.value.deliveryCost)} />
          {gap !== null && result.value.feeAtTargetRate !== null ? (
            <Stat
              label="Fee at target rate"
              value={formatMoney(result.value.feeAtTargetRate)}
              tone={gap > 0 ? "bad" : "good"}
              hint={gap > 0 ? `${formatMoney(gap)} a month below target` : "At or above target"}
            />
          ) : null}
        </dl>
      ) : (
        <ErrorText message={result.error ?? "Check the numbers"} />
      )}
    </section>
  );
}

export function BillableHoursCalculator() {
  return (
    <div className="grid gap-5">
      <Utilization />
      <Capacity />
      <Retainer />
    </div>
  );
}
