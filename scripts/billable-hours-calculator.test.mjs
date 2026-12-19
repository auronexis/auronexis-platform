/**
 * The free billable hours, utilization & retainer rate calculator (/tools/billable-hours-calculator):
 * the maths, the numbers quoted in the page copy, and the route registration.
 *
 * Run:
 *   node --experimental-strip-types --import ./scripts/_test-helpers/register-ts-alias.mjs --test scripts/billable-hours-calculator.test.mjs
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

const calc = await import("@/lib/tools/billable-hours-calculator");
const { BILLABLE_HOURS_CALCULATOR_PAGE: page } = await import("@/lib/seo/tools-content");
const { PAGE_SEO } = await import("@/lib/seo/routes");
const { MARKETING_ROUTES, PUBLIC_SITEMAP_ROUTES } = await import("@/lib/company/company-links");
const { isMarketingPublicPath } = await import("@/lib/deployment/domain-routing");
const { isIndexablePublicRoute } = await import("@/lib/seo/route-catalog");

describe("billable hours maths", () => {
  it("computes utilization", () => {
    assert.equal(calc.utilizationRate(30, 40), 75);
    assert.throws(() => calc.utilizationRate(45, 40), calc.HoursInputError);
    assert.throws(() => calc.utilizationRate(10, 0), calc.HoursInputError);
  });

  it("computes yearly capacity", () => {
    const one = calc.billableCapacity({ hoursPerWeek: 40, weeksOff: 6, targetUtilizationPercent: 75, hourlyRate: 95 });
    assert.equal(one.availableHours, 1840);
    assert.equal(one.billableHours, 1380);
    assert.equal(one.billableHoursPerWeek, 30);
    assert.equal(one.revenueCapacity, 131100);
    const team = calc.billableCapacity({ hoursPerWeek: 40, weeksOff: 6, targetUtilizationPercent: 75, hourlyRate: 95, people: 3 });
    assert.equal(team.billableHours, 4140);
    assert.equal(team.billableHoursPerWeek, 30);
    assert.throws(() => calc.billableCapacity({ hoursPerWeek: 40, weeksOff: 52, targetUtilizationPercent: 75, hourlyRate: 95 }));
  });

  it("computes the real hourly rate and margin of a retainer", () => {
    const r = calc.retainerEconomics({ monthlyFee: 3000, hoursSpent: 40, costPerHour: 45, targetRate: 95 });
    assert.equal(r.effectiveRate, 75);
    assert.equal(r.deliveryCost, 1800);
    assert.equal(r.margin, 40);
    assert.equal(r.feeAtTargetRate, 3800);
    assert.equal(r.gapToTarget, 800);
    const noTarget = calc.retainerEconomics({ monthlyFee: 3000, hoursSpent: 40, costPerHour: 45 });
    assert.equal(noTarget.gapToTarget, null);
  });

  it("builds the reference table", () => {
    const row = calc.UTILIZATION_REFERENCE_TABLE.find((entry) => entry.utilization === 75);
    assert.equal(row.billablePerYear, "1,380");
    assert.equal(row.billablePerWeek, "30");
  });
});

describe("billable hours calculator copy", () => {
  it("quotes the same numbers the maths produces", () => {
    const text = JSON.stringify(page);
    for (const figure of ["75%", "1,840 h", "1,380", "30 h", "€131,100", "€75", "40%", "2,080"]) {
      assert.ok(text.includes(figure), figure);
    }
    assert.equal(52 * 40, 2080);
  });

  it("has a short title and a meta description within limits", () => {
    assert.ok(`${page.seoTitle} | Auroranexis`.length <= 60, page.seoTitle);
    assert.ok(page.metaDescription.length <= 160, `${page.metaDescription.length} characters`);
    assert.ok(page.faq.length >= 5);
  });

  it("makes no unverifiable benchmark claims", () => {
    const text = JSON.stringify(page).toLowerCase();
    for (const banned of ["studies show", "guarantee", "case study", "testimonial", "industry average", "% of agencies"]) {
      assert.ok(!text.includes(banned), banned);
    }
  });
});

describe("billable hours calculator route", () => {
  const path = MARKETING_ROUTES.billableHoursCalculator;

  it("is public, indexable and in the sitemap", () => {
    assert.equal(path, "/tools/billable-hours-calculator");
    assert.ok(PUBLIC_SITEMAP_ROUTES.includes(path));
    assert.ok(isMarketingPublicPath(path));
    assert.ok(isIndexablePublicRoute(path));
    assert.equal(PAGE_SEO[path].title, page.seoTitle);
  });

  it("is linked from the footer, llms.txt and the profitability guide", () => {
    assert.match(readSource("src/lib/company/company-links.ts"), /href: MARKETING_ROUTES\.billableHoursCalculator/);
    assert.match(readSource("src/lib/seo/llms-txt.ts"), /MARKETING_ROUTES\.billableHoursCalculator/);
    assert.match(readSource("src/lib/seo/guides-content.ts"), /MARKETING_ROUTES\.billableHoursCalculator/);
  });

  it("renders the reference table on the server and the widget on the client", () => {
    const pageSource = readSource("src/app/(marketing)/tools/billable-hours-calculator/page.tsx");
    assert.match(pageSource, /UTILIZATION_REFERENCE_TABLE\.map/);
    assert.doesNotMatch(pageSource, /^"use client"/);
    assert.match(readSource("src/components/marketing/billable-hours-calculator.tsx"), /^"use client"/);
  });
});
