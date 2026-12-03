import "server-only";

import { restoreDueLaunchOfferPrices, type LaunchOfferRestoreResult } from "@/lib/billing/launch-offers";
import { createMollieBillingClient } from "@/lib/billing/providers/mollie/client";
import { isMollieApiConfigured } from "@/lib/billing/providers/mollie/env";
import { getMollieCredentialMode } from "@/lib/billing/providers/mollie/mode";

export type LaunchOfferRestoreCronResult =
  | ({ status: "ran" } & LaunchOfferRestoreResult)
  | { status: "skipped"; reason: string }
  | { status: "failed"; error: string };

/**
 * Cron step: after the launch months, put the Mollie subscription back on the list price
 * a few days before the first full-price charge. Canceled/completed subscriptions are left
 * alone (nothing more will be charged) and their launch rows are closed.
 */
export async function runLaunchOfferRestoreForCron(): Promise<LaunchOfferRestoreCronResult> {
  try {
    if (!isMollieApiConfigured()) {
      return { status: "skipped", reason: "mollie_not_configured" };
    }
    const mode = getMollieCredentialMode();
    if (!mode) {
      return { status: "skipped", reason: "mollie_mode_unknown" };
    }
    const client = createMollieBillingClient();
    const result = await restoreDueLaunchOfferPrices(
      async ({ customerId, subscriptionId, amountValue, currency }) => {
        const current = await client.customerSubscriptions.get(subscriptionId, { customerId });
        if (current.status === "canceled" || current.status === "completed") {
          return;
        }
        const updated = await client.customerSubscriptions.update(subscriptionId, {
          customerId,
          amount: { currency, value: amountValue },
        });
        if (updated.amount?.value !== amountValue) {
          throw new Error("Mollie did not apply the list price.");
        }
      },
      mode === "live",
    );
    return { status: "ran", ...result };
  } catch (error) {
    return { status: "failed", error: error instanceof Error ? error.message : "unknown error" };
  }
}
