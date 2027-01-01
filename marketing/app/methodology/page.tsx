import { walkthroughCta } from "../../lib/bookingMode";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Clock3,
  FileText,
  Globe2,
  ListChecks,
  Radar,
  SearchCheck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { CTAGroup } from "../../components/site/CTAGroup";
import { Section } from "../../components/site/Section";
import { SchemaScript } from "../../components/site/SchemaScript";
import { CIVANT_SHORT_DEFINITION } from "../../lib/company";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  SITE_URL,
} from "../../lib/seo";
import {
  VALIDATION_RECORD_PATH,
  VALIDATION_SUMMARY,
} from "../../lib/validation";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "How Civant forecasts public tenders",
  description:
    "See how past purchases and contract dates help Civant estimate when a buyer may tender again, and how we check forecasts against published notices.",
  path: "/methodology",
  image: "/images/social/methodology.png",
});

const methodologyFaqs = [
  {
    question: "How does Civant forecast upcoming tenders?",
    answer:
      "We compare when a buyer last bought similar goods or services with contract end dates, seasonal patterns and framework expiry dates. We check the strength of the records before estimating a range of dates.",
  },
  {
    question: "What data sources does Civant use?",
    answer:
      "We use procurement notices, awards and contract dates. We also check public budgets, grants, recruitment, policy changes and early notices for evidence linked to a buyer and category.",
  },
  {
    question: "What do the score and confidence mean?",
    answer:
      "A higher score means stronger signals compared with other forecasts. It cannot tell you the odds of a tender appearing. Confidence is a separate measure of the quality and coverage of the underlying records.",
  },
  {
    question: "How accurate are Civant forecasts?",
    answer:
      "We compare dated forecasts with the tenders buyers later publish. We only share accuracy figures when you can check the forecasts tested, the time period, the method, the evidence and the limits of the test.",
  },
  {
    question: "Does AI calculate the forecast?",
    answer:
      `No. ${CIVANT_SHORT_DEFINITION} The model applies fixed rules to procurement records. AI helps you read documents and assess the fit of a contract. It cannot change a forecast score.`,
  },
  {
    question: "Can the date change?",
    answer:
      "Yes. A buyer can extend a contract, change the scope or decide against a new tender. Use the forecast to plan your research and check the published notice for confirmed dates.",
  },
  {
    question: "What can change a forecast?",
    answer:
      "A prior information notice, a confirmed budget or a relevant hiring decision can support an estimate. We check the source and link it to the buyer and category. We limit its effect on the score and give it less weight as it ages.",
  },
  {
    question: "Does a competitor’s win affect the forecast?",
    answer:
      "The buyer’s purchasing history helps us estimate timing. Competitor profiles help you see who won, where else they supply and how often they bid. They do not enter the timing formula directly.",
  },
];

const methodologyPipeline = [
  {
    step: "01",
    title: "Match public records",
    body: "We match buyer names, suppliers, categories, dates and contracts across sources.",
  },
  {
    step: "02",
    title: "Check buying patterns",
    body: "We check how often the buyer buys, seasonal trends, expiry dates and the quality of the records.",
  },
  {
    step: "03",
    title: "Estimate the window",
    body: "The model estimates a range of dates, scores the opportunity and rates the quality of the evidence.",
  },
  {
    step: "04",
    title: "Show the evidence",
    body: "You can review what influenced the forecast before committing your team.",
  },
];

const methodologyItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "How Civant forecasts public tenders",
  description:
    "Civant compares past contracts, purchase dates and relevant public announcements to estimate when a buyer may publish a tender.",
  itemListElement: methodologyPipeline.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.title,
    description: item.body,
  })),
};

const methodologySchema = [
  buildFaqSchema(methodologyFaqs),
  methodologyItemListSchema,
  buildBreadcrumbSchema([
    { name: "Home", item: SITE_URL },
    { name: "Methodology", item: `${SITE_URL}/methodology` },
  ]),
];

