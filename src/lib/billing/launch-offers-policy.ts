/**
 * Launch offers — pure policy (no I/O), shared by checkout, webhooks, cron and marketing pages.
 *
 * - pro_launch: Professional for €94/month for the first 3 months, then €179. First 10 customers.
 * - biz_launch: Business for €245/month for the first 3 months, then €599. First 3 customers.
 * - founder:    Business free for 2 months (extended trial, granted by hand), then €245/month
 *               for 3 months, then €599. 5 places, granted via `public.grant_founder_offer`.
 *
 * Places are counted per Mollie mode (live/test) so test checkouts never use up live places.
 */
import type { MollieSelfServePlanKey } from "@/lib/billing/providers/mollie/checkout";

export type LaunchOfferKey = "pro_launch" | "biz_launch" | "founder";

export type LaunchOfferDefinition = {
  key: LaunchOfferKey;
  planKey: MollieSelfServePlanKey;
  introAmountMinor: number;
  introMonths: number;
  limit: number;
  /** Granted by hand (founder) — never picked automatically at checkout. */
  grantedOnly: boolean;
  freeMonths: number;
};

export const LAUNCH_OFFERS: Record<LaunchOfferKey, LaunchOfferDefinition> = {
  pro_launch: {
    key: "pro_launch",
    planKey: "professional",
    introAmountMinor: 9_400,
    introMonths: 3,
    limit: 10,
    grantedOnly: false,
    freeMonths: 0,
  },
  biz_launch: {
    key: "biz_launch",
    planKey: "business",
    introAmountMinor: 24_500,
    introMonths: 3,
    limit: 3,
    grantedOnly: false,
    freeMonths: 0,
  },
  founder: {
    key: "founder",
    planKey: "business",
    introAmountMinor: 24_500,
    introMonths: 3,
    limit: 5,
    grantedOnly: true,
    freeMonths: 2,
  },
};

/** An unpaid reservation holds a place for this long, then it no longer counts. */
export const LAUNCH_OFFER_RESERVATION_TTL_MS = 24 * 60 * 60 * 1000;

/** Restore the full price this many days before the first full-price charge is due. */
export const LAUNCH_OFFER_RESTORE_LEAD_DAYS = 3;

export type LaunchOfferStatus = "granted" | "reserved" | "active" | "completed" | "released";

export type LaunchOfferRedemptionLike = {
  offer_key: string;
  status: string;
  created_at: string;
};

/** Does this row currently occupy one of the offer's places? */
export function redemptionHoldsPlace(row: LaunchOfferRedemptionLike, now: Date = new Date()): boolean {
  if (row.status === "granted" || row.status === "active" || row.status === "completed") {
    return true;
  }
  if (row.status === "reserved") {
    const created = Date.parse(row.created_at);
    return Number.isFinite(created) && now.getTime() - created < LAUNCH_OFFER_RESERVATION_TTL_MS;
  }
  return false;
}

export function countHeldPlaces(
  rows: LaunchOfferRedemptionLike[],
  offerKey: LaunchOfferKey,
  now: Date = new Date(),
): number {
  return rows.filter((row) => row.offer_key === offerKey && redemptionHoldsPlace(row, now)).length;
}

export function remainingPlaces(
  rows: LaunchOfferRedemptionLike[],
  offerKey: LaunchOfferKey,
  now: Date = new Date(),
): number {
  return Math.max(0, LAUNCH_OFFERS[offerKey].limit - countHeldPlaces(rows, offerKey, now));
}

/** The self-serve offer (not founder) that applies to a plan, if any. */
export function selfServeOfferForPlan(planKey: string): LaunchOfferDefinition | null {
  const match = Object.values(LAUNCH_OFFERS).find(
    (offer) => !offer.grantedOnly && offer.planKey === planKey,
  );
  return match ?? null;
}

/** Add calendar months in UTC (clamps to the last day of the target month). */
export function addMonthsUtc(from: Date, months: number): Date {
  const year = from.getUTCFullYear();
  const month = from.getUTCMonth() + months;
  const day = from.getUTCDate();
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(
    Date.UTC(
      year,
      month,
      Math.min(day, lastDay),
      from.getUTCHours(),
      from.getUTCMinutes(),
      from.getUTCSeconds(),
    ),
  );
}

/** YYYY-MM-DD for Mollie startDate. */
export function toMollieDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * The intro covers `introMonths` monthly charges: the first payment (month 1) plus
 * `introMonths - 1` subscription charges. The first full-price charge is due at
 * paidAt + introMonths months.
 */
export function introEndsAt(paidAt: Date, introMonths: number): Date {
  return addMonthsUtc(paidAt, introMonths);
}

export function isRestoreDue(introEnds: Date, now: Date = new Date()): boolean {
  const leadMs = LAUNCH_OFFER_RESTORE_LEAD_DAYS * 24 * 60 * 60 * 1000;
  return now.getTime() >= introEnds.getTime() - leadMs;
}
