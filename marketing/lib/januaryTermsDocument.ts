import { januaryEdition } from "./januaryTerms.ts";

// The customer page and stored order copy use the same structured text.
// Keep issued editions intact when adding new terms.
type Part = string | { strong: string } | { text: string; href: string };
type Paragraph = { parts: Part[]; example?: boolean; verification?: boolean };
type Section = { id: string; title: string; paragraphs: Paragraph[] };

const sections: Section[] = [
  {
    id: "eligibility", title: "Who can take part",
    paragraphs: [
      { parts: ["The January Head Start promotion is limited to ", {strong: "15 businesses"}, " starting a new monthly Civant Summit subscription. Each organisation may purchase one promotional package."] },
      { parts: ["Existing Summit subscriptions and annual plans are excluded. This promotion cannot be combined with any other offer."] },
      { parts: ["Civant Technologies Limited offers this package for business use only. Your representative must have authority to place the order."] },
    ],
  },
  {
    id: "dates", title: "Promotion dates and availability",
    paragraphs: [
      { parts: ["The promotion runs from ", {strong: "15 December 2026 until 23:59 Dublin time on 15 January 2027"}, ", inclusive, subject to availability."] },
      { parts: ["Applications are reviewed in the order received. Once all 15 places have been allocated, interested businesses may join a waiting list free of charge."] },
      { parts: ["Requesting or attending an introductory call does not reserve a place, create a subscription or authorise payment."] },
    ],
  },
  {
    id: "confirmation", title: "Confirming your place",
    paragraphs: [
      { parts: ["Request a free 20-minute call during the promotion. On the call we agree the offering, market and available dates."] },
      { parts: ["If a place is available, Civant will issue a written offer confirming the proposed session dates, subscription details and payment arrangements."] },
      { parts: ["To secure your place, you must accept the written offer and authorise payment by the deadline stated in your offer, no later than ", {strong: "17:00 Dublin time on 22 January 2027"}, "."] },
      { parts: ["We hold your dates until that deadline. Payment authorisation includes the ", {text: "recurring monthly Summit charge", href: "#billing"}, ". The accepted offer becomes your order. We confirm by email and send you a copy of the agreed terms."] },
    ],
  },
  {
    id: "package", title: "What the package includes",
    paragraphs: [
      { parts: [{strong: "A full month of Summit"}, " for three named users across Ireland, the UK, Spain, France, Italy, Finland, Belgium and Germany. Your plan includes 50 saved alert rules, 25 tracked competitors, 100 intelligence briefs per day and priority email support. The ", {text: "Fair Usage Policy", href: "/legal/fair-use"}, " applies subject to ", {text: "the terms on your information and final documents", href: "#documents"}, "."] },
      { parts: [{strong: "Three 30-minute online working sessions with Civant’s founder"}, " show your team how to use Summit in your existing bidding process. We focus on one offering in one priority market. You’ll use Forecast and Finder, explore buyer profiles and competitor activity, and agree how your team will share findings and assign next steps. All three sessions take place within the package month, which may run into February. Provide your business context by the agreed date. If you have no list, we can build it together."] },
      { parts: [{strong: "Up to ten potential customers reviewed, three personalised buyer intelligence reports and one action plan."}, " We agree on three buyers with you. Each written report covers purchasing history, suppliers, potential opportunities, fit, timing evidence, sources, gaps and a practical next step, such as checking a past award in Summit. The action plan sets out how your team will use Summit, with an owner and date for each task. We deliver the reports and plan by the end of the package month. The three reports are separate from the daily platform allowance."] },
      { parts: ["The review, sessions, reports and plan are included once at no extra charge."] },
    ],
  },
  {
    id: "billing", title: "When you pay and how to cancel",
    paragraphs: [
      { parts: [{strong: "First payment."}, " We charge €699 excluding VAT and start your full month of Summit on your first scheduled session date in January 2027. Your order shows the tax payable, total and first renewal date. You can withdraw before the start date at no charge by emailing ", {text: "hello@civant.eu", href: "mailto:hello@civant.eu"}, "."] },
      { verification: true, parts: [{strong: "First payment verification."}, " If you accepted and authorised payment on time and your bank asks for an extra check on the first charge, we’ll give you 24 hours from the first verification request. We’ll send you the deadline and a secure way to complete the check. You can use Summit and attend your first session during that time. If verification is still outstanding at the deadline, we pause temporary access and review your order. This does not extend the offer deadline or apply to declined payments or renewals."] },
      { parts: [{strong: "Automatic renewal."}, " Summit renews at €699 per month excluding VAT, subject to 30 days’ notice of future price changes under clause 6.2 of the ", {text: "Terms of Service", href: "/legal/terms"}, ". Billing follows the start day each month, or the last day of a shorter month. We confirm the date and time before charging."] },
      { parts: [{strong: "To stop renewal,"}, " email ", {text: "hello@civant.eu", href: "mailto:hello@civant.eu"}, " from your account address before the next charge. We use the time your message arrives and confirm cancellation in writing. You keep access and the work due through the paid period. Cancellation alone gives no part-month refund. The annual plan guarantee does not apply."] },
      { example: true, parts: [{strong: "For example,"}, " if your first session is on 20 January, your month runs through 19 February. Your next charge is on 20 February unless you cancel renewal first."] },
    ],
  },
  {
    id: "sessions", title: "Session changes and missed appointments",
    paragraphs: [
      { parts: ["You may move one session with at least 24 hours’ notice to an available date in the package month. We confirm a new first session date and billing dates together."] },
      { parts: ["Once the package starts, a session cancelled with less notice or missed counts as used if we were ready to deliver. The agreed billing date then stands. If you miss a session or send inputs late, we use the information available, explain gaps and still deliver the written work."] },
    ],
  },
  {
    id: "delivery", title: "If Civant cannot deliver",
    paragraphs: [
      { parts: ["If we move the first session, you can choose to move billing and access with it or cancel without charge. If we delay later work, we arrange a replacement and extend access as needed at no extra cost, postponing any renewal."] },
      { parts: ["If we cannot complete a material part within ten working days of the agreed deadline, you may end the package for a full refund and stop renewal. This does not limit mandatory rights."] },
    ],
  },
  {
    id: "documents", title: "Your information and final documents",
    paragraphs: [
      { parts: ["We both protect non-public material and use it only to deliver or use this service. Share only information you may lawfully provide. See our ", {text: "Privacy Policy", href: "/legal/privacy"}, " for how we handle personal data."] },
      { parts: ["Your organisation may keep and share the three final reports and plan internally after cancellation. That permission excludes account access, raw data, resale and external distribution. We need your written permission to use your name or logo in publicity."] },
    ],
  },
  {
    id: "forecasts", title: "Platform guidance and bid decisions",
    paragraphs: [
      { parts: [{strong: "Your team makes the bid decisions."}, " We show you how to use Summit and interpret the evidence. You decide which buyers to contact and whether and how to bid. We do not advise on bid strategy or draft, review or submit bids. We do not arrange introductions or act for a public buyer."] },
      { parts: ["We use due skill, care and diligence to review buyer information, explain our sources and identify gaps. A report can cover a buyer with no live tender. If evidence is limited, we agree an alternative buyer with you or explain the limits in the report."] },
      { parts: ["Forecasts estimate timing from available evidence. They cannot confirm a tender, buyer budget, publication date, contract award or return. Check official notices and procurement rules before acting."] },
    ],
  },
  {
    id: "agreement", title: "Which terms apply",
    paragraphs: [
      { parts: ["The accepted order records the buyer, dates, fees and agreed scope. These promotion terms take precedence over inconsistent standard terms for this package, including ordinary cancellation, use of the final documents and publicity. Ending renewal does not cancel paid work."] },
      { parts: ["The remaining Civant ", {text: "Terms of Service", href: "/legal/terms"}, " and ", {text: "Fair Usage Policy", href: "/legal/fair-use"}, " apply, including the rules on misuse, non-payment, liability and Irish law. Nothing here excludes rights that cannot lawfully be limited."] },
    ],
  },
];

export function januaryDocument(version: string) {
  const edition = januaryEdition(version);
  if (!edition) return null;
  return {
    ...edition,
    sections: sections.map(section => ({
      ...section,
      paragraphs: section.paragraphs.filter(p => !p.verification || edition.verification),
    })),
  };
}
