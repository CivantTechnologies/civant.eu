import { walkthroughCta } from "../../lib/bookingMode";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import { SchemaScript } from "../../components/site/SchemaScript";
import { markets } from "../concept/examples";
import { LIVE_MARKET_LIST, LIVE_MARKETS } from "../../lib/markets";
import home from "../concept/Opening.module.css";
import s from "./Markets.module.css";
import {
  buildFaqSchema,
  buildPageMetadata,
  ORGANIZATION_ID,
  SITE_URL,
} from "../../lib/seo";
import { MARKET_COVERAGE_SNAPSHOT } from "../../lib/siteFacts";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "Public procurement across eight European markets | Civant",
  description:
    "Explore the eight European markets Civant covers. Compare procurement sources, past awards and contract renewal signals by country.",
  path: "/markets",
  image: "/images/social/markets.png",
});

const marketCoverageFaqs = [
  {
    question: "Which countries does Civant cover?",
    answer:
      `Civant covers ${LIVE_MARKET_LIST}. Coverage last reviewed on ${MARKET_COVERAGE_SNAPSHOT.dateLabel}.`,
  },
  {
    question: "What can I research in each market?",
    answer:
      "Compare tender notices, contract awards and buyer histories. The records available and the detail behind each forecast vary by source and country.",
  },
  {
    question: "How is Civant different from tender alerts?",
    answer:
      "An alert tells you when a notice appears. Past awards and contract dates help you plan for likely renewals before a buyer publishes a new tender.",
  },
  {
    question: "Do I have to pay per market?",
    answer:
      "No. All plans include the eight countries listed here.",
  },
  {
    question: "Where do the market-size figures come from?",
    answer:
      "Each country page links to the source behind its figure. Spending, advertised tender values and signed contracts measure different things. Check the source period and definition before comparing countries.",
  },
];

const marketHubSchema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Public procurement across eight European markets",
    url: `${SITE_URL}/markets`,
    description:
      "Compare sources, awards and contract renewal forecasts by country.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: LIVE_MARKETS.map((market, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${market.country} public procurement intelligence`,
        url: `${SITE_URL}/markets/${market.slug}`,
      })),
    },
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  },
  buildFaqSchema(marketCoverageFaqs),
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Markets",
        item: `${SITE_URL}/markets`,
      },
    ],
  },
];

// Keep the directory’s portal labels aligned with the homepage.
const tools = [
  ["Find tenders", "finder"],
  ["Research buyers", "buyers"],
  ["Check previous winners", "competitors"],
  ["Explore forecasts", "forecast"],
  ["Set alerts", "alerts"],
  ["View reports", "reports"],
];

export default function MarketsPage() {
  return (
    <>
      <section className={s.hero} aria-labelledby="market-heading">
        <div className={`${s.photo} ${s.strip}`} aria-hidden="true">
          {["it-campus", "construction", "network"].map((scene) => (
            <span key={scene}>
              <Image src={`/concept/scenes/${scene}.webp`} fill priority sizes="(max-width: 720px) 44vw, 27vw" alt="" />
            </span>
          ))}
        </div>
        <div className={s.wrap}>
          <div className={s.copy}>
            <p className={s.kicker}>Market coverage</p>
            <h1 id="market-heading">Eight markets.<br /><span>Where will you{"\u00a0"}sell?</span></h1>
            <p className={s.lead}>Find public buyers, see who won their last contracts and check when they might buy again. Every plan covers all eight countries.</p>
            <div className={s.actions}>
              <a className={s.primary} href="#live-coverage">Choose a country <ArrowDown size={18} aria-hidden /></a>
              <Link className={s.link} href="/walkthrough/">{walkthroughCta} <ArrowRight size={17} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={s.paper} id="live-coverage" aria-labelledby="country-list">
        <div className={s.wrap}>
          <div className={s.directoryTitle}>
            <h2 id="country-list">Explore by country</h2>
            <p className={s.caption}>Coverage reviewed {MARKET_COVERAGE_SNAPSHOT.dateLabel}</p>
          </div>
          <p className={s.note}>Figures use different years and measures. They can’t be ranked or added together. Estimate dates show when the source published its estimate. Open a country for the source and definition.</p>
          <div className={s.columnLabels} aria-hidden="true">
            <span>Market</span><span>Portal</span><span>What the figure measures</span><span>National figure</span>
          </div>
          <ul className={s.directory}>
            {LIVE_MARKETS.map(market => (
              <li key={market.slug}>
                <Link href={`/markets/${market.slug}/`} className={s.row}>
                  <span className={s.country}>
                    <span className={home.stripes} data-market={market.slug} aria-hidden><i /><i /><i /></span>
                    {market.country}
                  </span>
                  <span className={s.sources}>{markets.find(item => item.slug === market.slug)?.portal}</span>
                  <span className={s.measure}>{market.procurementSpend.label}<small>{market.procurementSpend.period}</small></span>
                  <strong className={s.amount}>{market.procurementSpend.value}</strong>
                  <ArrowRight size={20} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.tint} aria-labelledby="tools-heading">
        <div className={s.wrap + " " + s.split}>
          <div>
            <p className={s.kicker}>Inside Civant</p>
            <h2 id="tools-heading">Who buys <span>what you sell?</span></h2>
            <p className={s.body}>Search national notices and Tenders Electronic Daily (TED). Follow the buyer from a past award to a possible renewal.</p>
            <Link href="/platform/" className={s.link}>Explore the platform <ArrowRight size={17} aria-hidden /></Link>
          </div>
          <nav aria-label="Platform features" className={s.tools}>
            {tools.map(([label, slug]) => (
              <Link href={`/platform/#${slug}`} key={slug}>{label}<ArrowRight size={18} aria-hidden /></Link>
            ))}
          </nav>
        </div>
      </section>

      <section className={s.paper} aria-labelledby="coverage-questions">
        <div className={s.wrap + " " + s.split}>
          <div>
            <h2 id="coverage-questions">Questions about coverage</h2>
            <Link className={s.link} href="/resources/european-procurement-coverage-what-market-coverage-really-means/">
              Read the coverage guide <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <div className={s.faq}>
            {marketCoverageFaqs.map(({question, answer}) => (
              <details key={question}>
                <summary>{question}<Plus size={20} aria-hidden /></summary>
                <p>{answer}</p>
              </details>
            ))}
            <details>
              <summary>How do you estimate renewal dates?<Plus size={20} aria-hidden /></summary>
              <p>We check contract terms, framework end dates and repeat purchases. Early notices, grants, public budgets and recruitment can also point to new demand. AI helps read the tender documents. Separate forecasting rules estimate timing.</p>
              <div className={s.related}>
                <Link href="/methodology/#evidence-model">Public records</Link>
                <Link href="/methodology/#forecast-validation">Checking forecasts</Link>
              </div>
            </details>
          </div>
        </div>
      </section>
      <section className={s.close} aria-labelledby="market-cta">
        <div className={s.wrap + " " + s.final}>
          <div>
            <h2 id="market-cta">Bring your <span>target market.</span></h2>
            <p className={s.body}>We’ll look up buyers in your sector and see who won their last contracts.</p>
          </div>
          <div className={s.actions}>
            <Link className={s.primary} href="/walkthrough/">{walkthroughCta} <ArrowRight size={18} aria-hidden /></Link>
            <Link className={s.link} href="/pricing/">View pricing</Link>
          </div>
        </div>
      </section>
      <SchemaScript data={marketHubSchema} />
    </>
  );
}
