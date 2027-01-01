import { walkthroughCta } from "../../../lib/bookingMode";
import { SectorImage } from "../../../components/site/SectorImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Plus } from "lucide-react";
import { SchemaScript } from "../../../components/site/SchemaScript";
import { markets } from "../../concept/examples";
import home from "../../concept/Opening.module.css";
import s from "../Markets.module.css";
import { sectorPhotos } from "../../../lib/sectorPhotography";
import { getMarketBySlug, MARKETS } from "../../../lib/markets";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
  SITE_URL,
} from "../../../lib/seo";
import { MARKET_COVERAGE_SNAPSHOT } from "../../../lib/siteFacts";

export const dynamic = "force-static";
export const dynamicParams = false;

type MarketPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return MARKETS.map((market) => ({ slug: market.slug }));
}

function marketTitle(country: string) {
  return `Public procurement intelligence in ${country === "United Kingdom" ? "the UK" : country}`;
}

export async function generateMetadata({ params }: MarketPageProps) {
  const { slug } = await params;
  const market = getMarketBySlug(slug);

  if (!market) {
    return {};
  }

  return buildPageMetadata({
    title: marketTitle(market.country),
    description: market.metaDescription || market.description,
    path: `/markets/${market.slug}`,
  });
}

function buildMarketSchema(market: NonNullable<ReturnType<typeof getMarketBySlug>>) {
  return [
    buildServiceSchema({
      name: marketTitle(market.country),
      description: market.description,
      path: `/markets/${market.slug}`,
      serviceType: `${market.country} procurement intelligence`,
      areaServed: market.country,
    }),
    buildBreadcrumbSchema([
      { name: "Home", item: SITE_URL },
      { name: "Markets", item: `${SITE_URL}/markets` },
      { name: market.country, item: `${SITE_URL}/markets/${market.slug}` },
    ]),
    buildFaqSchema(market.faqs),
  ];
}

// Sector illustrations come from the same local library as the homepage.
const scenes: Record<string, string> = {
  ireland: "/concept/scenes/main.webp",
  "united-kingdom": "/concept/scenes/network.webp",
  spain: "/concept/scenes/parks.webp",
  france: sectorPhotos.healthcare.src,
  italy: sectorPhotos.education.src,
  finland: sectorPhotos.education.src,
  belgium: sectorPhotos.construction.src,
  germany: "/concept/scenes/it-campus.webp",
};

export default async function MarketPage({ params }: MarketPageProps) {
  const { slug } = await params;
  const market = getMarketBySlug(slug);

  if (!market) {
    notFound();
  }

  const schema = buildMarketSchema(market);
  const bookingPath = `/walkthrough/?market=${market.slug}`;
  const spend = market.procurementSpend;
  const portal = markets.find(item => item.slug === slug)?.portal;
  const country = market.country === "United Kingdom" ? "the UK" : market.country;

  return (
    <>
      <section className={s.hero} aria-labelledby="market-heading">
        <div className={s.photo} data-market={slug}>
          <SectorImage src={scenes[slug]} alt="" fill priority sizes="(max-width: 720px) 100vw, 60vw" />
        </div>
        <div className={s.wrap}>
          <div className={s.copy}>
            <nav className={s.crumbs} aria-label="Breadcrumb">
              <Link href="/markets/">Markets</Link>
              <ChevronRight size={15} aria-hidden />
              <span className={home.stripes} data-market={slug} aria-hidden><i /><i /><i /></span>
              <span aria-current="page">{market.country}</span>
            </nav>
            <h1 id="market-heading">Public tenders <span>in {country}</span></h1>
            <p className={s.lead}>{market.description}</p>
            <div className={s.actions}>
              <Link className={s.primary} href={bookingPath}>{walkthroughCta} <ArrowRight size={18} aria-hidden /></Link>
              <Link className={s.link} href="/platform/">See the platform <ArrowRight size={17} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={s.paper} aria-labelledby="country-coverage">
        <div className={s.wrap + " " + s.split}>
          <aside className={s.figure} aria-label="National procurement figures">
            <p className={s.kicker}>{market.country} · {spend.period}</p>
            <strong className={spend.value.length > 8 ? s.longFigure : undefined}>{spend.value}</strong>
            <p className={s.definition}>{spend.label}</p>
            <p className={s.body}>{spend.note}</p>
            <a href={spend.sourceHref} className={s.link} target="_blank" rel="noopener noreferrer">
              {spend.sourceLabel} <ArrowUpRight size={17} aria-hidden />
            </a>
          </aside>
          <div>
            <p className={s.kicker}>Included in every plan</p>
            <h2 id="country-coverage">What Civant tracks</h2>
            <p className={s.body}>{market.summary}</p>
            <ul className={s.signals}>
              {market.signalFocus.map(signal => (
                <li key={signal}><Check size={18} aria-hidden />{signal}</li>
              ))}
            </ul>
            <p className={s.caption}>{portal} · Coverage reviewed {MARKET_COVERAGE_SNAPSHOT.dateLabel}</p>
          </div>
        </div>
      </section>

      <section className={s.tint} aria-labelledby="tender-planning">
        <div className={s.wrap + " " + s.split}>
          <div>
            <p className={s.kicker}>For sales and bid teams</p>
            <h2 id="tender-planning">Plan for your next <span>{market.adjective} tender.</span></h2>
            <Link href="/platform/#buyers" className={s.link}>Explore buyer history <ArrowRight size={17} aria-hidden /></Link>
          </div>
          <ol className={s.steps}>
            {market.useCases.map((useCase, i) => (
              <li key={useCase}><span aria-hidden>0{i+1}</span>{useCase}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.paper} aria-labelledby="country-questions">
        <div className={s.wrap + " " + s.split}>
          <div>
            <h2 id="country-questions">Questions about {market.adjective} tenders</h2>
            <Link className={s.link} href="/markets/">View all markets <ArrowRight size={17} aria-hidden /></Link>
          </div>
          <div className={s.faq}>
            {market.faqs.map(({question, answer}) => (
              <details key={question}>
                <summary>{question}<Plus size={20} aria-hidden /></summary>
                <p>{answer}</p>
              </details>
            ))}
            <details>
              <summary>What goes into a forecast?<Plus size={20} aria-hidden /></summary>
              <p>Start with notices and awards from {market.buyersLabel}. Civant checks past purchases, contract terms and public announcements to estimate timing. AI helps your team read the tender documents separately.</p>
              <div className={s.related}>
                <Link href="/solutions/tender-prediction-software/">How forecasts work</Link>
                <Link href="/solutions/eu-tender-monitoring/">European tenders</Link>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className={s.close} aria-labelledby="market-cta">
        <div className={s.wrap + " " + s.final}>
          <div>
            <h2 id="market-cta">Who buys what you sell <span>in {country}?</span></h2>
            <p className={s.body}>Bring one product or service. We’ll look at past contracts, who won and when similar work may come up again.</p>
          </div>
          <div className={s.actions}>
            <Link className={s.primary} href={bookingPath}>{walkthroughCta} <ArrowRight size={18} aria-hidden /></Link>
            <Link className={s.link} href="/pricing/">View pricing</Link>
          </div>
        </div>
      </section>
      <SchemaScript data={schema} />
    </>
  );
}
