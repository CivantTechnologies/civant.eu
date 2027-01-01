import { walkthroughCta } from "../../lib/bookingMode";
import { MiniWorkspace } from "../concept/MiniWorkspace";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  CalendarClock,
  ClipboardCheck,
  ChevronDown,
  FileText,
  Target,
  Trophy,
} from "lucide-react";
import "./team-legibility.css";
import { CTAGroup } from "../../components/site/CTAGroup";
import { Section } from "../../components/site/Section";
import { MarketCoverageLinks } from "../../components/site/MarketCoverageLinks";
import { SchemaScript } from "../../components/site/SchemaScript";
import { buildFaqSchema, buildPageMetadata } from "../../lib/seo";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "How sales and bid teams use Civant",
  description:
    "See how sales, bid, marketing and technical teams use previous awards and renewal dates to plan for public tenders.",
  path: "/use-cases",
  image: "/images/social/use-cases.png",
});

const decisionGrid = [
  {
    title: "Prioritise accounts",
    body: "Find buyers who regularly purchase what you sell.",
  },
  {
    title: "Set realistic targets",
    body: "Use past awards and renewal dates to plan which contracts to count towards your targets.",
  },
  {
    title: "Plan campaigns",
    body: "Choose events and content for the sectors where you see repeat demand.",
  },
  {
    title: "Prepare bids earlier",
    body: "Collect references and check requirements before deadlines approach.",
  },
  {
    title: "Reserve presales time",
    body: "Set aside engineering time for bids that need a technical review.",
  },
  {
    title: "Agree priorities",
    body: "Decide together which buyers deserve time and budget.",
  },
];

const lifecycleStages = [
  {
    stage: "Early notices",
    body: "A consultation or approved budget can point to future work.",
    mode: "civant",
    icon: Activity,
  },
  {
    stage: "Past purchases",
    body: "Check how often this buyer purchases similar services.",
    mode: "civant",
    icon: Building2,
  },
  {
    stage: "Renewal window",
    body: "Review the last contract and its extension options.",
    mode: "civant",
    icon: CalendarClock,
  },
  {
    stage: "Preparation",
    body: "Check delivery partners and staff availability.",
    mode: "civant",
    icon: Target,
  },
  {
    stage: "Tender published",
    body: "Confirm the new requirements and deadline.",
    mode: "market",
    icon: FileText,
  },
  {
    stage: "Bid decision",
    body: "Use your earlier research to decide whether to bid.",
    mode: "market",
    icon: ClipboardCheck,
  },
  {
    stage: "Award",
    body: "The result adds to the buyer’s history for the next review.",
    mode: "value",
    icon: Trophy,
  },
];

