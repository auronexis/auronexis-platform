/**
 * Public Free plan — pricing card, Terms 10b, schema offer and FAQ must match
 * the starter (unpaid baseline) entitlements in src/lib/plans/features.ts.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

test("Free plan limits on pricing and in Terms match starter entitlements", () => {
  const features = readSource("src/lib/plans/features.ts");
  const seats = readSource("src/lib/seats/plans.ts");
  const content = readSource("src/lib/marketing/content.ts");
  const legal = readSource("src/lib/company/legal-content.ts");

  assert.match(features, /starter: \{\s*seats: 1,\s*max_clients: 5,/);
  assert.match(seats, /starter: 1,/);
  assert.match(features, /reports: "starter"/);
  assert.match(features, /pdf_export: "starter"/);
  assert.match(features, /customer_portal: "starter"/);
  assert.match(content, /"Up to 5 clients · 1 team member"/);
  assert.match(legal, /heading: "10b\. Free plan"/);
  assert.match(legal, /up to 5 clients and 1 team member/);
  assert.match(legal, /at least 30 days' notice/);
  assert.match(legal, /continues on the Free plan \(section 10b\)/);
});

test("pricing page renders the Free card and the trial falls back to Free", () => {
  const page = readSource("src/app/(marketing)/pricing/page.tsx");
  const cta = readSource("src/components/marketing/marketing-plan-cta.tsx");
  assert.match(page, /PUBLIC_FREE_PLAN\.highlights/);
  assert.match(page, /stays on the Free plan/);
  assert.match(cta, /planName === "Free"/);
  assert.match(cta, /Start free/);
});

test("structured data lists a zero-price Free offer and FAQ answers it", () => {
  const schema = readSource("src/lib/company/company-schema.ts");
  const faq = readSource("src/lib/marketing/faq-content.ts");
  assert.match(schema, /#offer-free/);
  assert.match(schema, /price: "0"/);
  assert.match(faq, /Is there a free plan\?/);
});
