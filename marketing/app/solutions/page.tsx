import { walkthroughCta } from "../../lib/bookingMode";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MiniWorkspace } from "../concept/MiniWorkspace";
import { CTAGroup } from "../../components/site/CTAGroup";
import { MarketCoverageLinks } from "../../components/site/MarketCoverageLinks";
import { SchemaScript } from "../../components/site/SchemaScript";
import { Section } from "../../components/site/Section";
import { CIVANT_DEFINITION } from "../../lib/company";
import { SOLUTIONS } from "../../lib/solutions";
import {
  buildFaqSchema,
  buildPageMetadata,
  buildSoftwareApplicationSchema,
  ORGANIZATION_ID,
  SITE_URL,
} from "../../lib/seo";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "Research public buyers and upcoming tenders | Civant",
  description:
    "Find public contracts, research buyers and suppliers, and check when a buyer may tender again across eight European markets.",
  path: "/solutions",
  image: "/images/social/solutions.png",
});

const solutionFaqs = [
  {
    question: "What is Civant?",
    answer: CIVANT_DEFINITION,
  },
  {
    question: "How is Civant different from tender alerts?",
    answer:
      "An alert tells you when a buyer publishes a notice. Civant also shows previous awards and renewal dates so you can start researching before that point.",
  },
  {
    question: "How does Civant forecast tender opportunities?",
    answer:
      "Civant checks how often a buyer purchases, when contracts end and whether other records support a new tender. You see a likely window and the strength of the evidence.",
  },
  {
    question: "What evidence does Civant use?",
    answer:
      "We use public notices, awards and contract terms. A published budget, grant or recruitment drive can support the estimate when it relates to the same buyer and category.",
  },
  {
    question: "How does Civant use AI?",
    answer:
      "AI helps you review what a buyer is asking for and how well it fits your offer. The forecasting model calculates timing separately.",
  },
  {
    question: "Who is Civant built for?",
    answer:
      "Sales, bid, partnership and research teams selling to public organisations use Civant to decide which accounts to follow and where to spend time.",
  },
];

const solutionsSchema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Civant for public-sector suppliers",
    url: `${SITE_URL}/solutions`,
    description:
      "Tools for finding public tenders, researching past awards and planning for renewals.",
    hasPart: SOLUTIONS.map((solution) => ({
      "@type": "WebPage",
      name: solution.title,
      url: `${SITE_URL}/solutions/${solution.slug}`,
      description: solution.description,
    })),
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  },
  buildSoftwareApplicationSchema(),
  buildFaqSchema(solutionFaqs),
];

export default function SolutionsPage() {
  return (
    <>
      <Section
        className="hero-block hero-section hero-editorial solution-hero"
        containerClassName="solution-hero-container"
      >
        <div className="solution-hero-editorial">
          <p className="eyebrow">Solutions</p>
          <h1 className="headline-xl">Who buys what you sell?</h1>
          <p className="text-lead">
            See which public bodies have bought products or services like yours. Check when their contracts may end and whether you need a delivery partner.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/pricing/"
            secondaryLabel="View pricing"
          />
        </div>

        <nav className="solution-hero-rail" aria-label="Explore Civant solutions">
          <span>What are you working on?</span>
          <div>
            {SOLUTIONS.map((solution) => (
              <Link key={solution.slug} href={`/solutions/${solution.slug}`}>
                {solution.title} <ArrowRight size={17} aria-hidden />
              </Link>
            ))}
          </div>
        </nav>
      </Section>

      <Section muted className="reading-band">
        <div className="feature-story">
          <div className="feature-story-copy">
            <p className="eyebrow">Your priorities</p>
            <h2 className="headline-lg">What do you need to <span>find out?</span></h2>
            <p>Start with a buyer, a country or a product. In Finder, select Search to see sample notices, publication dates and sources.</p>
            <Link href="/solutions/eu-tender-monitoring/" className="feature-link">
              Explore tender monitoring <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <MiniWorkspace layout="feature" start="finder-filters" />
        </div>
        <div className="solution-intent-grid">
          {SOLUTIONS.map((solution) => (
            <Link
              key={solution.slug}
              href={`/solutions/${solution.slug}`}
              className="solution-intent-card"
            >
              <div className="solution-intent-copy">
                <p className="module-label">{solution.title}</p>
                <h3 className="card-title">{solution.headline}</h3>
                <p className="card-body">{solution.description}</p>
                <span className="card-link-cta">Learn more</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="solution-positioning-section">
        <div className="section-heading-wrap solution-positioning-heading">
          <p className="eyebrow">Your next bid</p>
          <h2 className="headline-lg">
            Three checks before you commit
          </h2>
          <p className="text-lead section-intro">
            Use your next pipeline review to answer three questions.
          </p>
        </div>
        <div className="solution-positioning-panel">
          <article className="solution-positioning-card">
            <span className="solution-positioning-index">01</span>
            <h3 className="card-title">Who bought it?</h3>
            <p className="card-body">
              Look up earlier awards for a similar product and check who supplied it.
            </p>
          </article>
          <article className="solution-positioning-card solution-positioning-card-featured">
            <span className="solution-positioning-index">02</span>
            <h3 className="card-title">When could they buy again?</h3>
            <p className="card-body">
              Check the end date, extension options and the buyer’s previous purchasing pattern.
            </p>
          </article>
          <article className="solution-positioning-card">
            <span className="solution-positioning-index">03</span>
            <h3 className="card-title">Is it worth bidding?</h3>
            <p className="card-body">
              Compare the contract requirements with your team’s experience, availability and delivery costs.
            </p>
          </article>
        </div>
        <div className="solution-compact-faq">
          <h3 className="card-title">Questions about Civant</h3>
          <div className="solution-compact-faq-list">
            {solutionFaqs.map((faq) => (
              <details key={faq.question} className="solution-compact-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section muted className="solution-coverage-section">
        <MarketCoverageLinks eyebrow="Coverage" compact />
      </Section>

      <Section>
        <div className="final-cta">
          <h2 className="headline-lg final-cta-title">
            Which buyers should you follow?
          </h2>
          <p className="text-lead platform-cta-copy">
            Bring one product and a market. We’ll show you how to research previous contracts and likely renewals.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/pricing/"
            secondaryLabel="View pricing"
          />
        </div>
      </Section>

      <SchemaScript data={solutionsSchema} />
    </>
  );
}
