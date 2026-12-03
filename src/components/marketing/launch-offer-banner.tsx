import { AuthAwareMarketingLink } from "@/components/marketing/auth-aware-marketing-link";
import { getLaunchOfferAvailability } from "@/lib/billing/launch-offers";
import { LAUNCH_OFFER } from "@/lib/marketing/launch-offer";

function placesLabel(remaining: number | null | undefined, total: number): string {
  if (remaining === null || remaining === undefined) {
    return `first ${total} customers`;
  }
  if (remaining <= 0) {
    return "all places taken";
  }
  return `${remaining} of ${total} places left`;
}

/** Launch pricing with live remaining places (falls back to static text if unavailable). */
export async function LaunchOfferBanner() {
  const availability = await getLaunchOfferAvailability(true);
  const pro = LAUNCH_OFFER.professional;
  const biz = LAUNCH_OFFER.business;

  return (
    <section
      id={LAUNCH_OFFER.anchorId}
      aria-labelledby="launch-pricing-title"
      className="mb-6 max-w-3xl scroll-mt-24 rounded-xl border border-primary/40 bg-primary/10 px-5 py-4 text-sm"
    >
      <h2 id="launch-pricing-title" className="text-base font-semibold">
        {LAUNCH_OFFER.headline}
      </h2>
      <ul className="mt-3 space-y-2">
        <li>
          <span className="font-semibold">{pro.plan}:</span> {pro.introPrice} per month for your first{" "}
          {pro.months} months instead of {pro.listPrice}{" "}
          <span className="text-muted">({placesLabel(availability?.pro_launch, pro.places)})</span>
        </li>
        <li>
          <span className="font-semibold">{biz.plan}:</span> {biz.introPrice} per month for your first{" "}
          {biz.months} months instead of {biz.listPrice}{" "}
          <span className="text-muted">({placesLabel(availability?.biz_launch, biz.places)})</span>
        </li>
      </ul>
      <p className="mt-3 text-muted">
        {LAUNCH_OFFER.howItApplies} After {pro.months} months the plan continues at the regular monthly price.{" "}
        <AuthAwareMarketingLink href="/signup" className="font-medium text-primary hover:underline">
          Start your free trial
        </AuthAwareMarketingLink>
      </p>
    </section>
  );
}
