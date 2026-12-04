/**
 * The one wording of the launch pricing for the first customers.
 *
 * Prices and places must match src/lib/billing/launch-offers-policy.ts (checkout applies them).
 * No imports on purpose, so SEO/schema modules can use it without import cycles.
 */
export const LAUNCH_OFFER = {
  anchorId: "launch-pricing",
  headline: "Launch pricing for the first customers",
  professional: {
    plan: "Professional",
    introPrice: "€94",
    listPrice: "€179",
    months: 3,
    places: 10,
  },
  business: {
    plan: "Business",
    introPrice: "€245",
    listPrice: "€599",
    months: 3,
    places: 3,
  },
  /** One sentence for guides, FAQs and llms.txt. */
  sentence:
    "Launch pricing for the first customers: Professional at €94 per month (first 10 customers) and Business at €245 per month (first 3 customers) for the first 3 months, then the regular monthly price.",
  howItApplies:
    "Applied automatically at checkout while places last — start with the 7-day free trial, then choose your plan.",
} as const;

export const LAUNCH_OFFER_HREF = `/pricing#${LAUNCH_OFFER.anchorId}`;
