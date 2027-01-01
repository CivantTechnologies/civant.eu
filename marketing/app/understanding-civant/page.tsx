import { walkthroughCta } from "../../lib/bookingMode";
import Link from "next/link";
import { MiniWorkspace } from "../concept/MiniWorkspace";
import { CTAGroup } from "../../components/site/CTAGroup";
import { Section } from "../../components/site/Section";
import { SchemaScript } from "../../components/site/SchemaScript";
import { CIVANT_DEFINITION, founder } from "../../lib/company";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  SITE_URL,
} from "../../lib/seo";
import { LIVE_MARKET_LIST } from "../../lib/markets";
import { MARKET_COVERAGE_SNAPSHOT } from "../../lib/siteFacts";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "How Civant works | Public procurement forecasts",
  description:
    "Find out who Civant is for, where the data comes from, how we check forecasts and what to look for before you bid.",
  path: "/understanding-civant",
});

type UnderstandingFaq = {
  question: string;
  answer: string;
};

type UnderstandingSection = {
  id: string;
  eyebrow: string;
  title: string;
  faqs: UnderstandingFaq[];
};

const operatingLayers = [
  {
    label: "When might they buy?",
    title: "Forecast",
    body: "Check when a buyer last awarded a contract and when a similar tender might appear.",
    href: "/platform#forecast",
    featured: true,
  },
  {
    label: "Who buys what you sell?",
    title: "Buyers",
    body: "Find public bodies with relevant purchases and follow the ones you want to work with.",
    href: "/platform#buyers",
    featured: false,
  },
  {
    label: "Who else competes?",
    title: "Competitors",
    body: "Check which suppliers have bid before and who holds the current contract.",
    href: "/platform#competitors",
    featured: false,
  },
];

const understandingSections: UnderstandingSection[] = [
  {
    id: "about-civant",
    eyebrow: "Platform",
    title: "About Civant",
    faqs: [
      {
        question: "What is Civant?",
        answer: CIVANT_DEFINITION,
      },
      {
        question: "Who is Civant for?",
        answer:
          "Sales, bid, partnerships and research teams use Civant to find public buyers, follow their purchasing plans and decide where to spend time.",
      },
      {
        question: "How is Civant different from tender alerts?",
        answer:
          "Alerts tell you when a tender opens. Civant also looks at what happened before it opened, such as a previous contract nearing its end. That gives you a reason to check a buyer earlier.",
      },
      {
        question: "What markets does Civant cover?",
        answer:
          `Civant covers ${LIVE_MARKET_LIST}. Coverage last reviewed on ${MARKET_COVERAGE_SNAPSHOT.dateLabel}.`,
      },
    ],
  },
  {
    id: "how-civant-works",
    eyebrow: "Method",
    title: "How Civant works",
    faqs: [
      {
        question: "How does Civant forecast tenders?",
        answer:
          "Civant checks past awards, contract lengths and how often the buyer buys similar products or services. It combines these patterns with public information to estimate when a buyer might tender again.",
      },
      {
        question: "How do I use Buyers and Competitors?",
        answer:
          "Start with a date range in Forecast. Use Buyers to check the organisation’s purchases and follow it. Open Competitors to see who bid and who won.",
      },
      {
        question: "What data does Civant use?",
        answer:
          "We use public procurement portals, official notices, contracts and awards. We also check budgets, funding, policy changes, industry news, public statements, websites and social channels for clues about future purchases.",
      },
      {
        question: "What are PINs and eForms?",
        answer:
          "A prior information notice (PIN) can tell you what a buyer plans to purchase. EU buyers use standard digital forms called eForms to publish notices about their plans, competitions and awards. Civant uses those records to follow a purchase over time.",
      },
      {
        question: "How accurate are Civant forecasts?",
        answer:
          "The score compares the strength of the signals. Confidence tells you how well the evidence supports them. Neither gives the odds of publication. We check forecasts against later tenders and only publish results with the dates, method, records and limits of each test.",
      },
      {
        question: "How does Civant use AI?",
        answer:
          "AI helps explain what a buyer needs, how well the purchase fits your business and what to check next. Civant’s forecasting model estimates the timing.",
      },
      {
        question: "Does Civant guarantee future tenders?",
        answer:
          "No. Buyers can change plans, extend a contract or cancel a purchase. A forecast gives you a time to investigate. It cannot guarantee publication or a win.",
      },
    ],
  },
  {
    id: "use-and-value",
    eyebrow: "In practice",
    title: "Using Civant",
    faqs: [
      {
        question: "How do teams use Civant?",
        answer:
          "Sales can shortlist buyers, bid teams can check likely dates and competitors, and partners can see when they might be needed. Everyone can work from the same records.",
      },
      {
        question: "When should I engage buyers?",
        answer:
          "Look for public consultations or requests for information from the buyer. Check which questions they invite and follow the contact process they publish.",
      },
      {
        question: "How does Civant help with bid strategy?",
        answer:
          "Check how much time you have, the value of previous awards and how often the same suppliers won. Compare that with your team’s capacity before you decide to bid.",
      },
      {
        question: "Can I use Civant to explore another country?",
        answer:
          "Yes. Compare markets by looking at recent buyers, the contracts they award and when they might buy again. Check how much information is available in each country before drawing conclusions.",
      },
    ],
  },
  {
    id: "company-and-trust",
    eyebrow: "Accountability",
    title: "Company and evidence",
    faqs: [
      {
        question: "Who is behind Civant?",
        answer:
          `${founder.name}, Civant’s founder and CEO, is responsible for the product, the evidence we use and the claims we publish. Advisers support him on product, infrastructure, finance and market strategy.`,
      },
      {
        question: "Is Civant a large team?",
        answer:
          "We’re a small team. We automate much of the work involved in processing procurement data and draw on specialist advisers.",
      },
      {
        question: "Where is Civant based?",
        answer:
          "We’re based in Ireland and cover public procurement markets across Europe.",
      },
      {
        question: "What do you publish about independent reviews?",
        answer:
          "We publish review findings when we can show what was tested, the results, any changes we made or still need to make, and the limits of the review. Selection for a programme or funding alone tells you nothing about forecast performance.",
      },
    ],
  },
];

