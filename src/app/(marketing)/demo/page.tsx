import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { MarketingHero } from "@/components/marketing/marketing-hero";
import { MarketingCta } from "@/components/marketing/marketing-cta";
import { MarketingFaq, MarketingSection } from "@/components/marketing/marketing-sections";
import { LiveDemo } from "@/components/marketing/live-demo";
import { createPageMetadataForPath } from "@/lib/seo";
import { LIVE_DEMO_PAGE as page } from "@/lib/seo/demo-content";
import { JsonLdScript, breadcrumbJsonLd, faqJsonLd } from "@/lib/marketing/seo";
import { cn } from "@/lib/utils/cn";
import { focusRing } from "@/lib/ui/tokens";

export const metadata: Metadata = createPageMetadataForPath(page.path);

const linkClass = cn("font-medium text-primary hover:underline", focusRing, "rounded");

export default function LiveDemoPage() {
  return (
    <MarketingShell>
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Live demo", path: page.path },
          ]),
          faqJsonLd(page.faq),
        ]}
      />

      <MarketingHero
        eyebrow="Live demo · no sign-up"
        title={page.title}
        description={page.description}
        primaryHref="#demo"
        primaryLabel="Open the demo"
        secondaryHref="/signup"
        secondaryLabel="Start 7-day free trial"
      />

      <MarketingSection id="demo" title="The morning view of a sample workspace" className="scroll-mt-24">
        <ol className="mb-6 grid max-w-4xl gap-2 text-sm text-primary-foreground/80 sm:grid-cols-2">
          {page.steps.map((step, index) => (
            <li key={step} className="flex gap-2">
              <span aria-hidden className="font-semibold text-primary">
                {index + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <LiveDemo />
        <p className="mt-4 text-xs text-primary-foreground/60">
          All clients, people and numbers in this demo are invented. The demo runs in your browser; nothing is stored
          or sent.
        </p>
      </MarketingSection>

      <MarketingSection title="FAQ" className="border-t border-white/10">
        <MarketingFaq items={page.faq} />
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
        title="Now try it with your own clients"
        description="Start a 7-day free trial on the Business plan — no payment details. Afterwards the Free plan stays available for up to 5 clients. Launch prices apply for the first customers."
        href="/signup"
        label="Start free trial"
      />
    </MarketingShell>
  );
}
