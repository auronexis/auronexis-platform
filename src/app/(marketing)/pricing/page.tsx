import type { Metadata } from "next";
import { createPageMetadataForPath } from "@/lib/seo";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ConversionTracker } from "@/components/analytics/conversion-tracker";
import { AuthAwareMarketingLink } from "@/components/marketing/auth-aware-marketing-link";
import { NewsletterSignupForm } from "@/components/marketing/newsletter-signup-form";
import { MarketingHero } from "@/components/marketing/marketing-hero";
import { MarketingComparisonTable } from "@/components/marketing/marketing-comparison-table";
import { MarketingCtaSection } from "@/components/marketing/marketing-cta-section";
import { MarketingPlanCta } from "@/components/marketing/marketing-plan-cta";
import { MarketingSection } from "@/components/marketing/marketing-sections";
import { LaunchOfferBanner } from "@/components/marketing/launch-offer-banner";
import {
  INVITE_ONLY_PROGRAMS_NOTE,
  PUBLIC_FREE_PLAN,
  PLAN_COMPARISON_ROWS,
  PUBLIC_PRICING_NOTE,
} from "@/lib/marketing/content";
import { loadPublicPricingPlanViews } from "@/lib/marketing/public-pricing";
import { MARKETING_ROUTES, SALES_EMAIL } from "@/lib/company/contact";
import { JsonLdScript, pricingPageJsonLd } from "@/lib/marketing/seo";
import { pricingGraphJsonLd } from "@/lib/seo/geo-schema";
import { cn } from "@/lib/utils/cn";
import { focusRing } from "@/lib/ui/tokens";

export const metadata: Metadata = createPageMetadataForPath("/pricing");

/** Launch places left are read from the database; refresh every 10 minutes. */
export const revalidate = 600;

export default async function PublicPricingPage() {
  const { plans } = await loadPublicPricingPlanViews();

  return (
    <MarketingShell>
      <JsonLdScript data={pricingGraphJsonLd(pricingPageJsonLd())} />
      <ConversionTracker event="pricing_view" />
      <MarketingHero
        eyebrow="Pricing"
        title="Pricing for client operations software"
        description="Start free with up to 5 clients, or choose a monthly plan in EUR for client health scores, SLA tracking, incident records, and automated client reporting. Pick the plan that fits the number of clients you serve."
        primaryHref="/signup"
        primaryLabel="Start free"
        secondaryHref="/login"
        secondaryLabel="Sign in"
      />
      <MarketingSection title="Plans for multi-client operators">
        <p className="mb-6 max-w-3xl text-sm text-muted">
          Built for multi-client operators evaluating{" "}
          <AuthAwareMarketingLink href="/solutions/customer-health-score" className="font-medium text-primary hover:underline">
            customer health score software for MSPs
          </AuthAwareMarketingLink>
          ,{" "}
          <AuthAwareMarketingLink href="/solutions/sla-management" className="font-medium text-primary hover:underline">
            SLA tracking for MSPs
          </AuthAwareMarketingLink>
          ,{" "}
          <AuthAwareMarketingLink href="/solutions/ai-reporting" className="font-medium text-primary hover:underline">
            automated client reporting for agencies
          </AuthAwareMarketingLink>
          ,{" "}
          <AuthAwareMarketingLink href="/solutions/incident-management" className="font-medium text-primary hover:underline">
            NIS2 incident management for IT service providers
          </AuthAwareMarketingLink>
          , and{" "}
          <AuthAwareMarketingLink href="/features/profitability" className="font-medium text-primary hover:underline">
            portfolio profitability reporting
          </AuthAwareMarketingLink>
          .
        </p>
        <p className="mb-6 max-w-3xl rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm">
          <span className="font-semibold">Try it free for 7 days.</span> Every new workspace starts with a
          7-day trial of the Business plan (up to 10 clients). No credit card, no payment details, and the trial
          ends automatically. Afterwards your workspace stays on the Free plan (up to 5 clients). Nothing is
          charged unless you choose a paid plan.{" "}
          <AuthAwareMarketingLink href="/signup" className="font-medium text-primary hover:underline">
            Start your free trial
          </AuthAwareMarketingLink>
        </p>
        <LaunchOfferBanner />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <article className="relative rounded-2xl border border-border-subtle bg-surface-1 p-6 shadow-sm">
            <h3 className="text-lg font-semibold">{PUBLIC_FREE_PLAN.name}</h3>
            <p className="mt-2 text-3xl font-semibold tracking-tight">
              {PUBLIC_FREE_PLAN.price}
              <span className="text-base font-normal text-muted">{PUBLIC_FREE_PLAN.period}</span>
            </p>
            <p className="mt-3 text-sm text-muted">{PUBLIC_FREE_PLAN.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {PUBLIC_FREE_PLAN.highlights.map((highlight) => (
                <li key={highlight}>• {highlight}</li>
              ))}
            </ul>
            <MarketingPlanCta planName={PUBLIC_FREE_PLAN.name} />
          </article>
          {plans.map((plan) => (
            <article
              key={plan.productPath}
              className={cn(
                "relative rounded-2xl border border-border-subtle bg-surface-1 p-6 shadow-sm",
                plan.featured && "border-primary/20 ring-1 ring-primary/10",
              )}
            >
              {plan.featured ? (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Recommended
                </span>
              ) : null}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-2 text-3xl font-semibold tracking-tight">
                {plan.price}
                <span className="text-base font-normal text-muted">{plan.period}</span>
              </p>
              <p className="mt-3 text-sm text-muted">{plan.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {plan.highlights.map((highlight) => (
                  <li key={highlight}>• {highlight}</li>
                ))}
              </ul>
              <MarketingPlanCta planName={plan.name} />
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm text-muted">{PUBLIC_PRICING_NOTE}</p>
        <p className="mt-2 max-w-3xl text-sm text-muted">{INVITE_ONLY_PROGRAMS_NOTE}</p>
        <p className="mt-4 text-sm text-muted">
          Existing customers can compare plans and upgrade in{" "}
          <AuthAwareMarketingLink href="/settings/plans" className="font-medium text-primary hover:underline">
            workspace billing
          </AuthAwareMarketingLink>
          . Enterprise questions?{" "}
          <AuthAwareMarketingLink
            href={MARKETING_ROUTES.contact}
            contactIntent="enterprise"
            className={cn("font-medium text-primary hover:underline", focusRing, "rounded")}
          >
            Contact Sales
          </AuthAwareMarketingLink>{" "}
          at{" "}
          <a href={`mailto:${SALES_EMAIL}`} className="font-medium text-primary hover:underline">
            {SALES_EMAIL}
          </a>
          .
        </p>
      </MarketingSection>
      <MarketingSection title="Compare capabilities" id="compare" className="border-t border-white/10">
        <MarketingComparisonTable rows={PLAN_COMPARISON_ROWS} />
      </MarketingSection>
      <MarketingSection title="Product updates" className="border-t border-white/10 bg-white/[0.02]">
        <p className="mb-4 max-w-2xl text-sm text-primary-foreground/75">
          Subscribe for launch updates and release notes.
        </p>
        <NewsletterSignupForm />
      </MarketingSection>
      <MarketingCtaSection
        title="Ready to standardize client operations?"
        description="Start a 7-day free trial, invite your team, and connect your first clients. No credit card needed, and the Free plan stays available afterwards."
        primaryPreset="startFreeTrial"
        secondaryPreset="contactSales"
      />
    </MarketingShell>
  );
}
