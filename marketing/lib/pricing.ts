import { LIVE_MARKET_LIST } from "./markets";

export type PricingFaq = {
  q: string;
  a: string;
};

export const PRICING_TERMS_EFFECTIVE_DATE = "9 March 2026";

export const PRICING_FAQS: PricingFaq[] = [
  {
    q: "Which markets are included?",
    a: `All plans include ${LIVE_MARKET_LIST}. Notices, award history and forecast availability vary by market.`,
  },
  {
    q: "Can I add more people?",
    a: "Summit includes three seats. Each extra seat costs €99 per month, excluding VAT. Custom includes unlimited seats.",
  },
  {
    q: "How do I get started?",
    a: "Compare monthly and annual prices for Vanguard and Summit, then contact us about your preferred plan. You can also request a walkthrough to discuss a Custom plan. An enquiry does not start a subscription.",
  },
  {
    q: "Can I cancel?",
    a: "You can cancel at any time. Monthly access ends at the end of the billing period. Annual customers can request a full refund within 14 calendar days of starting, once per customer. After that, annual fees are non-refundable.",
  },
  {
    q: "Can we pay by invoice?",
    a: "For purchase orders, invoice billing or specific procurement requirements, talk to us about a Custom plan.",
  },
  {
    q: "What does the bid calculator include?",
    a: "Multiply the number of people by their average bid hours and hourly cost. You can add earlier work and direct expenses separately. Count each cost once. The comparison uses a year of Civant fees excluding VAT and extra seats. It does not predict savings.",
  },
];
