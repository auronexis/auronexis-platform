"use client";

import { useId, useMemo, useState } from "react";
import {
  clientQuote,
  formatPrice,
  marginFromMarkup,
  marginOfPrice,
  markupFromMargin,
  priceAtMargin,
  unitCost,
} from "@/lib/tools/msp-pricing-calculator";
import { formatRate } from "@/lib/tools/churn-calculator";
import { cn } from "@/lib/utils/cn";
import { focusRing } from "@/lib/ui/tokens";

const inputClass = cn(
  "w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white",
  "placeholder:text-primary-foreground/40",
  focusRing,
);
const labelClass = "mb-1 block text-xs font-medium uppercase tracking-wide text-primary-foreground/70";
const cardClass = "rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6";

type Unit = "user" | "device";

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

export function MspPricingCalculator() {
  const id = useId();
  const [unit, setUnit] = useState<Unit>("user");
  const [hours, setHours] = useState("0.75");
  const [hourlyCost, setHourlyCost] = useState("45");
  const [tools, setTools] = useState("18");
  const [overhead, setOverhead] = useState("12");
  const [targetMargin, setTargetMargin] = useState("40");
  const [currentPrice, setCurrentPrice] = useState("85");
  const [markupInput, setMarkupInput] = useState("40");
  const [units, setUnits] = useState("25");
  const [quotePrice, setQuotePrice] = useState("");
  const [fixedFee, setFixedFee] = useState("0");

  const cost = useMemo(
    () =>
      safe(() => {
        const result = unitCost({
          supportHoursPerUnit: parseNumber(hours),
          loadedHourlyCost: parseNumber(hourlyCost),
          toolCostPerUnit: parseNumber(tools || "0"),
          overheadPerUnit: parseNumber(overhead || "0"),
        });
        const margin = parseNumber(targetMargin);
        return {
          ...result,
          price: priceAtMargin(result.totalCost, margin),
          markup: markupFromMargin(margin),
          margin,
        };
      }),
    [hours, hourlyCost, tools, overhead, targetMargin],
  );

  const check = useMemo(
    () =>
      safe(() => {
        if (!cost.value) throw new RangeError("Fill in step 1 first");
        const price = parseNumber(currentPrice);
        const margin = marginOfPrice(price, cost.value.totalCost);
        return { margin, markup: ((price - cost.value.totalCost) / cost.value.totalCost) * 100, gap: cost.value.price - price };
      }),
    [cost, currentPrice],
  );

  const convert = useMemo(() => safe(() => marginFromMarkup(parseNumber(markupInput))), [markupInput]);

  const quote = useMemo(
    () =>
      safe(() => {
        if (!cost.value) throw new RangeError("Fill in step 1 first");
        const price = quotePrice.trim() === "" ? cost.value.price : parseNumber(quotePrice);
        return clientQuote({
          units: parseNumber(units),
          pricePerUnit: price,
          costPerUnit: cost.value.totalCost,
          fixedMonthlyFee: parseNumber(fixedFee || "0"),
        });
      }),
    [cost, quotePrice, units, fixedFee],
  );

  const per = unit === "user" ? "per user" : "per device";
  const plural = unit === "user" ? "Users" : "Devices";

  return (
    <div className="grid gap-5">
      <section className={cardClass} aria-labelledby={`${id}-1`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id={`${id}-1`} className="text-lg font-semibold text-white">
            1. Cost and price {per} per month
          </h2>
          <div role="group" aria-label="Pricing unit" className="flex rounded-lg border border-white/15 p-0.5 text-sm">
            {(["user", "device"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={unit === option}
                onClick={() => setUnit(option)}
                className={cn(
                  "rounded-md px-3 py-1",
                  focusRing,
                  unit === option ? "bg-white/15 text-white" : "text-primary-foreground/70",
                )}
              >
                Per {option}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-5">
          <Field id={`${id}-h`} label={`Support hours ${per}`} value={hours} onChange={setHours} />
          <Field id={`${id}-c`} label="Loaded cost per hour" value={hourlyCost} onChange={setHourlyCost} />
          <Field id={`${id}-t`} label={`Tools & licences ${per}`} value={tools} onChange={setTools} />
          <Field id={`${id}-o`} label={`Overhead ${per}`} value={overhead} onChange={setOverhead} />
          <Field id={`${id}-m`} label="Target margin (%)" value={targetMargin} onChange={setTargetMargin} />
        </div>
        {cost.value ? (
          <dl className="mt-5 grid gap-3 sm:grid-cols-4" aria-live="polite">
            <Stat label={`Labour cost ${per}`} value={formatPrice(cost.value.labourCost)} />
            <Stat label={`Total cost ${per}`} value={formatPrice(cost.value.totalCost)} />
            <Stat label={`Price at ${formatRate(cost.value.margin, 1)} margin`} value={formatPrice(cost.value.price)} hint="Excluding VAT" />
            <Stat label="Same profit as a markup" value={formatRate(cost.value.markup, 1)} />
          </dl>
        ) : (
          <ErrorText message={cost.error ?? "Check the numbers"} />
        )}
      </section>

      <section className={cardClass} aria-labelledby={`${id}-2`}>
        <h2 id={`${id}-2`} className="text-lg font-semibold text-white">
          2. Check your current price
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Field id={`${id}-p`} label={`Current price ${per}`} value={currentPrice} onChange={setCurrentPrice} />
        </div>
        {check.value ? (
          <dl className="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
            <Stat
              label="Margin at this price"
              value={formatRate(check.value.margin, 1)}
              tone={check.value.margin < 0 ? "bad" : undefined}
              hint={check.value.margin < 0 ? "Below cost" : undefined}
            />
            <Stat label="Markup on cost" value={formatRate(check.value.markup, 1)} />
            <Stat
              label="Gap to target price"
              value={formatPrice(Math.abs(check.value.gap))}
              tone={check.value.gap > 0 ? "bad" : "good"}
              hint={check.value.gap > 0 ? `${per} below target` : "At or above target"}
            />
          </dl>
        ) : (
          <ErrorText message={check.error ?? "Check the numbers"} />
        )}
      </section>

      <section className={cardClass} aria-labelledby={`${id}-3`}>
        <h2 id={`${id}-3`} className="text-lg font-semibold text-white">
          3. Markup to margin
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Field id={`${id}-k`} label="Markup on cost (%)" value={markupInput} onChange={setMarkupInput} />
        </div>
        {convert.value !== null ? (
          <dl className="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
            <Stat label="Margin it really gives" value={formatRate(convert.value)} />
          </dl>
        ) : (
          <ErrorText message={convert.error ?? "Check the numbers"} />
        )}
      </section>

      <section className={cardClass} aria-labelledby={`${id}-4`}>
        <h2 id={`${id}-4`} className="text-lg font-semibold text-white">
          4. Client agreement
        </h2>
        <p className="mt-2 text-sm text-primary-foreground/75">
          Uses the cost from step 1. Leave the price empty to use the price at your target margin.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Field id={`${id}-u`} label={plural} value={units} onChange={setUnits} />
          <Field id={`${id}-q`} label={`Price ${per} (optional)`} value={quotePrice} onChange={setQuotePrice} />
          <Field id={`${id}-f`} label="Fixed monthly fee" value={fixedFee} onChange={setFixedFee} />
        </div>
        {quote.value ? (
          <dl className="mt-5 grid gap-3 sm:grid-cols-4" aria-live="polite">
            <Stat label="Monthly recurring revenue" value={formatPrice(quote.value.monthlyRevenue)} />
            <Stat label="Monthly gross profit" value={formatPrice(quote.value.monthlyGrossProfit)} />
            <Stat label="Margin" value={formatRate(quote.value.margin, 1)} tone={quote.value.margin < 0 ? "bad" : undefined} />
            <Stat label="Annual contract value" value={formatPrice(quote.value.annualContractValue)} />
          </dl>
        ) : (
          <ErrorText message={quote.error ?? "Check the numbers"} />
        )}
      </section>
    </div>
  );
}
