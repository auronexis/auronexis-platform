/**
 * Pages that are close to Google's first page get contextual internal links, not only a footer link.
 * GSC 18.–20.12.2026: /alternatives/agencyanalytics live at #11 for "agencyanalytics alternatives",
 * /guides/automated-client-reporting at #19 for "client reporting".
 *
 * Run:
 *   node --experimental-strip-types --import ./scripts/_test-helpers/register-ts-alias.mjs --test scripts/priority-internal-links.test.mjs
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

const CONTENT_FILES = [
  "src/lib/seo/guides-content.ts",
  "src/lib/seo/audience-content.ts",
  "src/lib/seo/landing-content.ts",
  "src/lib/seo/tools-content.ts",
];

function linksTo(route) {
  const pattern = new RegExp(`\\{ label: "([^"]+)", href: ${route.replace(".", "\\.")} \\}`, "g");
  return CONTENT_FILES.flatMap((file) => [...readSource(file).matchAll(pattern)].map((m) => ({ file, label: m[1] })));
}

describe("priority internal links", () => {
  it("links the AgencyAnalytics comparison from at least three content pages", () => {
    const links = linksTo("MARKETING_ROUTES.agencyAnalyticsAlternative");
    assert.ok(links.length >= 3, JSON.stringify(links));
    assert.ok(links.every((link) => /agencyanalytics/i.test(link.label)), JSON.stringify(links));
  });

  it("uses 'client reporting' anchors for the client reporting guide, with some variety", () => {
    const labels = linksTo("GUIDE_ROUTES.automatedClientReporting").map((link) => link.label);
    assert.ok(labels.length >= 6, String(labels.length));
    assert.ok(labels.every((label) => /client reporting/i.test(label)), JSON.stringify(labels));
    assert.ok(new Set(labels).size >= 3, JSON.stringify(labels));
  });
});
