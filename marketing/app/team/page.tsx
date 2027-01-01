import { walkthroughCta } from "../../lib/bookingMode";
import Link from "next/link";
import { CTAGroup } from "../../components/site/CTAGroup";
import { Section } from "../../components/site/Section";
import { SchemaScript } from "../../components/site/SchemaScript";
import { advisors, founder } from "../../lib/company";
import {
  buildFaqSchema,
  buildFounderPersonSchema,
  buildPageMetadata,
} from "../../lib/seo";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "Founder and Advisory Team | Civant",
  description:
    "Meet David Manrique, founder and CEO of Civant, and the advisers supporting the team in Ireland.",
  path: "/team",
  image: "/images/social/team.png",
});

const founderSchema = buildFounderPersonSchema();
const visibleAdvisors = advisors.filter((advisor) => advisor.visible);

const teamFaqs = [
  {
    question: "Who is behind Civant?",
    answer:
      "David Manrique founded Civant and leads the company. His background is in software, education technology, partnerships and public-sector sales.",
  },
  {
    question: "How do the advisers help?",
    answer:
      "They advise on product design, data infrastructure, finance and how Civant enters new markets. David makes the final decisions.",
  },
  {
    question: "Is Civant a large team?",
    answer:
      "We’re a small team. We automate much of the work involved in processing procurement data and draw on specialist advisers.",
  },
  {
    question: "What experience does the team bring?",
    answer:
      "The team has worked in software sales, partnerships and European public sector markets, including taking products into new countries.",
  },
  {
    question: "Where is Civant based?",
    answer:
      "We’re based in Ireland and cover public procurement markets across Europe.",
  },
  {
    question: "What do you publish about independent reviews?",
    answer:
      "We publish review findings when we can show what was tested, the results, any changes we made or still need to make, and the limits of the review. Selection for a programme alone cannot establish product performance.",
  },
];

export default function TeamPage() {
  const pageSchema = [founderSchema, buildFaqSchema(teamFaqs)];

  return (
    <>
      <Section
        className="hero-block hero-section hero-compact company-hero team-hero"
        containerClassName="company-hero-container team-hero-container"
      >
        <div className="company-hero-copy team-hero-copy">
          <p className="eyebrow">Team</p>
          <h1 className="headline-xl">The people behind Civant</h1>
          <p className="text-lead">
            Meet the founder and advisers building Civant in Ireland for teams that sell to public bodies across Europe.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/contact"
            secondaryLabel="Contact us"
          />
          <p className="company-hero-proof">
            <a className="text-link" href="#founder">Founder</a> · <a className="text-link" href="#advisers">Advisers</a>
          </p>
        </div>
      </Section>

      <Section muted className="reading-band">
        <div id="founder" className="section-heading-wrap company-reading team-founder-section">
          <div className="team-founder-copy">
            <p className="eyebrow">Founder</p>
            <h2 className="headline-lg">Why David built Civant</h2>
            <p className="card-body section-intro company-copy">
              In 15 years working in software, education technology and public-sector sales, David saw the same problem. By the time a tender arrived, the existing supplier already knew the buyer and the contract. Other teams had to catch up while writing the bid.
            </p>
            <p className="card-body company-copy">
              He built Civant so teams could look up past awards, check who supplied the buyer and estimate when the next tender might appear.
            </p>
          </div>

          <article className="team-founder-card">
            <div className="team-founder-identity">
              <div>
                <p className="module-label">Founder & CEO</p>
                <h3 className="card-title">{founder.name}</h3>
                <p className="card-body founder-role">{founder.role}</p>
              </div>
            </div>

            <div className="team-founder-note">
              <p>
                David is responsible for how Civant forecasts tenders and what we say about the results.
              </p>
              <div className="button-row team-founder-actions">
                <Link href={founder.profilePath} className="text-link">
                  Read David’s profile
                </Link>
                <a
                  href={founder.profileHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  View David on LinkedIn
                </a>
              </div>
            </div>
          </article>
        </div>
        <p className="team-trust-line">
          Our advisers bring experience in technology, finance and European markets.
        </p>
      </Section>

      <Section className="reading-band">
        <div id="advisers" className="section-heading-wrap company-reading advisor-section">
          <div className="advisor-heading-block">
            <p className="eyebrow">Advisers</p>
            <h2 className="headline-lg">
              Who advises the team?
            </h2>
            <p className="card-body section-intro company-copy">
              Each adviser brings specialist experience to a particular part of the business.
            </p>
          </div>
          <div className="grid grid-3 advisor-grid">
            {visibleAdvisors.map((advisor) => (
              <article key={advisor.name} className="card advisor-card">
                <h3 className="card-title">{advisor.name}</h3>
                <p className="module-label">{advisor.role}</p>
                <div className="advisor-focus">
                  <span>Advises on</span>
                  <strong>{advisor.advice}</strong>
                </div>
                <p className="card-body">{advisor.context}</p>
                <a
                  href={advisor.profileHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link advisor-link"
                >
                  {advisor.profileLabel} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section muted id="faq" className="team-faq-section">
        <div className="solution-compact-faq team-compact-faq">
          <h3 className="card-title">About our team</h3>
          <div className="solution-compact-faq-list team-compact-faq-list">
            {teamFaqs.map((faq) => (
              <details
                key={faq.question}
                className="solution-compact-faq-item team-compact-faq-item"
              >
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="final-cta">
          <h2 className="headline-lg final-cta-title">
            Bring a buyer you want to understand
          </h2>
          <p className="text-lead platform-cta-copy">
            Tell us what you sell and where. We’ll show you how to look up past purchases and check when a similar tender might appear.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/pricing/"
            secondaryLabel="View pricing"
          />
        </div>
      </Section>
      <SchemaScript data={pageSchema} />
    </>
  );
}
