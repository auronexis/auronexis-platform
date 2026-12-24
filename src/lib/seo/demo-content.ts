/**
 * Copy for the public live demo (/demo). The demo runs entirely in the browser on invented
 * sample data (src/lib/demo/sample-workspace.ts) — no sign-up, nothing is stored or sent.
 */
import { GUIDE_ROUTES, MARKETING_ROUTES, TEMPLATE_ROUTES } from "@/lib/company/company-links";

export const LIVE_DEMO_PAGE = {
  path: MARKETING_ROUTES.liveDemo,
  title: "Live demo: see your client portfolio at a glance",
  /** <title> text without the " | Auroranexis" suffix; at most 47 characters. */
  seoTitle: "Live Demo – Client Operations, No Sign-up",
  metaDescription:
    "Try Auroranexis without signing up: a sample workspace with client health scores, SLA response times, incidents, overdue reports and a drafted client update.",
  description:
    "Click through a sample workspace with six invented clients. See which ones need attention first, why their health score is what it is, whether response times were met, and draft a client update in one click. No sign-up, no email address.",
  steps: [
    "Pick a client in the list — the lowest health score is always on top.",
    "Read why the score is what it is: every point taken off has a reason.",
    "Check response times per incident against the agreed target.",
    "Click “Draft the client update” to see the weekly message built from that data.",
  ],
  faq: [
    {
      question: "Is this the real product?",
      answer:
        "It is a simplified, read-only version of the Auroranexis morning view, running in your browser on invented sample data. In the product your own clients, incidents, SLA policies and reports feed the same views, and you can edit, assign and send.",
    },
    {
      question: "Do I need to sign up or give an email address?",
      answer: "No. The demo runs entirely in your browser. Nothing you click is stored or sent anywhere.",
    },
    {
      question: "How is the health score calculated in the demo?",
      answer:
        "Each client starts at 100 and loses points for visible warning signals, such as an overdue report, open critical incidents or missed response times. 90 and above is Excellent, 70–89 Healthy, 50–69 Watch and below 50 Critical. In your workspace you see the same kind of explanation for every score.",
    },
    {
      question: "Can I try it with my own clients?",
      answer:
        "Yes. Start the 7-day free trial: it gives you a full workspace on the Business plan without payment details, ends automatically and then continues on the Free plan for up to 5 clients.",
    },
    {
      question: "Who is Auroranexis for?",
      answer:
        "Service businesses that look after many clients at once and have to show what they delivered: marketing agencies, MSPs and IT service providers, and recruitment firms with regular hiring clients.",
    },
  ],
  relatedLinks: [
    { label: "Customer health score guide", href: GUIDE_ROUTES.customerHealthScore },
    { label: "Client churn warning signs", href: GUIDE_ROUTES.clientChurnWarningSigns },
    { label: "SLA & uptime calculator", href: MARKETING_ROUTES.slaCalculator },
    { label: "Customer health score template", href: TEMPLATE_ROUTES.customerHealthScore },
    { label: "Pricing and launch prices", href: MARKETING_ROUTES.pricing },
  ],
} as const;
