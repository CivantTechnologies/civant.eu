import PricingPageClient from "./PricingPageClient";
import { SchemaScript } from "../../components/site/SchemaScript";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "../../lib/seo";
import { PRICING_FAQS } from "../../lib/pricing";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "Civant Pricing | Procurement Intelligence Plans",
  description:
    "Compare Vanguard, Summit and Custom. See how the cost of preparing one bid compares with a year of Civant.",
  path: "/pricing",
  image: "/images/social/pricing.png",
});

const pricingFaqs = PRICING_FAQS.map((faq) => ({
  question: faq.q,
  answer: faq.a,
}));

const pricingSchema = [
  buildFaqSchema(pricingFaqs),
  buildBreadcrumbSchema([
    { name: "Home", item: "https://civant.eu" },
    { name: "Pricing", item: "https://civant.eu/pricing" },
  ]),
];

export default function PricingPage() {
  return (
    <>
      <PricingPageClient />
      <SchemaScript data={pricingSchema} />
    </>
  );
}
