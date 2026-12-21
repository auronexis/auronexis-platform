/**
 * The /tools hub: lists every free calculator, is public and indexable, and is linked from the
 * footer, llms.txt and /resources.
 *
 * Run:
 *   node --experimental-strip-types --import ./scripts/_test-helpers/register-ts-alias.mjs --test scripts/tools-hub.test.mjs
 */
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { describe, it } from "node:test";
import { readSource } from "./_test-helpers/read-source.mjs";

const { FREE_TOOLS, TOOLS_HUB } = await import("@/lib/seo/tools-content");
const { PAGE_SEO } = await import("@/lib/seo/routes");
const { MARKETING_ROUTES, PUBLIC_SITEMAP_ROUTES } = await import("@/lib/company/company-links");
const { isMarketingPublicPath } = await import("@/lib/deployment/domain-routing");
const { isIndexablePublicRoute } = await import("@/lib/seo/route-catalog");

describe("tools hub", () => {
  it("lists every calculator page that exists under /tools", () => {
    const dirs = readdirSync("src/app/(marketing)/tools", { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `/tools/${entry.name}`)
      .sort();
    assert.deepEqual(FREE_TOOLS.map((tool) => tool.page.path).sort(), dirs);
  });

  it("is public, indexable and in the sitemap", () => {
    assert.equal(MARKETING_ROUTES.tools, "/tools");
    assert.ok(PUBLIC_SITEMAP_ROUTES.includes("/tools"));
    assert.ok(isMarketingPublicPath("/tools"));
    assert.ok(isIndexablePublicRoute("/tools"));
    assert.equal(PAGE_SEO["/tools"].title, TOOLS_HUB.seoTitle);
    assert.ok(`${TOOLS_HUB.seoTitle} | Auroranexis`.length <= 60);
    assert.ok(TOOLS_HUB.metaDescription.length <= 160, String(TOOLS_HUB.metaDescription.length));
  });

  it("is linked from the footer, llms.txt and /resources", () => {
    assert.match(readSource("src/lib/company/company-links.ts"), /href: MARKETING_ROUTES\.tools \}/);
    assert.match(readSource("src/lib/seo/llms-txt.ts"), /MARKETING_ROUTES\.tools\}/);
    assert.match(readSource("src/app/(marketing)/resources/page.tsx"), /FREE_TOOLS\.map/);
  });

  it("does not claim that nothing is sent anywhere", () => {
    const text = JSON.stringify(TOOLS_HUB) + readSource("src/app/(marketing)/tools/page.tsx");
    assert.doesNotMatch(text, /nothing you (type|enter) is (sent|stored)/i);
  });
});
