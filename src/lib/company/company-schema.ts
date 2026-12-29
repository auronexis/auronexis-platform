import { BRANDING_ASSETS } from "@/lib/branding/assets";
import { COMPANY_CONTACT } from "@/lib/company/company-contact";
import { COMPANY_INFORMATION } from "@/lib/company/company-information";
import { APP_VERSION, LEGAL_ROUTES, MARKETING_ROUTES } from "@/lib/company/company-links";
import { getCanonicalUrl, resolveCanonicalBaseUrl } from "@/lib/company/company-seo";
import {
  PUBLIC_SELF_SERVE_PLAN_KEYS,
  getPlanByKey,
  type PlanKey,
  type SubscriptionPlanDefinition,
} from "@/lib/billing/plans";
import { PRIMARY_BILLING_CURRENCY } from "@/lib/billing/price-catalog";
import {
  GRAPH_ENTITY_IDS,
  capabilityKnowsAbout,
  entityId,
  pageEntityId,
} from "@/lib/seo/entity-graph";
import { PILOT_OFFER } from "@/lib/marketing/pilot-offer";

function absoluteAsset(path: string): string {
  return new URL(path, resolveCanonicalBaseUrl()).toString();
}

const PRICING_URL = () => getCanonicalUrl(MARKETING_ROUTES.pricing).toString();
const REFUND_POLICY_URL = () => getCanonicalUrl(LEGAL_ROUTES.refundPolicy).toString();
const HOME_URL = () => resolveCanonicalBaseUrl();

/** Stable @id for the organization-level return policy (facts from /refund-policy). */
export const MERCHANT_RETURN_POLICY_ID = entityId("#merchant-return-policy");

/**
 * Merchant return policy from the published Refund and Cancellation Policy.
 *
 * Verified facts only:
 * - Seller jurisdiction: DE
 * - Business customers: paid period generally non-refundable (MerchantReturnNotPermitted)
 * - Consumers retain mandatory statutory rights (stated on the policy page — not inventing a day window)
 * - No physical returns (digital SaaS)
 * - Policy URL is the public legal document
 *
 * Do NOT invent merchantReturnDays or mail-return methods.
 */
export function merchantReturnPolicyJsonLd() {
  return {
    "@type": "MerchantReturnPolicy",
    "@id": MERCHANT_RETURN_POLICY_ID,
    name: "Auroranexis Refund and Cancellation Policy",
    url: REFUND_POLICY_URL(),
    merchantReturnLink: REFUND_POLICY_URL(),
    applicableCountry: "DE",
    returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "consumerRights",
        value:
          "Where a buyer qualifies as a consumer and mandatory consumer-protection law applies, statutory withdrawal and refund rights remain unaffected.",
      },
      {
        "@type": "PropertyValue",
        name: "paymentProcessing",
        value:
          "Payments for Auroranexis subscriptions are processed securely through our payment service provider, Mollie. See /refund-policy for cancellation and refund request handling.",
      },
    ],
  };
}

function contactPoints() {
  return [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: COMPANY_CONTACT.supportEmail,
      telephone: COMPANY_CONTACT.phone,
      areaServed: "Worldwide",
      availableLanguage: ["en", "de"],
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: COMPANY_CONTACT.salesEmail,
      areaServed: "Worldwide",
      availableLanguage: ["en", "de"],
    },
    {
      "@type": "ContactPoint",
      contactType: "security",
      email: COMPANY_CONTACT.securityEmail,
      areaServed: "Worldwide",
      availableLanguage: ["en"],
    },
  ];
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": GRAPH_ENTITY_IDS.organization,
    name: COMPANY_INFORMATION.productName,
    legalName: COMPANY_INFORMATION.legalName,
    alternateName: COMPANY_INFORMATION.legalName,
    description: COMPANY_INFORMATION.shortDescription,
    url: HOME_URL(),
    logo: absoluteAsset(BRANDING_ASSETS.approvedCompositeLogo),
    image: absoluteAsset(BRANDING_ASSETS.openGraph),
    // Official brand profiles — helps search engines tie "Auroranexis" to this site (not "Aurora Nexus").
    sameAs: [
      "https://www.tiktok.com/@auroranexis.ai.au",
      "https://www.instagram.com/auroranexis.ai.solutions/",
      "https://x.com/auroranexis",
      "https://www.youtube.com/channel/UCblCO46u9lSpcU5-UvcHtUA",
      // Independent software directories with a claimed Auroranexis profile.
      "https://www.g2.com/products/auroranexis/reviews",
      "https://www.saashub.com/auroranexis",
      "https://www.producthunt.com/products/auroranexis",
      "https://www.capterra.com/p/10184676/Auroranexis/",
      "https://www.getapp.com/all-software/a/auroranexis/",
    ],
    email: COMPANY_CONTACT.supportEmail,
    telephone: COMPANY_CONTACT.phone,
    knowsAbout: capabilityKnowsAbout(),
    brand: {
      "@type": "Brand",
      name: COMPANY_INFORMATION.productName,
      logo: absoluteAsset(BRANDING_ASSETS.approvedCompositeLogo),
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFORMATION.street,
      postalCode: COMPANY_INFORMATION.postalCode,
      addressLocality: COMPANY_INFORMATION.city,
      addressCountry: "DE",
    },
    vatID: COMPANY_INFORMATION.vatId,
    founder: {
      "@type": "Person",
      name: COMPANY_INFORMATION.owner,
      jobTitle: "Founder & CEO",
      sameAs: [COMPANY_INFORMATION.founderLinkedInUrl],
    },
    contactPoint: contactPoints(),
  };
}

