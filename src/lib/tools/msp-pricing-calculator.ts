/**
 * Cost-plus pricing arithmetic for managed service providers, for the free calculator at
 * /tools/msp-pricing-calculator.
 *
 *   Cost per user      = support hours per user × loaded hourly cost + tools per user + overhead per user
 *   Price at margin    = cost ÷ (1 − margin)
 *   Margin from price  = (price − cost) ÷ price × 100
 *   Markup from margin = margin ÷ (1 − margin)
 *   Margin from markup = markup ÷ (1 + markup)
 *
 * "Per user" works the same way per device: the unit is only a label.
 */

export class PricingInputError extends RangeError {}

function assertNonNegative(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) throw new PricingInputError(`${name} must be 0 or more`);
}

function assertPositive(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) throw new PricingInputError(`${name} must be more than 0`);
}

function assertMargin(value: number): void {
  if (!Number.isFinite(value) || value < 0 || value >= 100) {
    throw new PricingInputError("Target margin must be at least 0 and below 100");
  }
}

export type UnitCostInput = {
  /** Support and maintenance hours per user (or device) per month. */
  supportHoursPerUnit: number;
  /** Fully loaded cost of one technician hour. */
  loadedHourlyCost: number;
  /** Licences and tools per user per month: RMM, PSA, security, backup, and so on. */
  toolCostPerUnit: number;
  /** Share of overheads per user per month: management, admin, office, insurance. */
  overheadPerUnit: number;
};

export type UnitCostResult = {
  labourCost: number;
  totalCost: number;
};

export function unitCost(input: UnitCostInput): UnitCostResult {
  assertNonNegative(input.supportHoursPerUnit, "Support hours");
  assertNonNegative(input.loadedHourlyCost, "Hourly cost");
  assertNonNegative(input.toolCostPerUnit, "Tool cost");
  assertNonNegative(input.overheadPerUnit, "Overhead");
  const labourCost = input.supportHoursPerUnit * input.loadedHourlyCost;
  const totalCost = labourCost + input.toolCostPerUnit + input.overheadPerUnit;
  if (totalCost <= 0) throw new PricingInputError("Total cost per unit must be more than 0");
  return { labourCost, totalCost };
}

/** Price that leaves `marginPercent` of the price as gross profit. */
export function priceAtMargin(cost: number, marginPercent: number): number {
  assertPositive(cost, "Cost");
  assertMargin(marginPercent);
  return cost / (1 - marginPercent / 100);
}

/** Gross margin of a price in percent. Negative when the price is below cost. */
export function marginOfPrice(price: number, cost: number): number {
  assertPositive(price, "Price");
  assertNonNegative(cost, "Cost");
  return ((price - cost) / price) * 100;
}

/** The markup on cost that gives the same profit as `marginPercent` margin on price. */
export function markupFromMargin(marginPercent: number): number {
  assertMargin(marginPercent);
  return (marginPercent / (100 - marginPercent)) * 100;
}

/** The margin on price that a `markupPercent` markup on cost really gives. */
export function marginFromMarkup(markupPercent: number): number {
  assertNonNegative(markupPercent, "Markup");
  return (markupPercent / (100 + markupPercent)) * 100;
}

export type ClientQuoteInput = {
  units: number;
  pricePerUnit: number;
  costPerUnit: number;
  /** Optional fixed monthly fee on top, for example a site or compliance fee. */
  fixedMonthlyFee?: number;
};

export type ClientQuoteResult = {
  monthlyRevenue: number;
  monthlyCost: number;
  monthlyGrossProfit: number;
  margin: number;
  annualContractValue: number;
};

export function clientQuote(input: ClientQuoteInput): ClientQuoteResult {
  const { units, pricePerUnit, costPerUnit, fixedMonthlyFee = 0 } = input;
  if (!Number.isInteger(units) || units < 1) throw new PricingInputError("Users must be a whole number of 1 or more");
  assertPositive(pricePerUnit, "Price per user");
  assertNonNegative(costPerUnit, "Cost per user");
  assertNonNegative(fixedMonthlyFee, "Fixed fee");
  const monthlyRevenue = units * pricePerUnit + fixedMonthlyFee;
  const monthlyCost = units * costPerUnit;
  const monthlyGrossProfit = monthlyRevenue - monthlyCost;
  return {
    monthlyRevenue,
    monthlyCost,
    monthlyGrossProfit,
    margin: (monthlyGrossProfit / monthlyRevenue) * 100,
    annualContractValue: monthlyRevenue * 12,
  };
}

/** Money with up to two decimals: 106.25 → "€106.25", 2656.25 → "€2,656.25", 18 → "€18". */
export function formatPrice(value: number, currency = "EUR"): string {
  if (!Number.isFinite(value)) return "–";
  const rounded = Math.round(value * 100) / 100;
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rounded);
}

/** Margin → markup, and what the same number used as a markup really gives as margin. */
export const MARGIN_MARKUP_TABLE: ReadonlyArray<{ margin: number; markup: string; marginIfUsedAsMarkup: string }> = [
  20, 25, 30, 35, 40, 45, 50, 60,
].map((margin) => ({
  margin,
  markup: `${Number(markupFromMargin(margin).toFixed(1))}%`,
  marginIfUsedAsMarkup: `${Number(marginFromMarkup(margin).toFixed(1))}%`,
}));