const evidenceSources = [
  {
    icon: FileText as LucideIcon,
    title: "Procurement history",
    signal: "Notices and awards",
  },
  {
    icon: Clock3 as LucideIcon,
    title: "Contract terms",
    signal: "Dates and renewal options",
  },
  {
    icon: CalendarDays as LucideIcon,
    title: "Seasonality",
    signal: "Busy months by category",
  },
  {
    icon: ListChecks as LucideIcon,
    title: "Framework expiry",
    signal: "When a framework ends",
  },
  {
    icon: Radar as LucideIcon,
    title: "Repeat purchases",
    signal: "How often a buyer buys",
  },
  {
    icon: Globe2 as LucideIcon,
    title: "Public announcements",
    signal: "Relevance and age",
  },
];

const methodologyOutputs = [
  {
    icon: CalendarDays as LucideIcon,
    title: "Publication window",
    body: "When a tender may appear",
  },
  {
    icon: Activity as LucideIcon,
    title: "Forecast score",
    body: "Relative strength of the signals",
  },
  {
    icon: ShieldCheck as LucideIcon,
    title: "Confidence",
    body: "Quality of the evidence",
  },
];

const intelligenceLayers = [
  {
    title: "Forecast model",
    body: "See when a tender may appear, how strong the pattern is and which records support it.",
    href: "/platform#forecast",
  },
  {
    title: "Buyer intelligence",
    body: "Check how frequently this buyer returns to market and how its requirements have changed.",
    href: "/platform#buyers",
  },
  {
    title: "Competitor intelligence",
    body: "See who won the last contract and where else that supplier works. Use this to assess the competition.",
    href: "/platform#competitors",
  },
];

const coreSignals = [
  {
    title: "Early notices",
    body: "A prior information notice (PIN), a market consultation or an eForms notice can reveal what a buyer is considering.",
  },
  {
    title: "Public-sector hiring",
    body: "Recruitment for a specialist role or a delivery team can indicate that a buyer is preparing a programme.",
  },
  {
    title: "Budgets and grants",
    body: "An approved budget or grant can show whether a buyer has funding for a proposed project.",
  },
  {
    title: "Policies and deadlines",
    body: "A change in regulation or a public programme deadline can help explain when a buyer might need a service.",
  },
];

const coreSignalPrinciple = {
  title: "How much weight do these carry?",
  body: "A public announcement alone cannot replace a purchasing record. We limit its effect and reduce its weight over time. News reports remain background research unless we can verify and link the evidence.",
};

const responsibleInterpretation = [
  {
    icon: FileText as LucideIcon,
    title: "Read the record",
    body: "Check the previous contract and the dates behind the forecast.",
  },
  {
    icon: ShieldCheck as LucideIcon,
    title: "Check confidence",
    body: "Look for repeated purchases and records that support the same timing.",
  },
  {
    icon: ListChecks as LucideIcon,
    title: "Decide where to focus",
    body: "Compare the buyer’s requirements with your team’s capacity and experience.",
  },
];

const validationLoop = [
  {
    icon: FileText as LucideIcon,
    title: "Record the forecast",
    body: "We save the dates, score, confidence and supporting evidence when we calculate the forecast.",
  },
  {
    icon: CalendarDays as LucideIcon,
    title: "Check later notices",
    body: "We look for a tender that the buyer subsequently publishes.",
  },
  {
    icon: SearchCheck as LucideIcon,
    title: "Compare the records",
    body: "We check the buyer, category, dates and supporting details against the original forecast.",
  },
  {
    icon: ShieldCheck as LucideIcon,
    title: "Measure performance",
    body: "We group forecasts with known outcomes and check how often the results match the estimates. We test model changes separately.",
  },
];

const validationMeasures = [
  "Original forecast",
  "Buyer, category and dates",
  "Results by group",
];

