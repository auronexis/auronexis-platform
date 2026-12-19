import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { MarketingHero } from "@/components/marketing/marketing-hero";
import { MarketingSection } from "@/components/marketing/marketing-sections";
import { MarketingCtaSection } from "@/components/marketing/marketing-cta-section";
import { createPageMetadataForPath } from "@/lib/seo";
import { JsonLdScript } from "@/lib/marketing/seo";
import { collectionPageGraphJsonLd } from "@/lib/seo/geo-schema";
import { FREE_TOOLS, TOOLS_HUB } from "@/lib/seo/tools-content";
import { MARKETING_ROUTES } from "@/lib/company/company-links";
import { cn } from "@/lib/utils/cn";
import { focusRing } from "@/lib/ui/tokens";

export const metadata: Metadata = createPageMetadataForPath(MARKETING_ROUTES.tools);

export default function ToolsHubPage() {
  return (
    <MarketingShell>
      <JsonLdScript
        data={collectionPageGraphJsonLd({
          title: TOOLS_HUB.title,
          description: TOOLS_HUB.metaDescription,
          path: TOOLS_HUB.path,
          items: FREE_TOOLS.map(({ page, summary }) => ({
            name: page.title,
            path: page.path,
            description: summary,
          })),
        })}
      />

      <MarketingHero
        eyebrow="Free tools"
        title={TOOLS_HUB.title}
        description={TOOLS_HUB.description}
        primaryHref={FREE_TOOLS[0].page.path}
        primaryLabel="MSP pricing calculator"
        secondaryHref={MARKETING_ROUTES.guides}
        secondaryLabel="Read the guides"
      />

      <MarketingSection title="Calculators">
        <ul className="grid gap-4 md:grid-cols-2">
          {FREE_TOOLS.map(({ page, summary }) => (
            <li key={page.path}>
              <Link
                href={page.path}
                className={cn(
                  "block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-primary/25",
                  focusRing,
                )}
              >
                <h2 className="text-lg font-semibold text-white">{page.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{summary}</p>
                <span className="mt-4 inline-block text-sm font-medium text-primary">Open calculator →</span>
              </Link>
            </li>
          ))}
        </ul>
      </MarketingSection>

      <MarketingSection
        title="How these calculators work"
        className="border-t border-white/10"
      >
        <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-primary-foreground/80">
          <p>
            Each calculator does its maths in your browser. Auroranexis does not save the numbers you enter, and you
            do not need an account. The formulas and assumptions are written out on every page, so you can check the maths
            or rebuild it in your own spreadsheet.
          </p>
          <p>
            You are welcome to link to any calculator from your own articles, wikis or client documents. Each page has
            a ready-made link you can copy.
          </p>
        </div>
      </MarketingSection>

      <MarketingCtaSection
        title="From one-off numbers to every client, every week"
        description="Auroranexis keeps health scores, SLAs, incidents, risks, reporting and margin per client in one workspace. Try it on sample data first, no sign-up needed."
        primaryPreset="seePricing"
        secondaryPreset="startFreeTrial"
      />
    </MarketingShell>
  );
}
