/**
 * Bing flagged short meta descriptions (Dec 2026); the monthly report guide links a Word template.
 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

test("docs pages flagged by Bing have a 120-155 character seoDescription", () => {
  for (const [file, slugs] of [
    ["src/lib/docs/pages/operations.ts", ["reports", "incidents"]],
    ["src/lib/docs/pages/extras.ts", ["white-label", "compliance"]],
    ["src/lib/docs/pages/account.ts", ["api", "billing"]],
  ]) {
    const source = readSource(file);
    for (const slug of slugs) {
      const match = source.match(new RegExp(`slug: "${slug}",\\n  seoDescription:\\n    "([^"]+)"`));
      assert.ok(match, `${slug} has seoDescription`);
      assert.ok(match[1].length >= 120 && match[1].length <= 155, `${slug}: ${match[1].length}`);
    }
  }
  assert.match(readSource("src/app/docs/[slug]/page.tsx"), /doc\.seoDescription \?\? doc\.description/);
});

test("monthly client report Word template exists, is linked and publicly allowed", () => {
  assert.ok(existsSync("public/downloads/templates/monthly-client-report-template.docx"));
  assert.match(readSource("src/lib/seo/guides-content.ts"), /\/downloads\/templates\/monthly-client-report-template\.docx/);
  assert.match(readSource("src/lib/supabase/middleware.ts"), /\(\?:csv\|docx\)/);
  assert.match(readSource("src/components/marketing/guide-page-view.tsx"), /startsWith\("\/downloads\/"\)/);
});

test("AgencyAnalytics alternatives have a quick-comparison label, model, free option and limit", () => {
  const source = readSource("src/lib/seo/comparison-content.ts");
  assert.equal((source.match(/pricingModel: "/g) ?? []).length, 10);
  assert.equal((source.match(/watchOut: "/g) ?? []).length, 10);
  assert.match(source, /How we compared these tools/);
  assert.match(readSource("src/app/(marketing)/alternatives/agencyanalytics/page.tsx"), /Quick comparison/);
});
