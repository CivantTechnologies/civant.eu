import { walkthroughCta } from "../../lib/bookingMode";
import { MiniWorkspace } from "../concept/MiniWorkspace";
import Link from "next/link";
import { CTAGroup } from "../../components/site/CTAGroup";
import { MarketCoverageLinks } from "../../components/site/MarketCoverageLinks";
import { Section } from "../../components/site/Section";
import {
  companyWhyPoints,
  founder,
  whatCivantIs,
  whatCivantIsNot,
} from "../../lib/company";
import { buildPageMetadata } from "../../lib/seo";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "About Civant | Procurement intelligence for suppliers",
  description: "Why Civant was built in Ireland, how we research public buying across Europe and how our team checks the evidence behind every forecast.",
  path: "/company",
  image: "/images/social/company.png",
});

export default function CompanyPage() {
  return (
    <>
      <Section
        className="hero-block hero-section hero-feature company-hero"
        containerClassName="company-hero-container"
      >
        <div className="company-hero-copy">
          <p className="eyebrow">Company</p>
          <h1 className="headline-xl">Why we built Civant</h1>
          <p className="text-lead">
            A tender alert tells you the clock has started. We built Civant so suppliers could research buyers, understand previous contracts and plan ahead.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/team"
            secondaryLabel="Meet the team"
          />
          <p className="company-hero-proof">
            Built in Ireland for teams selling to the public sector across Europe.
          </p>
        </div>

        <aside
          className="company-hero-panel"
          aria-label="What can I research in Civant?"
        >
          <div className="company-hero-panel-head">
            <span>Inside Civant</span>
            <strong>Three questions to ask about a buyer</strong>
          </div>
          <div className="company-origin-flow">
            <div>
              <strong>What did they buy?</strong>
              <p>Check the published notice and the contract award.</p>
            </div>
            <div>
              <strong>Who supplied it?</strong>
              <p>Look at past winners and the work each supplier took on.</p>
            </div>
            <div>
              <strong>When could they buy again?</strong>
              <p>Compare contract dates and repeat purchases.</p>
            </div>
          </div>
          <div className="company-hero-principles">
            <span>Buyers</span>
            <span>Suppliers</span>
            <span>Renewals</span>
          </div>
        </aside>
      </Section>

      <Section className="reading-band">
        <div className="section-heading-wrap company-reading">
          <p className="eyebrow">Mission</p>
          <h2 className="headline-lg">Give more suppliers time to compete</h2>
          <p className="card-body section-intro company-copy">
            Researching a market takes time. Smaller teams often have the least to spare.
          </p>
          <p className="card-body company-copy">
            We bring public notices, awards and contract dates together. Teams can check likely renewals, see who else supplies the buyer and use AI to read the documents.
          </p>
        </div>
      </Section>

      <Section muted>
        <div className="section-heading-wrap company-reading company-background-block">
          <div className="company-background-intro">
            <div className="company-background-heading">
              <p className="eyebrow">The challenge</p>
              <h2 className="headline-lg">A public notice is only part of the picture</h2>
              <p className="card-body section-intro company-copy">
                Anyone can read the tender once it appears. A supplier that knows the buyer’s history may already understand the sites, support needs and delivery constraints.
              </p>
            </div>
          </div>

          <div className="company-origin-system company-origin-system-thesis">
            <article className="company-system-thesis">
              <p className="module-label">Our approach</p>
              <h3>
                Make that history easier to find
              </h3>
              <p>
                Give teams access to previous awards and a way to check which contracts may come up again.
              </p>
            </article>

            <div className="company-why-grid">
              {companyWhyPoints.map((item) => (
                <article key={item.title} className="company-why-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>

            <p className="company-principle-line">
              The more time a supplier has to understand the work, the better they can judge whether to bid.
            </p>
          </div>
        </div>
      </Section>

      <Section muted>
        <MarketCoverageLinks eyebrow="Market coverage" />
      </Section>

      <Section>
        <div className="feature-story">
          <div className="feature-story-copy">
            <p className="eyebrow">The cost of waiting</p>
            <h2 className="headline-lg">What could you do with <span>more time?</span></h2>
            <p>Suppose a buyer needs support across several regions. The previous specification sets a response time. Can your team cover every location?</p>
            <p>With the last award and a likely renewal date, you have time to check delivery with partners before the next notice appears.</p>
            <CTAGroup
              primaryHref="/walkthrough/"
              primaryLabel={walkthroughCta}
              secondaryHref="/pricing/"
              secondaryLabel="View pricing"
            />
          </div>
          <MiniWorkspace layout="feature" start="panorama" />
        </div>
      </Section>

      <Section className="reading-band company-scope">
        <div className="section-heading-wrap">
          <p className="eyebrow">How it works</p>
          <h2 className="headline-lg">Where Civant fits in your bid process</h2>
        </div>
        <div className="grid grid-2 company-trust-grid">
          <article className="card company-trust-card">
            <h3 className="card-title">What Civant does</h3>
            <ul className="stack-list coverage-list">
              {whatCivantIs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="card company-trust-card company-trust-card-muted">
            <h3 className="card-title">What stays outside Civant</h3>
            <ul className="stack-list coverage-list">
              {whatCivantIsNot.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </Section>

      <Section className="reading-band">
        <div className="section-heading-wrap company-reading team-founder-section">
          <div className="team-founder-copy">
            <p className="eyebrow">Our founder</p>
            <h2 className="headline-lg">Who stands behind Civant?</h2>
            <p className="card-body section-intro company-copy">
              David Manrique leads Civant. He is responsible for how we describe the platform, explain our evidence and communicate the limits of a forecast.
            </p>
            <p className="card-body company-copy">
              We’ll publish independent findings only when we can explain the scope, limitations, actions and progress.
            </p>
          </div>

          <article className="team-founder-card">
            <div className="team-founder-identity">
              <div>
                <p className="module-label">Founder &amp; CEO</p>
                <h3 className="card-title">{founder.name}</h3>
                <p className="card-body founder-role">{founder.role}</p>
              </div>
            </div>
            <div className="team-founder-note">
              <p>Founder-led in Ireland.</p>
              <Link href={founder.profilePath} className="text-link">
                Read David’s profile
              </Link>
            </div>
          </article>
        </div>
      </Section>

      <Section>
        <div className="final-cta">
          <h2 className="headline-lg final-cta-title">See how Civant works in your market</h2>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/team"
            secondaryLabel="Meet the team"
          />
        </div>
      </Section>
    </>
  );
}
