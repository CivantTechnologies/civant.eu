import Link from "next/link";
import { Section } from "../../components/site/Section";
import { buildPageMetadata } from "../../lib/seo";
import {
  VALIDATION_PUBLICATION_PRINCIPLES,
  VALIDATION_RECORD_PATH,
  VALIDATION_RECORD_REVIEWED,
  VALIDATION_SUMMARY,
} from "../../lib/validation";

export const dynamic = "force-static";

export const metadata = {
  ...buildPageMetadata({
    title: "How Civant publishes independent reviews",
    description:
      "See what each published review will cover, how we explain its limits and what we do about the findings.",
    path: VALIDATION_RECORD_PATH,
    index: false,
  }),
  robots: { index: false, follow: false, noarchive: true },
};

export default function ValidationPage() {
  return (
    <>
      <Section
        className="hero-block hero-section company-hero validation-hero"
        containerClassName="company-hero-container validation-hero-container"
      >
        <div className="company-hero-copy validation-hero-copy">
          <p className="eyebrow">Independent reviews</p>
          <h1 className="headline-xl">What a review <span className="headline-accent">can tell you</span></h1>
          <p className="text-lead">{VALIDATION_SUMMARY}</p>
          <p className="company-hero-proof">
            Publication standard last reviewed {VALIDATION_RECORD_REVIEWED}.
          </p>
        </div>

        <aside className="company-hero-panel validation-hero-panel">
          <div className="company-hero-panel-head">
            <span>Publication standard</span>
            <strong>What each published review will cover</strong>
          </div>
          <div className="company-origin-flow">
            <div>
              <strong>Scope</strong>
              <p>Who carried out the review, what they checked and how.</p>
            </div>
            <div>
              <strong>Outcome</strong>
              <p>What the reviewers found and what we changed.</p>
            </div>
            <div>
              <strong>Limits</strong>
              <p>Which questions the review leaves open.</p>
            </div>
          </div>
        </aside>
      </Section>

      <Section muted className="reading-band">
        <div className="validation-principles-grid">
          {VALIDATION_PUBLICATION_PRINCIPLES.map((principle) => (
            <article key={principle.title} className="card validation-principle-card">
              <p className="module-label">{principle.label}</p>
              <h2 className="card-title">{principle.title}</h2>
              <p className="card-body">{principle.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="final-cta">
          <h2 className="headline-lg final-cta-title">How do we check a forecast?</h2>
          <p className="text-lead platform-cta-copy">
            See how we compare a forecast with later tender notices and what the results can tell you.
          </p>
          <div className="button-row">
            <Link href="/methodology" className="btn btn-primary">
              Explore our method
            </Link>
            <Link href="/company" className="btn btn-secondary">
              About Civant
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
