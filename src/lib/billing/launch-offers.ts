import "server-only";

import {
  LAUNCH_OFFERS,
  introEndsAt,
  isRestoreDue,
  redemptionHoldsPlace,
  remainingPlaces,
  selfServeOfferForPlan,
  type LaunchOfferDefinition,
  type LaunchOfferKey,
} from "@/lib/billing/launch-offers-policy";
import { getPlanByKey } from "@/lib/billing/plans";
import type { MollieSelfServePlanKey } from "@/lib/billing/providers/mollie/checkout";
import { createAdminClient } from "@/lib/supabase/admin";

const TABLE = "launch_offer_redemptions";

export type LaunchOfferRedemptionRow = {
  id: string;
  organization_id: string;
  offer_key: LaunchOfferKey;
  plan_key: MollieSelfServePlanKey;
  status: string;
  intro_amount_minor: number;
  intro_months: number;
  livemode: boolean;
  provider_customer_id: string | null;
  provider_subscription_id: string | null;
  intro_started_at: string | null;
  intro_ends_at: string | null;
  restored_at: string | null;
  created_at: string;
};

export type AppliedLaunchOffer = {
  offer: LaunchOfferDefinition;
  redemptionId: string;
  introAmountMinor: number;
};

async function listRowsForMode(livemode: boolean): Promise<LaunchOfferRedemptionRow[]> {
  const admin = createAdminClient();
  const { data, error } = await admin.from(TABLE as never).select("*").eq("livemode", livemode);
  if (error) {
    throw new Error(`Launch offers unavailable: ${error.message}`);
  }
  return (data ?? []) as unknown as LaunchOfferRedemptionRow[];
}

async function findOpenRowForOrganization(
  organizationId: string,
  livemode: boolean,
): Promise<LaunchOfferRedemptionRow | null> {
  const admin = createAdminClient();
  const { data } = await admin
    .from(TABLE as never)
    .select("*")
    .eq("organization_id", organizationId)
    .eq("livemode", livemode)
    .in("status", ["granted", "reserved", "active"])
    .order("created_at", { ascending: false })
    .limit(1);
  const rows = (data ?? []) as unknown as LaunchOfferRedemptionRow[];
  return rows[0] ?? null;
}

/** Public counter for pricing pages. Never throws: returns null when the table is unavailable. */
export async function getLaunchOfferAvailability(
  livemode = true,
): Promise<Record<LaunchOfferKey, number> | null> {
  try {
    const rows = await listRowsForMode(livemode);
    return {
      pro_launch: remainingPlaces(rows, "pro_launch"),
      biz_launch: remainingPlaces(rows, "biz_launch"),
      founder: remainingPlaces(rows, "founder"),
    };
  } catch {
    return null;
  }
}

/**
 * Decide the launch offer for a first checkout and hold a place for it.
 * Returns null when no offer applies (no place left, wrong plan, already used, table missing):
 * checkout then charges the normal price. Never blocks checkout.
 */
