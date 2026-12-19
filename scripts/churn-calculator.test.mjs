/**
 * The free churn rate, retention & LTV calculator (/tools/churn-rate-calculator): the maths, the
 * numbers quoted in the page copy, and the route registration that makes the page public and indexable.
 *
 * Run:
 *   node --experimental-strip-types --import ./scripts/_test-helpers/register-ts-alias.mjs --test scripts/churn-calculator.test.mjs
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

const calc = await import("@/lib/tools/churn-calculator");
const { CHURN_CALCULATOR_PAGE: page } = await import("@/lib/seo/tools-content");
const { PAGE_SEO } = await import("@/lib/seo/routes");
const { MARKETING_ROUTES, PUBLIC_SITEMAP_ROUTES } = await import("@/lib/company/company-links");
const { isMarketingPublicPath } = await import("@/lib/deployment/domain-routing");
const { isIndexablePublicRoute } = await import("@/lib/seo/route-catalog");

describe("churn maths", () => {
  it("computes client retention and churn without counting new clients", () => {
    const result = calc.clientRetention(40, 6, 42);
    assert.equal(result.retained, 36);
    assert.equal(result.lost, 4);
    assert.equal(calc.formatRate(result.retentionRate), "90%");
    assert.equal(calc.formatRate(result.churnRate), "10%");
  });

  it("rejects impossible client counts", () => {
    assert.throws(() => calc.clientRetention(0, 0, 0), calc.ChurnInputError);
    assert.throws(() => calc.clientRetention(10, 5, 3), calc.ChurnInputError);
    assert.throws(() => calc.clientRetention(10, 0, 12), calc.ChurnInputError);
    assert.throws(() => calc.clientRetention(10.5, 0, 10), calc.ChurnInputError);
  });

  it("computes NRR, GRR and revenue churn", () => {
    const result = calc.revenueRetention({ startingRevenue: 60000, expansion: 4000, contraction: 1500, churned: 5000 });
    assert.equal(result.endingRevenue, 57500);
    assert.equal(calc.formatRate(result.netRevenueRetention), "95.83%");
    assert.equal(calc.formatRate(result.grossRevenueRetention), "89.17%");
    assert.equal(calc.formatRate(result.grossRevenueChurn), "10.83%");
    assert.throws(
      () => calc.revenueRetention({ startingRevenue: 100, expansion: 0, contraction: 60, churned: 50 }),
      calc.ChurnInputError,
    );
  });

  it("compounds monthly churn instead of multiplying by 12", () => {
    assert.equal(calc.formatRate(calc.compoundChurn(2, 12)), "21.53%");
    assert.equal(calc.formatRate(calc.compoundChurn(5, 12), 1), "46%");
    assert.equal(calc.averageLifetimePeriods(2), 50);
    assert.equal(calc.averageLifetimePeriods(0), Number.POSITIVE_INFINITY);
  });

  it("computes client lifetime value", () => {
    const result = calc.clientLifetimeValue({ monthlyRevenuePerClient: 1500, grossMarginPercent: 60, monthlyChurnPercent: 2 });
    assert.equal(result.lifetimeMonths, 50);
    assert.equal(result.lifetimeRevenue, 75000);
    assert.equal(result.lifetimeGrossProfit, 45000);
    assert.equal(calc.formatMoney(result.lifetimeGrossProfit), "€45,000");
    assert.throws(
      () => calc.clientLifetimeValue({ monthlyRevenuePerClient: 1500, grossMarginPercent: 60, monthlyChurnPercent: 0 }),
      calc.ChurnInputError,
    );
  });

  it("builds the monthly-to-annual reference table", () => {
    const two = calc.MONTHLY_TO_ANNUAL_TABLE.find((row) => row.monthly === 2);
    assert.equal(two.annualChurn, "21.5%");
    assert.equal(two.annualRetention, "78.5%");
    assert.equal(two.lifetime, "50 months");
  });
});

describe("churn calculator copy", () => {
  it("quotes the same numbers the maths produces", () => {
    const text = JSON.stringify(page);
    for (const figure of ["90%", "10%", "95.83%", "89.17%", "21.53%", "€45,000", "50 months", "21.5%", "46%"]) {
      assert.ok(text.includes(figure), figure);
    }
  });

  it("has a short title and a meta description within limits", () => {
    assert.ok(`${page.seoTitle} | Auroranexis`.length <= 60, page.seoTitle);
    assert.ok(page.metaDescription.length <= 160, `${page.metaDescription.length} characters`);
    assert.ok(page.faq.length >= 5);
  });

  it("makes no unverifiable benchmark claims", () => {
    const text = JSON.stringify(page).toLowerCase();
    for (const banned of ["studies show", "guarantee", "case study", "testimonial", "industry average"]) {
      assert.ok(!text.includes(banned), banned);
    }
  });
});

describe("churn calculator route", () => {
  const path = MARKETING_ROUTES.churnCalculator;

  it("is public, indexable and in the sitemap", () => {
    assert.equal(path, "/tools/churn-rate-calculator");
    assert.ok(PUBLIC_SITEMAP_ROUTES.includes(path));
    assert.ok(isMarketingPublicPath(path));
    assert.ok(isIndexablePublicRoute(path));
    assert.equal(PAGE_SEO[path].title, page.seoTitle);
  });

  it("is linked from the footer, llms.txt, the churn guide and health score pages", () => {
    assert.match(readSource("src/lib/company/company-links.ts"), /href: MARKETING_ROUTES\.churnCalculator/);
    assert.match(readSource("src/lib/seo/llms-txt.ts"), /MARKETING_ROUTES\.churnCalculator/);
    assert.match(readSource("src/lib/seo/guides-content.ts"), /MARKETING_ROUTES\.churnCalculator/);
    assert.match(readSource("src/lib/seo/landing-content.ts"), /MARKETING_ROUTES\.churnCalculator/);
  });

  it("renders the reference table on the server and the widget on the client", () => {
    const pageSource = readSource("src/app/(marketing)/tools/churn-rate-calculator/page.tsx");
    assert.match(pageSource, /MONTHLY_TO_ANNUAL_TABLE\.map/);
    assert.doesNotMatch(pageSource, /^"use client"/);
    assert.match(readSource("src/components/marketing/churn-calculator.tsx"), /^"use client"/);
  });
});
