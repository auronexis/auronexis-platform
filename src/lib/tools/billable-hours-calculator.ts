/**
 * Billable hours, utilization and retainer arithmetic for the free calculator at
 * /tools/billable-hours-calculator.
 *
 *   Utilization rate      = billable hours ÷ hours worked × 100
 *   Available hours       = (52 − weeks off) × hours per week
 *   Billable capacity     = available hours × target utilization
 *   Effective hourly rate = retainer fee ÷ hours actually spent on the client
 *   Retainer margin       = (fee − hours × cost per hour) ÷ fee × 100
 */

export class HoursInputError extends RangeError {}

function assertPositive(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) throw new HoursInputError(`${name} must be more than 0`);
}

function assertNonNegative(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) throw new HoursInputError(`${name} must be 0 or more`);
}

function assertPercent(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    throw new HoursInputError(`${name} must be between 0 and 100`);
  }
}

export const WEEKS_PER_YEAR = 52;

/** Share of worked hours that were billable, in percent. */
export function utilizationRate(billableHours: number, hoursWorked: number): number {
  assertNonNegative(billableHours, "Billable hours");
  assertPositive(hoursWorked, "Hours worked");
  if (billableHours > hoursWorked) throw new HoursInputError("Billable hours cannot be more than hours worked");
  return (billableHours / hoursWorked) * 100;
}

export type CapacityInput = {
  hoursPerWeek: number;
  /** Holidays, vacation and expected sick leave, in weeks. */
  weeksOff: number;
  targetUtilizationPercent: number;
  hourlyRate: number;
  people?: number;
};

export type CapacityResult = {
  availableHours: number;
  billableHours: number;
  billableHoursPerWeek: number;
  revenueCapacity: number;
};

/** Yearly billable capacity for one person (or a team of `people`). */
export function billableCapacity(input: CapacityInput): CapacityResult {
  const { hoursPerWeek, weeksOff, targetUtilizationPercent, hourlyRate, people = 1 } = input;
  assertPositive(hoursPerWeek, "Hours per week");
  if (hoursPerWeek > 168) throw new HoursInputError("Hours per week cannot be more than 168");
  assertNonNegative(weeksOff, "Weeks off");
  if (weeksOff >= WEEKS_PER_YEAR) throw new HoursInputError("Weeks off must be fewer than 52");
  assertPercent(targetUtilizationPercent, "Target utilization");
  assertNonNegative(hourlyRate, "Hourly rate");
  if (!Number.isInteger(people) || people < 1) throw new HoursInputError("People must be a whole number of 1 or more");
  const workingWeeks = WEEKS_PER_YEAR - weeksOff;
  const availableHours = workingWeeks * hoursPerWeek * people;
  const billableHours = availableHours * (targetUtilizationPercent / 100);
  return {
    availableHours,
    billableHours,
    billableHoursPerWeek: billableHours / workingWeeks / people,
    revenueCapacity: billableHours * hourlyRate,
  };
}

export type RetainerInput = {
  monthlyFee: number;
  hoursSpent: number;
  /** Fully loaded internal cost of one hour (salary, overhead). */
  costPerHour: number;
  /** The hourly rate you aim to earn. Optional. */
  targetRate?: number;
};

export type RetainerResult = {
  effectiveRate: number;
  margin: number;
  deliveryCost: number;
  /** Monthly fee needed to reach the target rate for the same hours; null without a target. */
  feeAtTargetRate: number | null;
  /** Fee at target rate minus actual fee: positive means the retainer is underpriced. */
  gapToTarget: number | null;
};

/** Effective hourly rate and margin of a monthly retainer. */
export function retainerEconomics(input: RetainerInput): RetainerResult {
  const { monthlyFee, hoursSpent, costPerHour, targetRate } = input;
  assertPositive(monthlyFee, "Monthly fee");
  assertPositive(hoursSpent, "Hours spent");
  assertNonNegative(costPerHour, "Cost per hour");
  if (targetRate !== undefined) assertPositive(targetRate, "Target rate");
  const deliveryCost = hoursSpent * costPerHour;
  const feeAtTargetRate = targetRate === undefined ? null : hoursSpent * targetRate;
  return {
    effectiveRate: monthlyFee / hoursSpent,
    margin: ((monthlyFee - deliveryCost) / monthlyFee) * 100,
    deliveryCost,
    feeAtTargetRate,
    gapToTarget: feeAtTargetRate === null ? null : feeAtTargetRate - monthlyFee,
  };
}

/** Number text without float noise: 1380 → "1,380", 30.000001 → "30". */
export function formatHours(value: number): string {
  if (!Number.isFinite(value)) return "–";
  return new Intl.NumberFormat("en-IE", { maximumFractionDigits: 1 }).format(Math.round(value * 10) / 10);
}

/** Yearly billable hours of one 40-hour person at common utilization targets, 6 weeks off. */
export const UTILIZATION_REFERENCE_TABLE: ReadonlyArray<{
  utilization: number;
  billablePerYear: string;
  billablePerWeek: string;
}> = [50, 60, 65, 70, 75, 80, 85, 90].map((utilization) => {
  const result = billableCapacity({ hoursPerWeek: 40, weeksOff: 6, targetUtilizationPercent: utilization, hourlyRate: 0 });
  return {
    utilization,
    billablePerYear: formatHours(result.billableHours),
    billablePerWeek: formatHours(result.billableHoursPerWeek),
  };
});
