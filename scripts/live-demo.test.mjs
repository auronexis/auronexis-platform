/**
 * Public live demo (/demo): the sample numbers it shows, the honesty labels, and the route
 * registration that makes it public and indexable.
 *
 * Run:
 *   node --experimental-strip-types --import ./scripts/_test-helpers/register-ts-alias.mjs --test scripts/live-demo.test.mjs
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

const demo = await import("@/lib/demo/sample-workspace");
const { LIVE_DEMO_PAGE: page } = await import("@/lib/seo/demo-content");
const { PAGE_SEO } = await import("@/lib/seo/routes");
const { MARKETING_ROUTES, PUBLIC_SITEMAP_ROUTES } = await import("@/lib/company/company-links");
const { isMarketingPublicPath } = await import("@/lib/deployment/domain-routing");
const { isIndexablePublicRoute } = await import("@/lib/seo/route-catalog");

describe("sample workspace", () => {
  it("explains every score: 100 minus the listed signals, using the product's health bands", () => {
    for (const client of demo.DEMO_CLIENTS) {
      const lost = client.signals.reduce((sum, signal) => sum + signal.points, 0);
      assert.equal(demo.demoHealthScore(client), 100 - lost, client.name);
    }
    const byId = Object.fromEntries(demo.DEMO_CLIENTS.map((c) => [c.id, c]));
    assert.equal(demo.demoHealthLabel(byId["northwind-dental"]), "Watch");
    assert.equal(demo.demoHealthLabel(byId["keystone-retail"]), "Excellent");
  });

  it("puts the lowest health first", () => {
    const sorted = demo.sortByPriority(demo.DEMO_CLIENTS).map(demo.demoHealthScore);
    assert.deepEqual(sorted, [...sorted].sort((a, b) => a - b));
  });

  it("summarizes the portfolio from the same data", () => {
    const summary = demo.summarize(demo.DEMO_CLIENTS);
    assert.equal(summary.clients, 6);
    assert.equal(summary.needAttention, 2);
    assert.equal(summary.openCriticalIncidents, 1);
    assert.equal(summary.overdueReports, 1);
    assert.equal(summary.revenueAtRisk, 4200 + 6800);
    assert.equal(demo.summarize([]).averageSlaPercent, 0);
  });

  it("filters by client type", () => {
    assert.equal(demo.filterBySegment(demo.DEMO_CLIENTS, "msp").length, 2);
    assert.equal(demo.filterBySegment(demo.DEMO_CLIENTS, "all").length, 6);
  });

  it("drafts a client update only from the sample data", () => {
    const text = demo.draftClientUpdate(demo.DEMO_CLIENTS[0]);
    assert.match(text, /^Hi Northwind Dental Group team,/);
    assert.match(text, /71% of requests/);
    assert.doesNotMatch(text, /\(hiring client\)/);
    assert.doesNotMatch(demo.draftClientUpdate(demo.DEMO_CLIENTS[2]), /\(hiring client\) team/);
  });
});

describe("live demo page", () => {
  it("says the data is invented and nothing is stored", () => {
    const source = readSource("src/app/(marketing)/demo/page.tsx");
    assert.match(source, /All clients, people and numbers in this demo are invented/);
    assert.match(readSource("src/components/marketing/live-demo.tsx"), /Sample data/);
    assert.ok(page.faq.some((item) => /No\. The demo runs entirely in your browser/.test(item.answer)));
  });

  it("has a short title and a meta description within limits", () => {
    assert.ok(`${page.seoTitle} | Auroranexis`.length <= 60, page.seoTitle);
    assert.ok(page.metaDescription.length <= 160, `${page.metaDescription.length} characters`);
  });

  it("is public, indexable, in the sitemap and linked from home, footer and llms.txt", () => {
    const path = MARKETING_ROUTES.liveDemo;
    assert.equal(path, "/demo");
    assert.ok(PUBLIC_SITEMAP_ROUTES.includes(path));
    assert.ok(isMarketingPublicPath(path));
    assert.ok(isIndexablePublicRoute(path));
    assert.equal(PAGE_SEO[path].title, page.seoTitle);
    assert.match(readSource("src/app/(marketing)/page.tsx"), /href=\{MARKETING_ROUTES\.liveDemo\}/);
    assert.match(readSource("src/lib/company/company-links.ts"), /href: MARKETING_ROUTES\.liveDemo/);
    assert.match(readSource("src/lib/seo/llms-txt.ts"), /MARKETING_ROUTES\.liveDemo/);
  });
});