export default function MethodologyPage() {
  return (
    <div className="methodology-page">
      <Section
        className="hero-block hero-section hero-feature methodology-hero"
        containerClassName="methodology-hero-container"
      >
        <div className="methodology-hero-copy">
          <p className="eyebrow">Methodology</p>
          <h1 className="headline-xl">When might a buyer <span className="headline-accent">tender again?</span></h1>
          <p className="text-lead">
            We check what the buyer bought last time, how often they buy it and when the contract ends. That gives your team a window to investigate before a new notice appears.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/platform#forecast"
            secondaryLabel="See a forecast"
          />
        </div>
        <figure className="contract-scope">
          <figcaption>Reading a contract</figcaption>
          <ol>
            <li><strong>Last award</strong><span>When did the contract start?</span></li>
            <li><strong>Initial term</strong><span>When does it end?</span></li>
            <li><strong>Extension options</strong><span>Could the buyer extend it?</span></li>
          </ol>
        </figure>
      </Section>

      <Section id="evidence-model" muted className="reading-band">
        <div className="methodology-data-engine">
          <div className="methodology-data-copy">
            <p className="eyebrow">Behind the forecast</p>
            <h2 className="headline-lg">What goes into an estimate?</h2>
            <p className="text-lead section-intro">
              We match notices and awards across sources. The same records and rules produce the same result. AI can help read the documents, but it cannot change the score.
            </p>
            <Link href="#forecast-validation" className="feature-link">How we check results <ArrowDown size={17} aria-hidden /></Link>
          </div>
          <div className="evidence-ledger">
            <section aria-labelledby="record-sources">
              <h3 id="record-sources">What we check</h3>
              <dl>
                {evidenceSources.map(({ icon: Icon, title, signal }) => (
                  <div key={title}>
                    <dt><Icon size={20} aria-hidden />{title}</dt>
                    <dd>{signal}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section aria-labelledby="forecast-results">
              <p className="eyebrow">Fixed rules</p>
              <h3 id="forecast-results">Timing and confidence</h3>
              <p>The model weighs each pattern against the quality and coverage of the available records.</p>
              <dl aria-label="What you see">
                {methodologyOutputs.map(({ icon: Icon, title, body }) => (
                  <div key={title}>
                    <dt><Icon size={20} aria-hidden />{title}</dt>
                    <dd>{body}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
          <ol className="method-flow" aria-label="Forecasting methodology stages">
            {methodologyPipeline.map(({ step, title, body }) => (
              <li key={step}>
                <span aria-hidden>{step}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <section className="method-applications">
            <div>
              <p className="eyebrow">Using the results</p>
              <h3>When to prepare and who to research</h3>
              <p>A buyer’s past purchases help us estimate timing. Previous winners give your team a separate view of the competition.</p>
            </div>
            <div>
              {intelligenceLayers.map((layer) => (
                <Link key={layer.title} href={layer.href}>
                  <strong>{layer.title} <ArrowRight size={18} aria-hidden /></strong>
                  <span>{layer.body}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </Section>

      <Section className="reading-band sources-list">
        <div className="section-heading-wrap">
          <p className="eyebrow">Public announcements</p>
          <h2 className="headline-lg">
            What else points to a new tender?
          </h2>
          <p className="text-lead section-intro">
            We check the source, match it to the buyer and confirm that it concerns the same type of purchase before it can affect the score.
          </p>
        </div>
        <div className="grid grid-2 methodology-grid methodology-signal-grid">
          {coreSignals.map((signal) => (
            <article key={signal.title} className="card methodology-signal-card">
              <h3 className="card-title">{signal.title}</h3>
              <p className="card-body">{signal.body}</p>
            </article>
          ))}
        </div>
        <div className="methodology-signal-principle">
          <span>Scoring</span>
          <h3>{coreSignalPrinciple.title}</h3>
          <p>{coreSignalPrinciple.body}</p>
        </div>
      </Section>

      <Section id="forecast-validation">
        <div className="section-heading-wrap">
          <p className="eyebrow">Checking the results</p>
          <h2 className="headline-lg">
            Did the tender appear when expected?
          </h2>
          <p className="text-lead section-intro">
            We compare the original forecast with later notices. We check results across groups of forecasts with known outcomes, including how closely the model’s estimates match what actually happened.
          </p>
        </div>
        <div className="methodology-validation-console">
          <div className="methodology-validation-loop" role="group" aria-label="Civant validation loop">
            {validationLoop.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="methodology-validation-step">
                  <Icon aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="methodology-validation-measures" role="group" aria-label="Validation measures">
            {validationMeasures.map((measure) => (
              <span key={measure}>{measure}</span>
            ))}
          </div>
          <p className="methodology-validation-principle">
            <strong>We review each model change separately.</strong> A single tender result does not automatically change the rules.
          </p>
        </div>
        <div className="methodology-independent-review">
          <div>
            <p className="module-label">Independent reviews</p>
            <h3>What we’ll publish</h3>
            <p>{VALIDATION_SUMMARY}</p>
          </div>
          <Link href={VALIDATION_RECORD_PATH} className="btn btn-secondary">
            Read our publication standard
          </Link>
        </div>
        <div className="grid grid-2 solution-related-grid methodology-validation-links editorial-links">
          <Link
            href="/resources/external-signals-in-public-procurement"
            className="card card-link interactive-surface methodology-resource-card"
          >
            <div className="methodology-resource-image">
              <Image src="/images/resources/marks/calendar.svg" alt="" width={140} height={140} />
            </div>
            <div className="methodology-resource-copy">
              <h3 className="card-title">Reading early notices</h3>
              <p className="card-body">
                Learn how to check a prior information notice, a public budget or a grant for clues to a buyer’s next purchase.
              </p>
              <span className="card-link-cta">Read the guide <ArrowRight size={17} aria-hidden /></span>
            </div>
          </Link>
          <Link
            href="/resources/competitor-intelligence-in-public-procurement"
            className="card card-link interactive-surface methodology-resource-card"
          >
            <div className="methodology-resource-image">
              <Image src="/images/resources/marks/supplier.svg" alt="" width={140} height={140} />
            </div>
            <div className="methodology-resource-copy">
              <h3 className="card-title">Researching a competitor</h3>
              <p className="card-body">
                Find out how to use past awards to understand the current supplier’s position before you decide to bid.
              </p>
              <span className="card-link-cta">Read the guide <ArrowRight size={17} aria-hidden /></span>
            </div>
          </Link>
        </div>
      </Section>

      <Section muted>
        <div className="methodology-governance-band">
          <div className="methodology-governance-copy">
            <p className="eyebrow">Using forecasts</p>
            <h2 className="headline-lg">
              How to use a forecast in a bid review
            </h2>
            <p className="text-lead section-intro">
              Use the score to compare the strength of the signals. It cannot tell you the odds of publication. Check confidence separately to see how much evidence supports the forecast.
            </p>
          </div>
          <div className="methodology-governance-rail">
            {responsibleInterpretation.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="methodology-governance-item">
                  <Icon aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      <Section className="reading-band method-questions">
        <div className="methodology-compact-faq">
          <h3 className="card-title">Questions about forecasts</h3>
          <div className="methodology-compact-faq-list">
          {methodologyFaqs.map((item) => (
            <details key={item.question} className="methodology-compact-faq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="methodology-final-cta">
          <div className="methodology-final-cta-copy">
            <p className="eyebrow">Your market</p>
            <h2 className="headline-lg final-cta-title">
              See what’s behind a forecast
            </h2>
            <p className="text-lead platform-cta-copy">
              Bring one product and a market. We’ll look at past contracts, previous winners and when a buyer may return to market.
            </p>
            <CTAGroup
              primaryHref="/walkthrough/"
              primaryLabel={walkthroughCta}
              secondaryHref="/pricing/"
              secondaryLabel="View pricing"
            />
          </div>
        </div>
      </Section>
      <SchemaScript data={methodologySchema} />
    </div>
  );
}