const operatingUseCases = [
  {
    team: "Sales Directors",
    role: "sales",
    title: "Set sales targets around buying dates",
    timing: "Quarterly planning",
    body:
      "Check which buyers have contracts approaching their end. Decide who will follow each account and what can reasonably enter this quarter’s pipeline.",
    decisions: [
      "Which accounts deserve attention this quarter?",
      "Which buyers regularly return to market?",
      "Which opportunities merit a closer look?",
      "What could slip into next year?",
    ],
  },
  {
    team: "Marketing Teams",
    role: "marketing",
    title: "Plan campaigns around likely demand",
    timing: "Campaign planning",
    body:
      "Compare repeat purchases across regions and sectors. Agree with sales where an event, article or advert would help you reach relevant buyers.",
    decisions: [
      "Which events deserve budget?",
      "Which regions need a targeted campaign?",
      "Where could search advertising support sales?",
      "When should we publish new material?",
    ],
  },
  {
    team: "Account Managers",
    role: "accounts",
    title: "Plan your next account review",
    timing: "Before a customer meeting",
    body:
      "Check what each organisation bought last time, who supplied it and when the contract could end. Use those details to plan your questions.",
    decisions: [
      "Which buyers should I visit?",
      "Who already supplies this account?",
      "Which contracts could come up soon?",
      "Where should I start in a new territory?",
    ],
  },
  {
    team: "Technical and Presales Teams",
    role: "technical",
    title: "Reserve time for specialist work",
    timing: "Resource planning",
    body:
      "Review previous specifications for demanding installations, integrations and support requirements. Estimate engineering time before committing a specialist.",
    decisions: [
      "Which opportunities may need technical preparation?",
      "Which documents can we prepare in advance?",
      "Where will we need engineering time?",
      "Which requirements need a partner’s input?",
    ],
  },
  {
    team: "Partnership and Regional Teams",
    role: "partnerships",
    title: "Identify where you need a local partner",
    timing: "Entering a new region",
    body:
      "Check the previous locations, support hours and delivery terms. Contact potential partners early enough to confirm the work each can take on.",
    decisions: [
      "Which markets need partner support?",
      "Where does local presence matter?",
      "Which partners should we speak to now?",
      "Where can we deliver with our current team?",
    ],
  },
  {
    team: "Leadership",
    role: "leadership",
    title: "Give each opportunity an owner",
    timing: "Management review",
    body:
      "Use the same buyer records to check sales targets, staffing and delivery risks. Agree which opportunities to investigate and when to review them.",
    decisions: [
      "Where should we invest attention?",
      "Which markets justify budget?",
      "Which targets are realistic?",
      "Which teams need to get involved first?",
    ],
  },
];

const alignmentFlow = [
  { title: "Buyer history", task: "Sales checks the last award and who won it." },
  { title: "Likely dates", task: "The bid lead checks the contract end date and any extensions." },
  { title: "Priorities", task: "Presales checks the technical requirements and estimates the work." },
  { title: "Next steps", task: "The team names an owner and sets a review date." },
];

const useCaseFaqs = [
  {
    question: "Which teams can use Civant?",
    answer:
      "Sales and account teams research buyers. Marketing plans campaigns. Bid, technical and partner teams check what it would take to deliver the work.",
  },
  {
    question: "How do commercial teams use Civant?",
    answer:
      "They compare previous purchases and contract end dates to choose which accounts to follow and set realistic sales targets.",
  },
  {
    question: "How do marketing teams use Civant?",
    answer:
      "They use planned purchases and renewal patterns to decide which sectors, events and campaigns deserve budget.",
  },
  {
    question: "How do technical and presales teams use Civant?",
    answer:
      "They review previous requirements, check whether specialists are available and prepare evidence for likely technical requirements.",
  },
  {
    question: "Why research a contract before publication?",
    answer:
      "A notice can leave little time to find a delivery partner or check technical requirements. Earlier research gives you more time to prepare.",
  },
  {
    question: "How does Civant support leadership planning?",
    answer:
      "Leaders can see upcoming work alongside their team’s commitments and decide where to allocate staff and budget.",
  },
];

const useCasesSchema = buildFaqSchema(useCaseFaqs);