const allFaqs = understandingSections.flatMap((section) => section.faqs);

const pageSchema = [
  buildFaqSchema(allFaqs),
  buildBreadcrumbSchema([
    { name: "Home", item: SITE_URL },
    { name: "Company", item: `${SITE_URL}/company` },
    { name: "Understanding Civant", item: `${SITE_URL}/understanding-civant` },
  ]),
];

export default function UnderstandingCivantPage() {
  return (
    <>
      <Section
        className="hero-block hero-section hero-compact company-hero understanding-hero"
        containerClassName="company-hero-container team-hero-container"
      >
        <div className="company-hero-copy understanding-hero-copy">
          <p className="eyebrow">Common questions</p>
          <h1 className="headline-xl">How <span className="headline-accent">Civant works</span></h1>
          <p className="text-lead">{CIVANT_DEFINITION}</p>
        </div>
      </Section>

      <Section id="operating-model" muted className="reading-band understanding-operating-section">
        <div className="section-heading-wrap understanding-operating-heading">
          <p className="eyebrow">Inside the platform</p>
          <h2 className="headline-lg">Look beyond the forecast date</h2>
          <p className="text-lead section-intro">
            Check the buyer’s previous contracts and the suppliers who won them. Those records help you decide whether the next tender is worth preparing for.
          </p>
        </div>

        <div className="understanding-operating-layout">
          <div className="understanding-operating-visual">
            <MiniWorkspace start="forecast-pipeline" layout="compact" />
          </div>

          <div className="understanding-operating-layers">
            {operatingLayers.map((layer) => (
              <Link
                key={layer.title}
                href={layer.href}
                className={`understanding-operating-layer${
                  layer.featured ? " understanding-operating-layer-featured" : ""
                }`}
              >
                <p className="module-label">{layer.label}</p>
                <h3 className="card-title">{layer.title}</h3>
                <p className="card-body">{layer.body}</p>
                <span className="text-link">See this in the platform</span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {understandingSections.map((section, index) => (
        <Section
          key={section.id}
          id={section.id}
          muted={index % 2 !== 0}
          className="understanding-faq-section"
        >
          <div className="section-heading-wrap understanding-faq-heading">
            <p className="eyebrow">{section.eyebrow}</p>
            <h2 className="headline-lg">{section.title}</h2>
          </div>

          <div className="solution-compact-faq understanding-faq-block">
            <div className="solution-compact-faq-list understanding-faq-list">
              {section.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="solution-compact-faq-item understanding-faq-item"
                >
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      ))}

      <Section id="what-civant-is-not">
        <div className="understanding-trust-grid">
          <div className="understanding-trust-copy">
            <p className="eyebrow">Reading a forecast</p>
            <h2 className="headline-lg">What a forecast can tell you</h2>
            <p className="text-lead section-intro">
              Use the estimate to decide when to look more closely. Check the underlying records before committing your team.
            </p>
          </div>
          <ul className="understanding-not-list" aria-label="How to read a forecast">
            <li>A forecast can appear before a tender notice.</li>
            <li>It draws on public information.</li>
            <li>The buyer can change the timing or cancel.</li>
            <li>Your team decides whether to bid.</li>
            <li>AI helps explain the evidence.</li>
          </ul>
        </div>
      </Section>

      <Section muted>
        <div className="understanding-example-callout">
          <p className="eyebrow">For example</p>
          <p>
            If you sell to universities in Spain, start with the dates in Forecast. Open Buyers to check what each university bought. In Competitors, see who won similar contracts before you shortlist the universities to follow.
          </p>
        </div>
      </Section>

      <Section>
        <div className="final-cta understanding-final-cta">
          <h2 className="headline-lg final-cta-title">
            Try it with a buyer you know
          </h2>
          <p className="text-lead platform-cta-copy">
            Bring a country, category or buyer. We’ll show you how to check past awards and read the forecast.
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