export async function reserveLaunchOfferForCheckout(input: {
  organizationId: string;
  planKey: MollieSelfServePlanKey;
  livemode: boolean;
}): Promise<AppliedLaunchOffer | null> {
  try {
    const admin = createAdminClient();
    const open = await findOpenRowForOrganization(input.organizationId, input.livemode);

    // Founder (granted by hand) or an earlier reservation by this organization.
    if (open && (open.status === "granted" || open.status === "reserved")) {
      if (open.plan_key !== input.planKey) {
        return null;
      }
      const offer = LAUNCH_OFFERS[open.offer_key];
      if (open.status === "reserved") {
        await admin
          .from(TABLE as never)
          .update({ created_at: new Date().toISOString(), updated_at: new Date().toISOString() } as never)
          .eq("id", open.id);
      }
      return { offer, redemptionId: open.id, introAmountMinor: open.intro_amount_minor };
    }
    if (open) {
      return null;
    }

    // One launch price per organization, ever.
    const { data: used } = await admin
      .from(TABLE as never)
      .select("id")
      .eq("organization_id", input.organizationId)
      .eq("livemode", input.livemode)
      .in("status", ["completed"])
      .limit(1);
    if ((used ?? []).length > 0) {
      return null;
    }

    const offer = selfServeOfferForPlan(input.planKey);
    if (!offer) {
      return null;
    }
    const rows = await listRowsForMode(input.livemode);
    if (remainingPlaces(rows, offer.key) <= 0) {
      return null;
    }

    const { data: inserted, error } = await admin
      .from(TABLE as never)
      .insert({
        organization_id: input.organizationId,
        offer_key: offer.key,
        plan_key: offer.planKey,
        status: "reserved",
        intro_amount_minor: offer.introAmountMinor,
        intro_months: offer.introMonths,
        livemode: input.livemode,
      } as never)
      .select("id")
      .single();
    if (error || !inserted) {
      return null;
    }

    // Race guard: if more rows now hold places than allowed, give this one back.
    const after = await listRowsForMode(input.livemode);
    const holders = after
      .filter((row) => row.offer_key === offer.key && redemptionHoldsPlace(row))
      .sort((a, b) => a.created_at.localeCompare(b.created_at));
    const position = holders.findIndex((row) => row.id === (inserted as { id: string }).id);
    if (position < 0 || position >= offer.limit) {
      await admin
        .from(TABLE as never)
        .update({ status: "released", updated_at: new Date().toISOString() } as never)
        .eq("id", (inserted as { id: string }).id);
      return null;
    }

    return {
      offer,
      redemptionId: (inserted as { id: string }).id,
      introAmountMinor: offer.introAmountMinor,
    };
  } catch (error) {
    console.error("[billing][launch-offer] reserve failed — charging list price", {
      message: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

/** Reservation or grant that applies to the subscription created after the first payment. */
export async function findPendingLaunchOfferForSubscription(input: {
  organizationId: string;
  planKey: MollieSelfServePlanKey;
  livemode: boolean;
}): Promise<LaunchOfferRedemptionRow | null> {
  try {
    const open = await findOpenRowForOrganization(input.organizationId, input.livemode);
    if (!open || open.plan_key !== input.planKey) {
      return null;
    }
    return open.status === "reserved" || open.status === "granted" ? open : null;
  } catch {
    return null;
  }
}

export async function activateLaunchOffer(input: {
  redemptionId: string;
  customerId: string;
  subscriptionId: string;
  paidAt: Date;
  introMonths: number;
}): Promise<void> {
  const admin = createAdminClient();
  await admin
    .from(TABLE as never)
    .update({
      status: "active",
      provider_customer_id: input.customerId,
      provider_subscription_id: input.subscriptionId,
      intro_started_at: input.paidAt.toISOString(),
      intro_ends_at: introEndsAt(input.paidAt, input.introMonths).toISOString(),
      updated_at: new Date().toISOString(),
    } as never)
    .eq("id", input.redemptionId);
}

/** Intro amount (minor units) currently charged on this subscription, or null. */
export async function getActiveIntroAmountForSubscription(
  subscriptionId: string,
): Promise<number | null> {
  try {
    const admin = createAdminClient();
    const { data } = await admin
      .from(TABLE as never)
      .select("intro_amount_minor")
      .eq("provider_subscription_id", subscriptionId)
      .eq("status", "active")
      .limit(1);
    const row = ((data ?? []) as unknown as Array<{ intro_amount_minor: number }>)[0];
    return row ? row.intro_amount_minor : null;
  } catch {
    return null;
  }
}

/**
 * The intro ends for this subscription early (plan change, cancellation): the amount on
 * the Mollie side was or will be set to a full plan price by the caller.
 */
export async function endLaunchOfferForSubscription(subscriptionId: string): Promise<void> {
  try {
    const admin = createAdminClient();
    await admin
      .from(TABLE as never)
      .update({
        status: "completed",
        restored_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as never)
      .eq("provider_subscription_id", subscriptionId)
      .eq("status", "active");
  } catch {
    // best effort
  }
}

export type LaunchOfferRestoreResult = {
  checked: number;
  restored: number;
  failed: number;
};

/**
 * Cron: before the first full-price charge, set the Mollie subscription amount back to the
 * plan's list price. Idempotent: rows move to `completed` only after Mollie accepted the update.
 */
export async function restoreDueLaunchOfferPrices(
  updateSubscriptionAmount: (input: {
    customerId: string;
    subscriptionId: string;
    amountValue: string;
    currency: string;
  }) => Promise<void>,
  livemode: boolean,
  now: Date = new Date(),
): Promise<LaunchOfferRestoreResult> {
  const result: LaunchOfferRestoreResult = { checked: 0, restored: 0, failed: 0 };
  const admin = createAdminClient();
  const { data, error } = await admin
    .from(TABLE as never)
    .select("*")
    .eq("status", "active")
    .eq("livemode", livemode);
  if (error) {
    return result;
  }
  for (const row of (data ?? []) as unknown as LaunchOfferRedemptionRow[]) {
    result.checked += 1;
    if (!row.intro_ends_at || !row.provider_subscription_id || !row.provider_customer_id) {
      continue;
    }
    if (!isRestoreDue(new Date(row.intro_ends_at), now)) {
      continue;
    }
    const plan = getPlanByKey(row.plan_key);
    try {
      await updateSubscriptionAmount({
        customerId: row.provider_customer_id,
        subscriptionId: row.provider_subscription_id,
        amountValue: (plan.amountMinor / 100).toFixed(2),
        currency: plan.currency,
      });
      await admin
        .from(TABLE as never)
        .update({
          status: "completed",
          restored_at: now.toISOString(),
          updated_at: now.toISOString(),
        } as never)
        .eq("id", row.id);
      result.restored += 1;
    } catch (restoreError) {
      result.failed += 1;
      console.error("[billing][launch-offer] restore failed", {
        redemptionId: row.id,
        message: restoreError instanceof Error ? restoreError.message : String(restoreError),
      });
    }
  }
  return result;
}

/** Cancellation withdrawn: Mollie got a new subscription id; the launch price moves with it. */
export async function moveLaunchOfferToSubscription(
  previousSubscriptionId: string,
  nextSubscriptionId: string,
): Promise<void> {
  try {
    const admin = createAdminClient();
    await admin
      .from(TABLE as never)
      .update({
        provider_subscription_id: nextSubscriptionId,
        updated_at: new Date().toISOString(),
      } as never)
      .eq("provider_subscription_id", previousSubscriptionId)
      .eq("status", "active");
  } catch {
    // best effort
  }
}
