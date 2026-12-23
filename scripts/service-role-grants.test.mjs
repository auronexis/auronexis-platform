/**
 * Every public table that server code reaches with createAdminClient() must be granted to
 * service_role in a migration. This project's default privileges do not give service_role
 * SELECT/INSERT/UPDATE on new tables, so a missing grant fails silently at runtime
 * ("permission denied for table ...") — that is how the trial and launch offer broke (23.12.2026).
 *
 * Run:
 *   node --experimental-strip-types --import ./scripts/_test-helpers/register-ts-alias.mjs --test scripts/service-role-grants.test.mjs
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";

const migrations = readdirSync("supabase/migrations")
  .filter((name) => name.endsWith(".sql"))
  .map((name) => readFileSync(`supabase/migrations/${name}`, "utf8"))
  .join("\n")
  .toLowerCase();

function hasGrant(table, privilege) {
  const pattern = new RegExp(
    `grant\\s+([a-z,\\s]*\\b(${privilege}|all)\\b[a-z,\\s]*)on\\s+(table\\s+)?public\\.${table}\\b[^;]*to\\s+[^;]*\\bservice_role\\b`,
  );
  return pattern.test(migrations);
}

const REQUIRED = {
  trial_claims: ["select", "insert", "delete"],
  launch_offer_redemptions: ["select", "insert", "update"],
  enterprise_requests: ["select", "update"],
};

describe("service_role grants", () => {
  for (const [table, privileges] of Object.entries(REQUIRED)) {
    it(`grants ${privileges.join(", ")} on ${table}`, () => {
      for (const privilege of privileges) {
        assert.ok(hasGrant(table, privilege), `${table}: ${privilege}`);
      }
    });
  }

  it("keeps the invoice number counter ungranted (SECURITY DEFINER only)", () => {
    assert.ok(!hasGrant("sales_invoice_number_counters", "select"));
  });

  it("grants nothing new to anon or authenticated in the fix", () => {
    const fix = readFileSync(
      "supabase/migrations/20261223120000_service_role_grants_trial_launch_enterprise.sql",
      "utf8",
    ).toLowerCase();
    assert.doesNotMatch(fix.replace(/--.*$/gm, ""), /\b(anon|authenticated)\b/);
  });
});
