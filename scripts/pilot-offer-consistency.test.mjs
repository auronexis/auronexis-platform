/**
 * The pilot offer is described in many places: the pilot page, the homepage, guide pages,
 * page metadata, the Offer structured data, llms.txt and two FAQs. They must all make the same
 * promise, so they read it from src/lib/marketing/pilot-offer.ts.
 *
 * These tests check the generated output (metadata, JSON-LD, llms.txt, FAQ answers), not the
 * source text, so a rewording in pilot-offer.ts cannot leave one of them behind.
 *
 * Run:
 *   node --experimental-strip-types --import ./scripts/_test-helpers/register-ts-alias.mjs --test scripts/pilot-offer-consistency.test.mjs
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

const { PILOT_OFFER, PILOT_OFFER_INCLUDES_SENTENCE } = await import("@/lib/marketing/pilot-offer");
const { pilotProgramJsonLd } = await import("@/lib/company/company-schema");
const { buildLlmsTxt } = await import("@/lib/seo/llms-txt");
const { PAGE_SEO } = await import("@/lib/seo/routes");
const { FAQ_ALL_ITEMS } = await import("@/lib/marketing/faq-content");
const { FAQ_ITEMS, PILOT_PROGRAM } = await import("@/lib/marketing/content");
const { LAUNCH_OFFER } = await import("@/lib/marketing/launch-offer");
const { LAUNCH_OFFERS } = await import("@/lib/billing/launch-offers-policy");

const pilotFaqAnswers = [...FAQ_ALL_ITEMS, ...FAQ_ITEMS]
  .filter((item) => /pilot program/i.test(item.question))
  .map((item) => item.answer);

describe("pilot offer wording", () => {
  it("states the three key promises once, in the shared module", () => {
    assert.match(PILOT_OFFER.includes, /guided workspace setup with your own clients/);
    assert.match(PILOT_OFFER.includes, /weekly written check-ins/);
    assert.match(PILOT_OFFER.includes, /pilot terms agreed in writing/);
    assert.equal(PILOT_OFFER.applyTerms, "Applying is free and non-binding.");
    assert.equal(PILOT_OFFER_INCLUDES_SENTENCE.charAt(0), "G");
  });

  it("uses the shared wording in the Offer structured data", () => {
    const offer = pilotProgramJsonLd();
    assert.equal(offer["@type"], "Offer");
    assert.ok(offer.description.includes(PILOT_OFFER.includes));
    assert.ok(offer.description.includes(PILOT_OFFER.applyTerms));
  });

  it("llms.txt describes the launch pricing, no longer the pilot", () => {
    const llms = buildLlmsTxt();
    assert.ok(llms.includes(LAUNCH_OFFER.sentence));
    assert.ok(!llms.includes(PILOT_OFFER.invitation));
  });

  it("marketing launch prices match the prices checkout charges", () => {
    const fmt = (minor) => `€${minor / 100}`;
    assert.equal(LAUNCH_OFFER.professional.introPrice, fmt(LAUNCH_OFFERS.pro_launch.introAmountMinor));
    assert.equal(LAUNCH_OFFER.professional.months, LAUNCH_OFFERS.pro_launch.introMonths);
    assert.equal(LAUNCH_OFFER.professional.places, LAUNCH_OFFERS.pro_launch.limit);
    assert.equal(LAUNCH_OFFER.business.introPrice, fmt(LAUNCH_OFFERS.biz_launch.introAmountMinor));
    assert.equal(LAUNCH_OFFER.business.months, LAUNCH_OFFERS.biz_launch.introMonths);
    assert.equal(LAUNCH_OFFER.business.places, LAUNCH_OFFERS.biz_launch.limit);
  });

  it("uses the shared wording in the pilot page metadata, within the length limit", () => {
    const description = PAGE_SEO["/pilot-program"].description;
    assert.ok(description.includes(PILOT_OFFER.includes));
    assert.ok(description.length <= 160, `${description.length} characters`);
  });

  it("FAQs no longer promote the pilot", () => {
    assert.equal(pilotFaqAnswers.length, 0);
  });

  it("uses the shared terms in the application step", () => {
    assert.ok(PILOT_PROGRAM.steps[0].description.endsWith(PILOT_OFFER.applyTerms));
    assert.ok(PILOT_PROGRAM.discount.endsWith(PILOT_OFFER.applyTerms));
  });

  it("has no hand-written copy of the promises left in pages and components", () => {
    // Pages that still describe the pilot (the page itself stays, but /pilot-program redirects).
    const files = [
      "src/app/(marketing)/pilot-program/page.tsx",
      "src/lib/company/company-schema.ts",
      "src/lib/seo/routes.ts",
      "src/lib/marketing/content.ts",
    ];
    for (const file of files) {
      const source = readSource(file);
      assert.match(source, /@\/lib\/marketing\/pilot-offer/, `${file} imports the shared wording`);
      assert.doesNotMatch(source, /weekly written check-ins and pilot terms/, `${file} repeats the wording`);
      assert.doesNotMatch(source, /"[^"]*free and non-binding[^"]*"/, `${file} repeats the apply terms`);
    }
  });
});