/**
 * WebSite schema. Public site-search / sitelinks search box markup is intentionally omitted —
 * there is no public search endpoint on the marketing site.
 */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": GRAPH_ENTITY_IDS.website,
    name: COMPANY_INFORMATION.productName,
    alternateName: COMPANY_INFORMATION.legalName,
    url: HOME_URL(),
    description: COMPANY_INFORMATION.shortDescription,
    publisher: { "@id": GRAPH_ENTITY_IDS.organization },
    inLanguage: "en",
  };
}

/**
 * Catalog-backed Offer for public SaaS plans.
 * - priceCurrency / price come from the same plan registry as the pricing UI (EUR catalog).
 * - No shipping markup (digital SaaS — not physical commerce).
 * - No Offer-level merchant-return attachment (avoids Google Merchant Listing eligibility theatre).
 * - Enterprise is sales-assisted (Contact sales CTA) → LimitedAvailability + /contact URL.
 */
function buildOfferForPlan(plan: SubscriptionPlanDefinition) {
  const isEnterprise = plan.key === "enterprise";
  return {
    "@type": "Offer",
    "@id": entityId(`#offer-${plan.key}`),
    name: `${COMPANY_INFORMATION.productName} ${plan.name}`,
    description: plan.description,
    price: String(plan.priceMonthly),
    priceCurrency: plan.currency,
    availability: isEnterprise
      ? "https://schema.org/LimitedAvailability"
      : "https://schema.org/InStock",
    url: isEnterprise
      ? getCanonicalUrl(MARKETING_ROUTES.contact).toString()
      : PRICING_URL(),
    category: "DigitalSubscription",
    seller: { "@id": GRAPH_ENTITY_IDS.organization },
  };
}

/** Public Free plan (unpaid baseline limits) — see Terms section 10b. */
function buildFreeOffer() {
  return {
    "@type": "Offer",
    "@id": entityId("#offer-free"),
    name: `${COMPANY_INFORMATION.productName} Free`,
    description: "Free plan for up to 5 clients and 1 team member: client records, client reports with PDF export, and the client portal.",
    price: "0",
    priceCurrency: PRIMARY_BILLING_CURRENCY,
    availability: "https://schema.org/InStock",
    url: PRICING_URL(),
    category: "Free",
    seller: { "@id": GRAPH_ENTITY_IDS.organization },
  };
}

function buildPlanOffers() {
  return [
    buildFreeOffer(),
    ...PUBLIC_SELF_SERVE_PLAN_KEYS.map((planKey) => buildOfferForPlan(getPlanByKey(planKey))),
  ];
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": GRAPH_ENTITY_IDS.softwareApplication,
    name: COMPANY_INFORMATION.productName,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Client operations and client reporting software",
    operatingSystem: "Web",
    softwareVersion: APP_VERSION,
    url: HOME_URL(),
    image: absoluteAsset(BRANDING_ASSETS.openGraph),
    description: COMPANY_INFORMATION.shortDescription,
    featureList: capabilityKnowsAbout(),
    offers: buildPlanOffers(),
    provider: { "@id": GRAPH_ENTITY_IDS.organization },
    brand: {
      "@type": "Brand",
      name: COMPANY_INFORMATION.productName,
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Service businesses with recurring clients: marketing and digital agencies, MSPs and IT service providers, and recruitment and staffing firms",
    },
  };
}

/**
 * Intentionally empty: per-plan Product nodes invited Google Merchant Listings for SaaS.
 * Public plan Offers live on SoftwareApplication via pricingPageJsonLd / softwareApplicationJsonLd.
 */
export function pricingPlanProductsJsonLd(): Record<string, unknown>[] {
  return [];
}

/**
 * Pricing page primary entity — SoftwareApplication with catalog Offers (SaaS truth).
 * Prefer SoftwareApplication over Product so Merchant Listing commerce fields are not required.
 * Private invite-only programs remain excluded from public offer generation.
 */
export function pricingPageJsonLd() {
  return {
    ...softwareApplicationJsonLd(),
    url: PRICING_URL(),
  };
}

/** Deduplicate FAQ questions within a single FAQPage payload. */
export function faqJsonLd(items: ReadonlyArray<{ question: string; answer: string }>) {
  const seen = new Set<string>();
  const unique = items.filter((item) => {
    const key = item.question.trim().toLowerCase();
    if (!key || seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: unique.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function pilotProgramJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: "Auroranexis 6-Week Pilot Program",
    description: `Six-week pilot for service businesses that manage many ongoing clients: ${PILOT_OFFER.includes}. By application. ${PILOT_OFFER.applyTerms}`,
    category: "Pilot Program",
    url: getCanonicalUrl(MARKETING_ROUTES.pilotProgram).toString(),
    availability: "https://schema.org/LimitedAvailability",
    eligibleCustomerType: "Business",
    seller: { "@id": GRAPH_ENTITY_IDS.organization },
  };
}

export function enterpriseOfferJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": pageEntityId("/enterprise"),
    name: `${COMPANY_INFORMATION.productName} Enterprise`,
    description:
      "Enterprise client operations platform with unlimited AI credits, custom limits, priority support, and advanced security controls.",
    url: getCanonicalUrl("/enterprise").toString(),
    provider: { "@id": GRAPH_ENTITY_IDS.organization },
    areaServed: "Worldwide",
    category: "BusinessApplication",
    audience: {
      "@type": "BusinessAudience",
      audienceType: "MSPs, IT consultancies, and multi-client service organizations",
    },
  };
}

/** Type guard helper for tests / callers that need plan product ids. */
export function productEntityIdForPlan(planKey: PlanKey): string {
  return entityId(`#product-${planKey}`);
}
