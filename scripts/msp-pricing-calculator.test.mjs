/**
 * The free MSP pricing calculator (/tools/msp-pricing-calculator): the maths, the numbers quoted in
 * the page copy, and the route registration.
 *
 * Run:
 *   node --experimental-strip-types --import ./scripts/_test-helpers/register-ts-alias.mjs --test scripts/msp-pricing-calculator.test.mjs
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

const calc = await import("@/lib/tools/msp-pricing-calculator");
const { MSP_PRICING_CALCULATOR_PAGE: page } = await import("@/lib/seo/tools-content");
const { PAGE_SEO } = await import("@/lib/seo/routes");
const { MARKETING_ROUTES, PUBLIC_SITEMAP_ROUTES } = await import("@/lib/company/company-links");
const { isMarketingPublicPath } = await import("@/lib/deployment/domain-routing");
const { isIndexablePublicRoute } = await import("@/lib/seo/route-catalog");

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} ≠ ${expected}`);

describe("MSP pricing maths", () => {
  it("builds the cost per user", () => {
    const cost = calc.unitCost({ supportHoursPerUnit: 0.75, loadedHourlyCost: 45, toolCostPerUnit: 18, overheadPerUnit: 12 });
    close(cost.labourCost, 33.75);
    close(cost.totalCost, 63.75);
    assert.throws(() => calc.unitCost({ supportHoursPerUnit: 0, loadedHourlyCost: 0, toolCostPerUnit: 0, overheadPerUnit: 0 }));
  });

  it("prices at a target margin and checks a price", () => {
    close(calc.priceAtMargin(63.75, 40), 106.25);
    assert.equal(calc.formatPrice(calc.priceAtMargin(63.75, 40)), "€106.25");
    close(calc.marginOfPrice(85, 63.75), 25);
    assert.ok(calc.marginOfPrice(50, 63.75) < 0);
    assert.throws(() => calc.priceAtMargin(63.75, 100), calc.PricingInputError);
  });

  it("does not confuse margin and markup", () => {
    close(63.75 * 1.4, 89.25);
    assert.equal(calc.marginFromMarkup(40).toFixed(2), "28.57");
    assert.equal(calc.markupFromMargin(40).toFixed(1), "66.7");
    close(calc.marginFromMarkup(calc.markupFromMargin(35)), 35);
  });

  it("values a client agreement", () => {
    const quote = calc.clientQuote({ units: 25, pricePerUnit: 106.25, costPerUnit: 63.75 });
    close(quote.monthlyRevenue, 2656.25);
    close(quote.monthlyGrossProfit, 1062.5);
    close(quote.margin, 40);
    close(quote.annualContractValue, 31875);
    assert.equal(calc.formatPrice(quote.monthlyRevenue), "€2,656.25");
    assert.equal(calc.formatPrice(quote.monthlyGrossProfit), "€1,062.50");
    assert.throws(() => calc.clientQuote({ units: 0, pricePerUnit: 100, costPerUnit: 50 }));
  });

  it("builds the margin/markup table", () => {
    const row = calc.MARGIN_MARKUP_TABLE.find((entry) => entry.margin === 40);
    assert.equal(row.markup, "66.7%");
    assert.equal(row.marginIfUsedAsMarkup, "28.6%");
    assert.equal(calc.MARGIN_MARKUP_TABLE.find((entry) => entry.margin === 50).markup, "100%");
  });
});

describe("MSP pricing calculator copy", () => {
  it("quotes the same numbers the maths produces", () => {
    const text = JSON.stringify(page);
    for (const figure of ["€63.75", "€106.25", "€89.25", "28.57%", "66.7%", "25%", "€2,656.25", "€1,062.50"]) {
      assert.ok(text.includes(figure), figure);
    }
  });

  it("has a short title and a meta description within limits", () => {
    assert.ok(`${page.seoTitle} | Auroranexis`.length <= 60, page.seoTitle);
    assert.ok(page.metaDescription.length <= 160, `${page.metaDescription.length} characters`);
    assert.ok(page.faq.length >= 5);
  });

  it("makes no unsourced market price claims", () => {
    const text = JSON.stringify(page).toLowerCase();
    for (const banned of ["studies show", "guarantee", "case study", "testimonial", "industry average", "typically charge", "$"]) {
      assert.ok(!text.includes(banned), banned);
    }
  });
});

describe("MSP pricing calculator route", () => {
  const path = MARKETING_ROUTES.mspPricingCalculator;

  it("is public, indexable and in the sitemap", () => {
    assert.equal(path, "/tools/msp-pricing-calculator");
    assert.ok(PUBLIC_SITEMAP_ROUTES.includes(path));
    assert.ok(isMarketingPublicPath(path));
    assert.ok(isIndexablePublicRoute(path));
    assert.equal(PAGE_SEO[path].title, page.seoTitle);
  });

  it("is linked from the footer, llms.txt and the MSP use case", () => {
    assert.match(readSource("src/lib/company/company-links.ts"), /href: MARKETING_ROUTES\.mspPricingCalculator/);
    assert.match(readSource("src/lib/seo/llms-txt.ts"), /MARKETING_ROUTES\.mspPricingCalculator/);
    assert.match(readSource("src/lib/seo/audience-content.ts"), /MARKETING_ROUTES\.mspPricingCalculator/);
  });

  it("renders the reference table on the server and the widget on the client", () => {
    const pageSource = readSource("src/app/(marketing)/tools/msp-pricing-calculator/page.tsx");
    assert.match(pageSource, /MARGIN_MARKUP_TABLE\.map/);
    assert.doesNotMatch(pageSource, /^"use client"/);
    assert.match(readSource("src/components/marketing/msp-pricing-calculator.tsx"), /^"use client"/);
  });
});
