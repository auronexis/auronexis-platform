import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { MarketingHero } from "@/components/marketing/marketing-hero";
import { MarketingCta } from "@/components/marketing/marketing-cta";
import {
  MarketingFaq,
  MarketingSection,
} from "@/components/marketing/marketing-sections";
import { createPageMetadataForPath } from "@/lib/seo";
import { AGENCYANALYTICS_ALTERNATIVE as page } from "@/lib/seo/comparison-content";
import { JsonLdScript, breadcrumbJsonLd, faqJsonLd } from "@/lib/marketing/seo";
import { cn } from "@/lib/utils/cn";
import { focusRing } from "@/lib/ui/tokens";
import { resolveCanonicalBaseUrl } from "@/lib/company/company-seo";
import type { ComparisonRow } from "@/lib/seo/comparison-content";

export const metadata: Metadata = createPageMetadataForPath(page.path);

/** ItemList of the alternatives shown on the page, in the same order as the visible list. */
function alternativesItemListJsonLd() {
  const base = resolveCanonicalBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: page.otherAlternatives.heading,
    numberOfItems: page.otherAlternatives.items.length,
    itemListElement: page.otherAlternatives.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: new URL(item.href, base).toString(),
    })),
  };
}

function ComparisonTable({
  rows,
  caption,
}: {
  rows: readonly ComparisonRow[];
  caption: string;
}) {
  return (
    <>
      {/* Phones: one card per criterion instead of a wide table. */}
      <div className="space-y-3 md:hidden">
        <p className="text-xs text-primary-foreground/65">{caption}</p>
        {rows.map((row) => (
          <div
            key={row.criterion}
            className="rounded-xl border border-white/10 p-4 text-sm"
          >
            <p className="font-semibold text-white">{row.criterion}</p>
            <p className="mt-2 text-primary-foreground/80">
              <span className="font-medium text-primary-foreground">
                {page.competitorName}:{" "}
              </span>
              {row.competitor}
            </p>
            <p className="mt-1 text-primary-foreground/80">
              <span className="font-medium text-primary-foreground">
                Auroranexis:{" "}
              </span>
              {row.auroranexis}
            </p>
          </div>
        ))}
      </div>
      <div className="hidden max-w-full overflow-x-auto rounded-xl border border-white/10 md:block">
        <table className="min-w-full text-left text-sm text-primary-foreground/85">
          <caption className="px-4 py-3 text-left text-xs text-primary-foreground/65">
            {caption}
          </caption>
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-primary-foreground/70">
            <tr>
              <th scope="col" className="px-3 py-2 font-semibold">
                Criterion
              </th>
              <th scope="col" className="px-3 py-2 font-semibold">
                {page.competitorName}
              </th>
              <th scope="col" className="px-3 py-2 font-semibold">
                Auroranexis
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.criterion}
                className="border-t border-white/10 align-top"
              >
                <th
                  scope="row"
                  className="whitespace-nowrap px-3 py-2 font-medium text-white"
                >
                  {row.criterion}
                </th>
                <td className="px-3 py-2">{row.competitor}</td>
                <td className="px-3 py-2">{row.auroranexis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid max-w-3xl gap-2 text-sm text-primary-foreground/80">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden className="text-primary">
            •
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const linkClass = cn(
  "font-medium text-primary hover:underline",
  focusRing,
  "rounded",
);

export default function AgencyAnalyticsAlternativePage() {
  return (
    <MarketingShell>
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: page.title, path: page.path },
          ]),
          faqJsonLd(page.faq),
          alternativesItemListJsonLd(),
        ]}
      />

      <MarketingHero
        eyebrow="Comparison"
        title={page.title}
        description={page.description}
        primaryHref="/signup"
        primaryLabel="Start 7-day free trial"
        secondaryHref="/pricing"
        secondaryLabel="View pricing"
      />

      <MarketingSection title="Why teams look for an alternative">
        <p className="max-w-3xl text-base leading-relaxed text-primary-foreground/80">
          {page.intro}
        </p>
        <p className="mt-3 max-w-3xl text-xs text-primary-foreground/65">
          Facts checked on {page.checkedOn}. Sources are listed at the end of
          the page.
        </p>
      </MarketingSection>

      <MarketingSection
        title={page.otherAlternatives.heading}
        className="border-t border-white/10"
      >
        <p className="max-w-3xl text-sm leading-relaxed text-primary-foreground/80">
          {page.otherAlternatives.intro}
        </p>
        <h3 className="mt-6 text-base font-semibold text-white">
          Quick comparison
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">
              AgencyAnalytics alternatives compared by best use, pricing model and free option
            </caption>
            <thead className="bg-white/5 text-primary-foreground">
              <tr>
                <th scope="col" className="p-3 font-semibold">Tool</th>
                <th scope="col" className="p-3 font-semibold">Fits</th>
                <th scope="col" className="p-3 font-semibold">Pricing model</th>
                <th scope="col" className="p-3 font-semibold">Free plan or trial</th>
              </tr>
            </thead>
            <tbody className="text-primary-foreground/80">
              {page.otherAlternatives.items.map((item) => (
                <tr key={item.name} className="border-t border-white/10">
                  <th scope="row" className="p-3 font-medium text-white">
                    {item.name}
                  </th>
                  <td className="p-3">{item.label.replace(/^For /, "")}</td>
                  <td className="p-3">{item.pricingModel}</td>
                  <td className="p-3">{item.freeOption}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="mt-6 text-base font-semibold text-white">
          {page.otherAlternatives.method.heading}
        </h3>
        <ul className="mt-2 max-w-3xl list-disc space-y-1 pl-5 text-sm text-primary-foreground/80">
          {page.otherAlternatives.method.items.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-2 max-w-3xl text-xs text-primary-foreground/65">
          {page.otherAlternatives.method.note}
        </p>
        <ol className="mt-6 grid gap-3 md:grid-cols-2">
          {page.otherAlternatives.items.map((item, index) => (
            <li
              key={item.name}
              className="rounded-xl border border-white/10 p-4 text-sm"
            >
              <h3 className="font-semibold text-white">
                {index + 1}. {item.name}: {item.label.charAt(0).toLowerCase() + item.label.slice(1)}
              </h3>
              <p className="mt-2 text-primary-foreground/80">
                <span className="font-medium text-primary-foreground">Best for: </span>
                {item.bestFor}
              </p>
              <p className="mt-1 text-primary-foreground/80">
                <span className="font-medium text-primary-foreground">Pricing: </span>
                {item.pricing}
              </p>
              <p className="mt-1 text-primary-foreground/80">
                <span className="font-medium text-primary-foreground">Watch out for: </span>
                {item.watchOut}
              </p>
              {item.href.startsWith("http") ? (
                <a
                  href={item.href}
                  rel="nofollow noopener noreferrer"
                  target="_blank"
                  className={cn(linkClass, "mt-2 inline-block text-xs")}
                >
                  {item.name} pricing page
                </a>
              ) : (
                <Link
                  href={item.href}
                  className={cn(linkClass, "mt-2 inline-block text-xs")}
                >
                  Auroranexis pricing
                </Link>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-3 max-w-3xl text-xs text-primary-foreground/65">
          Checked on {page.otherAlternatives.checkedOn}. Entry prices only; check
          each vendor for current terms.
        </p>
      </MarketingSection>

      <MarketingSection
        title={page.pricingSnapshot.heading}
        className="border-t border-white/10"
      >
        <p className="max-w-3xl text-sm leading-relaxed text-primary-foreground/80">
          {page.pricingSnapshot.intro}
        </p>
        <div className="mt-4">
          <Bullets items={page.pricingSnapshot.items} />
        </div>
        <p className="mt-3 max-w-3xl text-xs text-primary-foreground/65">
          Checked on {page.pricingSnapshot.checkedOn} on{" "}
          <a
            href={page.pricingSnapshot.sourceHref}
            rel="nofollow noopener noreferrer"
            target="_blank"
            className={linkClass}
          >
            AgencyAnalytics&apos; pricing page
          </a>
          .
        </p>
      </MarketingSection>

      <MarketingSection
        title={`${page.competitorName} vs Auroranexis`}
        className="border-t border-white/10"
      >
        <ComparisonTable
          rows={page.rows}
          caption={`Based on each vendor's public website, checked ${page.checkedOn}. "Not listed" means the feature does not appear in ${page.competitorName}'s published feature list.`}
        />
      </MarketingSection>

      <MarketingSection
        title={page.costExample.heading}
        className="border-t border-white/10"
      >
        <ComparisonTable
          rows={page.costExample.rows}
          caption={page.costExample.note}
        />
      </MarketingSection>

      <MarketingSection
        title={`When ${page.competitorName} is the better choice`}
        className="border-t border-white/10"
      >
        <Bullets items={page.chooseCompetitor} />
      </MarketingSection>

      <MarketingSection
        title="When Auroranexis fits better"
        className="border-t border-white/10"
      >
        <Bullets items={page.chooseAuroranexis} />
      </MarketingSection>

      <MarketingSection title="Using both" className="border-t border-white/10">
        <p className="max-w-3xl text-sm leading-relaxed text-primary-foreground/80">
          {page.together}
        </p>
      </MarketingSection>

      <MarketingSection title="FAQ" className="border-t border-white/10">
        <MarketingFaq items={page.faq} />
      </MarketingSection>

      <MarketingSection
        title="Sources and method"
        className="border-t border-white/10"
      >
        <ul className="grid max-w-3xl gap-2 text-sm">
          {page.sources.map((source) => (
            <li key={source.href}>
              {source.href.startsWith("http") ? (
                <a
                  href={source.href}
                  rel="nofollow noopener noreferrer"
                  target="_blank"
                  className={linkClass}
                >
                  {source.label}
                </a>
              ) : (
                <Link href={source.href} className={linkClass}>
                  {source.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-xs text-primary-foreground/65">
          {page.trademarkNote}
        </p>
      </MarketingSection>

      <MarketingSection title="Related" className="border-t border-white/10">
        <ul className="grid max-w-3xl gap-2 text-sm sm:grid-cols-2">
          {page.relatedLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </MarketingSection>

      <MarketingCta
        title="See your client portfolio in one place"
        description="Start on the Free plan for up to 5 clients, with a 7-day Business trial included. No payment details needed."
        href="/signup"
        label="Start free trial"
      />
    </MarketingShell>
  );
}