export default function UseCasesPage() {
  return (
    <>
      <Section
        className="hero-block hero-section hero-feature use-cases-hero"
        containerClassName="product-intro"
      >
        <div className="use-cases-hero-copy">
          <p className="eyebrow">Use Cases</p>
          <h1 className="headline-xl">Plan bids together.</h1>
          <p className="text-lead">
            See which contracts are likely to come up for renewal. Give sales, marketing and engineering time to prepare before the tender goes live.
          </p>
          <CTAGroup
            primaryHref="/walkthrough/"
            primaryLabel={walkthroughCta}
            secondaryHref="/pricing/"
            secondaryLabel="View pricing"
          />
        </div>
        <MiniWorkspace start="bids" layout="compact" />
      </Section>

      <Section muted className="reading-band">
        <div className="use-cases-lifecycle-section">
          <div className="section-heading-wrap use-cases-section-heading">
            <p className="eyebrow">From first signs to award</p>
            <h2 className="headline-lg">What happens before a buyer publishes?</h2>
            <p className="text-lead section-intro">
              Review the last purchase and look for changes in the buyer’s plans. When a new notice arrives, check the exact terms before bidding.
            </p>
          </div>

          <div className="bid-stages">
            {[
              { title: "Before publication", copy: "Research the buyer and check delivery options.", early: true },
              { title: "Once the notice appears", copy: "Confirm the terms, decide whether to bid and assign the work.", early: false },
            ].map(({ title, copy, early }) => (
              <section key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
                <ol aria-label={title}>
                  {lifecycleStages.filter(item => (item.mode === "civant") === early).map(({ stage, icon: Icon, body }) => (
                    <li key={stage}>
                      <Icon size={20} aria-hidden />
                      <div>
                        <strong>{stage}</strong>
                        <p>{body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="feature-story">
          <div className="feature-story-copy">
            <p className="eyebrow">Team planning</p>
            <h2 className="headline-lg">Who’s winning work with <span>your buyers?</span></h2>
            <p>This supplier won 18 contracts across 13 public bodies. When we captured the profile, two contracts were due to end within a year.</p>
            <p>Find the buyers behind those contracts and check when they last went to market.</p>
            <Link className="feature-link" href="/resources/competitor-intelligence-in-public-procurement/">
              Read the supplier example <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <MiniWorkspace start="competitors" layout="feature" />
        </div>
        <div className="supplier-invitation">
          <p>Bring a supplier’s name. We’ll show you how to trace their past awards.</p>
          <Link className="btn btn-primary" href="/walkthrough/">{walkthroughCta}</Link>
        </div>
        <div className="use-cases-decision-grid">
          {decisionGrid.map((item) => (
            <article key={item.title} className="use-cases-decision-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="reading-band">
        <div className="section-heading-wrap use-cases-section-heading">
          <p className="eyebrow">Team use cases</p>
          <h2 className="headline-lg">Questions for your next team meeting</h2>
          <p className="text-lead section-intro">
            Use the same contract record to plan sales, marketing, technical work and delivery.
          </p>
        </div>
        <div className="use-cases-operating-grid">
          {[operatingUseCases.slice(0, 3), operatingUseCases.slice(3)].map(group => (
            <div className="role-column" key={group[0].role}>
              {group.map(item => (
                <details key={item.role} className="use-cases-operating-card" id={item.role}>
                  <summary>
                    <span className="module-label">{item.team}</span>
                    <span className="role-intent">{item.title}</span>
                    <ChevronDown aria-hidden size={21} />
                  </summary>
                  <p>{item.body}</p>
                  <div>
                    <span>{item.timing}</span>
                    <ul>
                      {item.decisions.map(decision => <li key={decision}>{decision}</li>)}
                    </ul>
                    <Link href={`/walkthrough/?role=${item.role}`} className="feature-link">
                      {walkthroughCta} <ArrowRight size={17} aria-hidden />
                    </Link>
                  </div>
                </details>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section muted>
        <div className="handoff">
          <p className="eyebrow">Working together</p>
          <h2 className="headline-lg">Agree who takes the next step</h2>
          <ol className="handoff-steps" aria-label="Team planning steps">
            {alignmentFlow.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.task}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section muted className="solution-coverage-section">
        <MarketCoverageLinks eyebrow="Coverage" compact />
      </Section>

      <Section>
        <div className="solution-compact-faq">
          <h3 className="card-title">Questions from sales and bid teams</h3>
          <div className="solution-compact-faq-list">
            {useCaseFaqs.map((faq) => (
              <details key={faq.question} className="solution-compact-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="final-cta">
          <div className="handoff-close">
            <p className="eyebrow">Your market</p>
            <h2 className="headline-lg final-cta-title">
              Bring a buyer or a product
            </h2>
            <p className="text-lead platform-cta-copy">
              We’ll show you how to find previous contracts, check who won and spot signs of a renewal.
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
      <SchemaScript data={useCasesSchema} />
    </>
  );
}
