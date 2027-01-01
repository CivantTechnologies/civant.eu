import { walkthroughCta } from "../../../lib/bookingMode";
import Link from "next/link";
import { CTAGroup } from "../../../components/site/CTAGroup";
import { SchemaScript } from "../../../components/site/SchemaScript";
import { Section } from "../../../components/site/Section";
import { CIVANT_SHORT_DEFINITION, founder } from "../../../lib/company";
import {
  buildBreadcrumbSchema,
  buildFounderPersonSchema,
  buildPageMetadata,
  SITE_URL,
} from "../../../lib/seo";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "David Manrique, Founder and CEO | Civant",
  description:
    "David Manrique founded Civant in Ireland to help suppliers spot likely public tenders earlier. Read about his experience and his role in the company.",
  path: founder.profilePath,
  image: "/images/social/founder.png",
});

const founderPageSchema = [
  buildFounderPersonSchema(),
  buildBreadcrumbSchema([
    { name: "Home", item: SITE_URL },
    { name: "Team", item: `${SITE_URL}/team` },
    { name: founder.name, item: `${SITE_URL}${founder.profilePath}` },
  ]),
];

const founderResponsibilities = [
  {
    title: "Product direction",
    body: "Deciding which customer problems to solve and what to build next.",
  },
  {
    title: "Forecast quality",
    body: "Checking how we describe the forecasts, what AI does and what the evidence supports.",
  },
  {
    title: "Customer work",
    body: "Helping customers use Civant to research buyers, explore new markets and plan when to prepare.",
  },
  {
    title: "Company development",
    body: "Building the company in Ireland and deciding when to expand into other markets.",
  },
];

export default function DavidManriquePage() {
  return (
    <>
      <Section
        className="hero-block hero-section company-hero founder-entity-hero"
        containerClassName="company-hero-container founder-entity-hero-container"
      >
        <div className="company-hero-copy founder-entity-copy">
          <p className="eyebrow">Founder &amp; CEO</p>
          <h1 className="headline-xl">{founder.name}</h1>
          <p className="text-lead">
            David started Civant after seeing small sales and bid teams learn about public contracts too late to prepare properly.
          </p>
          <p className="founder-entity-definition">{CIVANT_SHORT_DEFINITION}</p>
          <CTAGroup
            primaryHref="/contact#executive-enquiries"
            primaryLabel="Executive enquiries"
            secondaryHref="/company"
            secondaryLabel="Why we built Civant"
          />
        </div>

        <article className="team-founder-card founder-entity-card">
          <div>
            <p className="module-label">Experience</p>
            <p className="card-body founder-entity-experience">{founder.experience}</p>
            <a
              href={founder.profileHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              View David on LinkedIn
            </a>
          </div>
        </article>
      </Section>

      <Section muted>
        <div className="section-heading-wrap founder-entity-heading">
          <p className="eyebrow">David’s role</p>
          <h2 className="headline-lg">What David is responsible for</h2>
          <p className="text-lead section-intro">
            David leads the product and works directly with customers. He also decides what evidence we publish about forecast results.
          </p>
        </div>
        <div className="grid grid-2 founder-responsibility-grid">
          {founderResponsibilities.map((item) => (
            <article key={item.title} className="card founder-responsibility-card">
              <h3 className="card-title">{item.title}</h3>
              <p className="card-body">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="reading-band">
        <div className="founder-public-record">
          <div>
            <p className="eyebrow">Accountability</p>
            <h2 className="headline-lg">How we report results</h2>
            <p className="card-body section-intro company-copy">
              David checks that our claims reflect what we can show and that we explain where the evidence is limited.
            </p>
            <p className="card-body company-copy">
              Before publishing an independent review, we document what it covered, what it found, what we changed, what remains open and the limits of the findings.
            </p>
            <Link href="/methodology" className="text-link">
              See how forecasts work
            </Link>
          </div>
          <div className="founder-research-links">
            <p className="module-label">Further reading</p>
            <Link href="/methodology">How we calculate forecasts</Link>
            <Link href="/resources">Guides and reports</Link>
            <Link href="/understanding-civant">Common questions</Link>
          </div>
        </div>
      </Section>

      <Section muted>
        <div className="final-cta">
          <h2 className="headline-lg final-cta-title">Bring a buyer or a market to explore</h2>
          <p className="text-lead platform-cta-copy">
            We’ll show you how to find past awards and check when a buyer might tender again.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/platform"
            secondaryLabel="Explore the platform"
          />
        </div>
      </Section>

      <SchemaScript data={founderPageSchema} />
    </>
  );
}
