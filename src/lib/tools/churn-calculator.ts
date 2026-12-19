/**
 * Client retention, churn and lifetime value arithmetic for the free calculator at
 * /tools/churn-rate-calculator.
 *
 * Pure functions only, so the server can render worked examples and the client widget reuses
 * the same maths. Definitions follow the common SaaS / service-business conventions:
 *
 *   Retention rate      = (clients at end − new clients) ÷ clients at start × 100
 *   Churn rate          = clients lost ÷ clients at start × 100   (= 100 − retention rate)
 *   Gross revenue churn = (churned + contraction revenue) ÷ starting revenue × 100
 *   NRR                 = (start + expansion − contraction − churned) ÷ start × 100
 *   GRR                 = (start − contraction − churned) ÷ start × 100
 *   Lifetime value      = revenue per client per month × gross margin ÷ monthly churn rate
 */

export class ChurnInputError extends RangeError {}

function assertCount(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) {
    throw new ChurnInputError(`${name} must be a whole number of 0 or more`);
  }
}

function assertAmount(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new ChurnInputError(`${name} must be 0 or more`);
  }
}

export type ClientRetentionResult = {
  retained: number;
  lost: number;
  retentionRate: number;
  churnRate: number;
};

/**
 * Logo (client-count) retention and churn for one period.
 * `start` clients at the start, `added` new clients won during the period, `end` clients at the end.
 */
export function clientRetention(start: number, added: number, end: number): ClientRetentionResult {
  assertCount(start, "Clients at the start");
  assertCount(added, "New clients");
  assertCount(end, "Clients at the end");
  if (start === 0) throw new ChurnInputError("Clients at the start must be more than 0");
  const retained = end - added;
  if (retained < 0) {
    throw new ChurnInputError("Clients at the end cannot be fewer than the new clients won");
  }
  if (retained > start) {
    throw new ChurnInputError("Clients kept cannot exceed clients at the start: check the new-client count");
  }
  const lost = start - retained;
  return {
    retained,
    lost,
    retentionRate: (retained / start) * 100,
    churnRate: (lost / start) * 100,
  };
}

export type RevenueRetentionInput = {
  startingRevenue: number;
  expansion: number;
  contraction: number;
  churned: number;
};

export type RevenueRetentionResult = {
  endingRevenue: number;
  netRevenueRetention: number;
  grossRevenueRetention: number;
  grossRevenueChurn: number;
  netRevenueChurn: number;
};

/** Revenue retention (NRR, GRR) and revenue churn for one period, from recurring revenue. */
export function revenueRetention(input: RevenueRetentionInput): RevenueRetentionResult {
  const { startingRevenue, expansion, contraction, churned } = input;
  assertAmount(startingRevenue, "Starting revenue");
  assertAmount(expansion, "Expansion revenue");
  assertAmount(contraction, "Contraction revenue");
  assertAmount(churned, "Churned revenue");
  if (startingRevenue === 0) throw new ChurnInputError("Starting revenue must be more than 0");
  if (contraction + churned > startingRevenue) {
    throw new ChurnInputError("Lost revenue cannot be more than the starting revenue");
  }
  const lost = contraction + churned;
  const endingRevenue = startingRevenue + expansion - lost;
  return {
    endingRevenue,
    netRevenueRetention: (endingRevenue / startingRevenue) * 100,
    grossRevenueRetention: ((startingRevenue - lost) / startingRevenue) * 100,
    grossRevenueChurn: (lost / startingRevenue) * 100,
    netRevenueChurn: ((lost - expansion) / startingRevenue) * 100,
  };
}

/**
 * Compound a churn rate per period over several periods, e.g. 2% a month over 12 months.
 * Returns the churn over the whole span in percent: 1 − (1 − rate)^periods.
 */
export function compoundChurn(churnRatePercent: number, periods: number): number {
  if (!Number.isFinite(churnRatePercent) || churnRatePercent < 0 || churnRatePercent > 100) {
    throw new ChurnInputError("Churn rate must be between 0 and 100");
  }
  if (!Number.isInteger(periods) || periods < 1) throw new ChurnInputError("Periods must be 1 or more");
  return (1 - (1 - churnRatePercent / 100) ** periods) * 100;
}

/** Average client lifetime in periods: 1 ÷ churn rate per period. Infinite at 0% churn. */
export function averageLifetimePeriods(churnRatePercent: number): number {
  if (!Number.isFinite(churnRatePercent) || churnRatePercent < 0 || churnRatePercent > 100) {
    throw new ChurnInputError("Churn rate must be between 0 and 100");
  }
  return churnRatePercent === 0 ? Number.POSITIVE_INFINITY : 100 / churnRatePercent;
}

export type LifetimeValueInput = {
  /** Average recurring revenue per client per month. */
  monthlyRevenuePerClient: number;
  /** Gross margin on that revenue in percent (after the cost of delivering the service). */
  grossMarginPercent: number;
  /** Monthly client churn rate in percent. */
  monthlyChurnPercent: number;
};

export type LifetimeValueResult = {
  lifetimeMonths: number;
  lifetimeRevenue: number;
  lifetimeGrossProfit: number;
};

/** Client lifetime value. Revenue and profit are infinite when churn is 0%. */
export function clientLifetimeValue(input: LifetimeValueInput): LifetimeValueResult {
  const { monthlyRevenuePerClient, grossMarginPercent, monthlyChurnPercent } = input;
  assertAmount(monthlyRevenuePerClient, "Revenue per client");
  if (!Number.isFinite(grossMarginPercent) || grossMarginPercent < 0 || grossMarginPercent > 100) {
    throw new ChurnInputError("Gross margin must be between 0 and 100");
  }
  if (!(monthlyChurnPercent > 0) || monthlyChurnPercent > 100) {
    throw new ChurnInputError("Monthly churn must be more than 0 and at most 100");
  }
  const lifetimeMonths = 100 / monthlyChurnPercent;
  const lifetimeRevenue = monthlyRevenuePerClient * lifetimeMonths;
  return {
    lifetimeMonths,
    lifetimeRevenue,
    lifetimeGrossProfit: lifetimeRevenue * (grossMarginPercent / 100),
  };
}

/** Percent text rounded to at most `decimals` places without float noise: 95.8333 → "95.83%". */
export function formatRate(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "–";
  const rounded = Math.round(value * 10 ** decimals) / 10 ** decimals;
  return `${Number(rounded.toFixed(decimals))}%`;
}

/** Whole-currency text: 45000 → "€45,000". */
export function formatMoney(value: number, currency = "EUR"): string {
  if (!Number.isFinite(value)) return "–";
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/** Months as text: 50 → "50 months", 66.6667 → "66.7 months". */
export function formatMonths(value: number): string {
  if (!Number.isFinite(value)) return "no end at 0% churn";
  const rounded = Math.round(value * 10) / 10;
  return `${Number(rounded.toFixed(1))} months`;
}

/** Monthly churn → churn over a year, for the reference table on the page. */
export const MONTHLY_TO_ANNUAL_TABLE: ReadonlyArray<{
  monthly: number;
  annualChurn: string;
  annualRetention: string;
  lifetime: string;
}> = [0.5, 1, 1.5, 2, 3, 4, 5, 7, 10].map((monthly) => {
  const annual = compoundChurn(monthly, 12);
  return {
    monthly,
    annualChurn: formatRate(annual, 1),
    annualRetention: formatRate(100 - annual, 1),
    lifetime: formatMonths(averageLifetimePeriods(monthly)),
  };
});
