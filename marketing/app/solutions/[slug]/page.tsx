import { walkthroughCta } from "../../../lib/bookingMode";
import { MiniWorkspace, type Capture } from "../../concept/MiniWorkspace";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { CTAGroup } from "../../../components/site/CTAGroup";
import { MarketCoverageLinks } from "../../../components/site/MarketCoverageLinks";
import { SchemaScript } from "../../../components/site/SchemaScript";
import { Section } from "../../../components/site/Section";
import { getSolutionBySlug, SOLUTIONS } from "../../../lib/solutions";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
  buildSoftwareApplicationSchema,
  SITE_URL,
} from "../../../lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

const productScreens: Record<string, Capture> = {
  "procurement-intelligence-software": "buyers",
  "eu-tender-monitoring": "finder-results",
  "tender-prediction-software": "forecast-pipeline",
  "public-procurement-intelligence": "panorama",
};

type SolutionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return SOLUTIONS.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return {};
  }

  return buildPageMetadata({
    title: solution.metaTitle || solution.title,
    description: solution.metaDescription || solution.description,
    path: `/solutions/${solution.slug}`,
  });
}

function buildSolutionSchema(
  solution: NonNullable<ReturnType<typeof getSolutionBySlug>>,
) {
  return [
    buildServiceSchema({
      name: solution.title,
      description: solution.description,
      path: `/solutions/${solution.slug}`,
      serviceType: solution.title,
      audience: solution.primaryAudience,
    }),
    buildBreadcrumbSchema([
      { name: "Home", item: SITE_URL },
      { name: "Solution", item: `${SITE_URL}/solutions` },
      { name: solution.title, item: `${SITE_URL}/solutions/${solution.slug}` },
    ]),
    buildSoftwareApplicationSchema(),
    buildFaqSchema(solution.faqs),
  ];
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  const topic = solution.title.toLowerCase().replace(/^eu /, "EU ");
  const relatedSolutions = SOLUTIONS.filter((item) => item.slug !== solution.slug);
  const schema = buildSolutionSchema(solution);
  const authorityLinks =
    solution.slug === "public-procurement-intelligence"
      ? [
          {
            title: "Who supplies your buyers?",
            body: "Compare previous winners with the suppliers that bid for similar contracts.",
            href: "/resources/competitor-intelligence-in-public-procurement",
            cta: "Read the guide",
          },
        ]
      : solution.slug === "eu-tender-monitoring"
        ? [
            {
              title: "What does coverage mean?",
              body: "Check how national publication rules affect the records you can find in each market.",
              href: "/resources/european-procurement-coverage-what-market-coverage-really-means",
              cta: "Read the guide",
            },
          ]
        : solution.slug === "tender-prediction-software"
          ? [
              {
                title: "What happens before publication?",
                body: "See how budgets, grants and early notices can help you check an estimate.",
                href: "/resources/external-signals-in-public-procurement",
                cta: "Read the guide",
              },
            ]
          : [];
  const solutionPathLinks = [
    {
      title: "Take the product tour",
      body: "Follow a potential renewal from the first sign of demand to a published tender.",
      href: "/platform",
      cta: "See the platform",
    },
    {
      title: "Explore the markets",
      body: "Check the sources and award history available in each country.",
      href: "/markets",
      cta: "See all markets",
    },
    {
      title: "How forecasting works",
      body: "Learn how we estimate tender timing and check the results.",
      href: "/methodology",
      cta: "Explore our method",
    },
    {
      title: "Compare plans",
      body: "Review the seats, alerts and competitor tracking included in each plan.",
      href: "/pricing",
      cta: "View pricing",
    },
  ];

  return (
    <>
      <Section className="hero-block hero-section" containerClassName="product-intro">
        <div>
          <p className="eyebrow">{solution.eyebrow}</p>
          <h1 className="headline-xl">{solution.headline}</h1>
          <p className="text-lead">{solution.description}</p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/pricing/"
            secondaryLabel="View pricing"
          />
        </div>
        <MiniWorkspace start={productScreens[solution.slug]} layout="compact" />
      </Section>

      <Section muted className="reading-band">
        <div className="solution-definition">
          <p className="eyebrow">Overview</p>
          <h2 className="headline-lg">How it works</h2>
          <p className="text-lead">{solution.definition}</p>
          <p className="solution-audience">{solution.primaryAudience}</p>
        </div>
      </Section>

      <Section className="reading-band">
        <div className="grid grid-3 solution-detail-grid">
          <article className="card">
            <p className="module-label">The challenge</p>
            <h2 className="card-title">When time is short</h2>
            <p className="card-body">{solution.problem}</p>
          </article>
          <article className="card">
            <p className="module-label">Inside Civant</p>
            <h2 className="card-title">What you can check</h2>
            <p className="card-body">{solution.civantApproach}</p>
          </article>
          <article className="card">
            <p className="module-label">The difference</p>
            <h2 className="card-title">How to use the evidence</h2>
            <p className="card-body">{solution.differentiator}</p>
          </article>
        </div>
      </Section>

      <Section muted>
        <div className="section-heading-wrap">
          <p className="eyebrow">Bid preparation</p>
          <h2 className="headline-lg">
            What can you learn before a tender?
          </h2>
          <p className="text-lead section-intro">
            {solution.proofPoint}
          </p>
        </div>
        <div className="solution-proof-strip">
          <article>
            <h3 className="card-title">Check the last contract</h3>
            <p className="card-body">
              Review what the buyer requested, how they divided the work and who won.
            </p>
          </article>
          <article>
            <h3 className="card-title">Plan the work</h3>
            <p className="card-body">
              Allow time to line up partners and check your team’s availability before publication.
            </p>
          </article>
          <article>
            <h3 className="card-title">Compare markets</h3>
            <p className="card-body">
              Compare buyers, past awards and contract renewal dates across
              all eight markets in one place.
            </p>
          </article>
        </div>
      </Section>

      <Section muted className="reading-band">
        <div className="section-heading-wrap">
          <p className="eyebrow">Research</p>
          <h2 className="headline-lg">What you can check</h2>
        </div>
        <div className="solution-signal-list">
          {solution.signals.map((signal) => (
            <div key={signal} className="solution-signal-item">
              <CheckCircle2 aria-hidden="true" />
              <span>{signal}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="section-heading-wrap">
          <p className="eyebrow">In practice</p>
          <h2 className="headline-lg">
            How teams use these records
          </h2>
        </div>
        <div className="flow-track solution-use-case-flow">
          {solution.useCases.map((useCase, index) => (
            <article key={useCase} className="flow-card">
              <span className="flow-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="card-title">{useCase}</h3>
            </article>
          ))}
        </div>
      </Section>

      <Section muted>
        <MarketCoverageLinks eyebrow="Market Coverage" compact />
      </Section>

      {authorityLinks.length > 0 && (
        <Section className="reading-band further-reading">
          <div className="section-heading-wrap">
            <p className="eyebrow">Further reading</p>
            <h2 className="headline-lg">Practical guides</h2>
          </div>
          <div className="grid grid-2 solution-related-grid">
            {authorityLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="card card-link interactive-surface"
              >
                <h3 className="card-title">{item.title}</h3>
                <p className="card-body">{item.body}</p>
                <span className="card-link-cta">{item.cta}</span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <div className="section-heading-wrap">
          <p className="eyebrow">FAQ</p>
          <h2 className="headline-lg">Questions about {topic}</h2>
          <p className="text-lead section-intro">
            Find answers about the records, how to read them and where AI fits.
          </p>
        </div>
        <div className="faq-list">
          {solution.faqs.map((faq) => (
            <article key={faq.question} className="faq-item">
              <h3 className="card-title">{faq.question}</h3>
              <p className="card-body">{faq.answer}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section muted>
        <div className="section-heading-wrap">
          <p className="eyebrow">Explore Civant</p>
          <h2 className="headline-lg">
            See the tools and coverage
          </h2>
        </div>
        <div className="grid grid-4 solution-related-grid">
          {solutionPathLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="card card-link interactive-surface solution-link-card"
            >
              <h3 className="card-title">{item.title}</h3>
              <p className="card-body">{item.body}</p>
              <span className="card-link-cta">{item.cta}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section muted className="reading-band">
        <div className="section-heading-wrap">
          <p className="eyebrow">Related solutions</p>
          <h2 className="headline-lg">Other ways to use Civant</h2>
        </div>
        <div className="grid grid-3 solution-related-grid">
          {relatedSolutions.map((item) => (
            <Link
              key={item.slug}
              href={`/solutions/${item.slug}`}
              className="card card-link interactive-surface"
            >
              <h3 className="card-title">{item.title}</h3>
              <p className="card-body">{item.description}</p>
              <span className="card-link-cta">Explore solution</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="final-cta">
          <h2 className="headline-lg final-cta-title">
            Put {topic} to work
          </h2>
          <p className="text-lead platform-cta-copy">
            Bring your product and your market. We’ll explore a past purchase together and check for signs of a renewal.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/pricing/"
            secondaryLabel="View pricing"
          />
        </div>
      </Section>

      <SchemaScript data={schema} />
    </>
  );
}
