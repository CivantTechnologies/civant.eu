import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, FileText, ListChecks } from "lucide-react";
import { founder } from "../../lib/company";
import { buildPageMetadata } from "../../lib/seo";
import { OfferWindow } from "./OfferWindow";
import { FitCallForm } from "./FitCallForm";
import { ReportPreview } from "./ReportPreview";
import { ProductShots } from "./ProductShots";
import { CustomerProof } from "./CustomerProof";
import styles from "./JanuaryHeadStart.module.css";

export const metadata = buildPageMetadata({
  title: "January Head Start | Civant",
  description: "January Head Start: a full Summit month plus three working sessions with Civant’s founder at the usual €699 Summit price, excluding VAT. Continues at €699/month unless cancelled. Offer valid 13 December 2026 to 15 January 2027. Limited slots available.",
  path: "/january-head-start",
});

const outcomes = [
  { number: "10", prefix: "UP TO", label: "TARGET ACCOUNTS REVIEWED", icon: Compass, body: "Reviewed for fit, timing and next steps." },
  { number: "3", label: "SOURCED BRIEFS", icon: FileText, body: "Buyer history, fit, timing evidence and gaps." },
  { number: "1", label: "ACTION PLAN", icon: ListChecks, body: "Clear next steps for your team, each with an owner and a date." },
];

const summitBenefits = [
  "3 seats included",
  "50 saved alert rules",
  "25 competitors tracked",
  "100 intelligence briefs per day",
  "Buyer and award history",
  "Renewal forecasting",
  "Competitor intelligence",
  "Priority email support",
];

const faqs = [
  { question: "When does my month start?", answer: "Access and billing start on your first scheduled session date in January 2027. We agree dates after the call, subject to availability. Your full month can run into February." },
  { question: "What happens after month one?", answer: "Only Summit renews, at €699/month excluding VAT. Email hello@civant.eu before your next charge to cancel renewal. You keep the sessions and work due in your paid month." },
  { question: "Do I need a target-account list?", answer: "No. We can build a starting list together. The guided work focuses on one offering and one priority market." },
  { question: "Are forecasts confirmed tender dates?", answer: "No. They estimate likely timing from procurement evidence. They are not confirmed notices or a guarantee of winning." },
];

export default function JanuaryHeadStartPage() {
  return (
    <div className={styles.page}>
      <OfferWindow>
      <section className={styles.hero} aria-labelledby="january-title">
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.audience}>For ProAV and IT suppliers selling to the public sector</p>
            <h1 id="january-title">Win before the tender <em>in 2027.</em></h1>
            <p className={styles.lead}>Get ahead of the tender rush. See what public buyers have bought, who supplied it and when contracts may renew.</p>
            <div className={styles.heroOffer}>
              <p className={styles.offerLabel}>JANUARY HEAD START</p>
              <div className={styles.priceRow}>
                <p className={styles.heroPrice}><strong>€699</strong><span>for the package month · excluding VAT</span></p>
                <p className={styles.priceValue}>The usual Summit price.<strong>Three sessions. No extra fee.</strong></p>
              </div>
              <div className={styles.offerWindow}>
                <strong>Limited January places.</strong>
                <p>Request a call <time dateTime="2026-12-13">13 Dec 2026</time> to <time dateTime="2027-01-15">15 Jan 2027</time>.</p>
                <p>Accept by the deadline in your offer, no later than <time dateTime="2027-01-22">22 Jan 2027</time>.</p>
              </div>
              <ul className={styles.packageSummary}>
                <li><Check size={18} aria-hidden="true" /><span>A full month of Civant Summit, with all its benefits.</span></li>
                <li><Check size={18} aria-hidden="true" /><span><strong>3 × 30-minute working sessions</strong> with Civant’s founder.</span></li>
              </ul>
              <p className={styles.packageOutputs}>Up to <strong>10 accounts reviewed.</strong> <strong>3 sourced briefs.</strong> <strong>1 action plan.</strong></p>
              <p className={styles.heroTerms}>
                <strong>Summit renews automatically at €699/month excluding VAT unless cancelled.</strong>
                New monthly Summit subscriptions only. One per business.{" "}
                <Link href="/legal/january-head-start-2027">Promotion terms</Link>
              </p>
            </div>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#fit-call">Request a 20-minute call <ArrowUpRight size={20} aria-hidden="true" /></a>
              <a className={styles.textLink} href="#what-you-get">See the package <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <aside className={`${styles.formCard} ${styles.heroForm}`} id="fit-call" aria-labelledby="booking-title">
            <div className={styles.callHeading}>
              <Image src={founder.image} width={60} height={60} sizes="60px" alt="Civant’s founder" className={styles.founderPortrait} />
              <h2 id="booking-title">Build your 2027 plan.</h2>
            </div>
            <p className={styles.formLead}>Check fit, agree your focus and discuss January availability in a 20-minute call. We’ll reply with times.</p>
            <FitCallForm />
          </aside>
        </div>
      </section>

      <section className={styles.outcomesSection} id="what-you-get" aria-labelledby="outcomes-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><h2 id="outcomes-title">A clearer pipeline.<br />A plan to act on.</h2><p>Included in this package: a full Summit licence and guided work on <strong>one offering in one priority market.</strong></p></div>
          <div className={styles.packageShowcase}>
            <div className={styles.licenseCopy}>
              <h3>See who to target. Know why.</h3>
              <p>Explore buyer history, renewal forecasts and competitor activity. Your Summit month includes <strong>three seats and all eight markets.</strong></p>
              <details className={styles.benefitDetails}>
                <summary>See all Summit benefits <span aria-hidden="true">+</span></summary>
                <ul>{summitBenefits.map(benefit => <li key={benefit}><Check size={15} aria-hidden="true" />{benefit}</li>)}</ul>
                <p className={styles.markets}>Ireland, UK, Spain, France, Italy, Finland, Belgium and Germany.</p>
              </details>
            </div>
            <ProductShots />
          </div>
          <div className={styles.outcomes}>
            {outcomes.map(({ number, prefix, label, icon: Icon, body }) => (
              <article key={number} className={styles.outcome}>
                <div className={styles.outcomeTop}><span>{prefix && <small>{prefix}</small>}{number}</span><Icon size={28} strokeWidth={1.25} aria-hidden="true" /></div>
                <h3>{label}</h3><p>{body}</p>
              </article>
            ))}
          </div>
          <p className={styles.youBring}><strong>You bring your business context and 90 minutes across three sessions.</strong> We build the starting account list together if needed.</p>
          <div className={styles.valueLinks}>
            <Link href="/pricing#plans">See standard Summit benefits <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link href="/pricing#roi-calculator">Explore the ROI calculator <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <ReportPreview />

      <section id="your-working-partner" className={styles.founder} aria-labelledby="founder-name">
        <div className={styles.founderPhoto}>
          <Image src={founder.image} alt="" fill sizes="(max-width: 760px) 96px, 220px" />
        </div>
        <div className={styles.founderIntro}>
          <p>Your working partner</p>
          <h2 id="founder-name">{founder.name}</h2>
          <span>{founder.role}</span>
        </div>
        <p className={styles.founderSummary}>
          David will help you review your bidding process and make Civant part of your team’s weekly routine.
          In your first session, you’ll use Forecast and Finder to spot likely renewals in your market and check the evidence behind them.
        </p>
        <Link className={styles.founderLink} href={founder.profilePath}>Meet David <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>

      <CustomerProof />

      <div className={`${styles.container} ${styles.credibility}`} aria-label="Recognition and media coverage">
        <p className={styles.credibilityLabel}>READ ABOUT US:</p>
        <div className={styles.credibilityLogos}>
          <a href="https://intertradeireland.com/funding/seedcorn/regional-finals" target="_blank" rel="noopener noreferrer">
            <Image src="/images/press/seedcorn-regional-finalist-2026-stamp.png" width={720} height={720} sizes="112px" alt="InterTradeIreland Seedcorn Regional Finalist 2026" className={styles.seedcornBadge} />
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
          <a href="https://www.avinteractive.com/territories-news/uki/public-sector-contract-research-firm-is-funding-award-finalist-15-10-2026/" target="_blank" rel="noopener noreferrer">
            <Image src="/logos/av-magazine.png" width={1017} height={712} sizes="128px" alt="AV Magazine" className={styles.avLogo} />
            <span className={styles.srOnly}>: read about Civant (opens in a new tab)</span>
          </a>
          <a href="https://pitreu.com/civant-named-seedcorn-regional-finalist-for-european-procurement-intelligence-platform/" target="_blank" rel="noopener noreferrer" className={styles.pitreuLink}>
            <Image src="/logos/pan-european-it-reseller.png" width={1426} height={190} sizes="(max-width: 600px) 260px, 300px" alt="Pan-European IT Reseller" className={styles.pitreuLogo} />
            <span className={styles.srOnly}>: read about Civant (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <section className={styles.faqSection} aria-labelledby="faq-title">
        <div className={styles.container}>
          <h2 id="faq-title">Good to know.</h2>
          <div className={styles.faqs}>{faqs.map(faq => <article key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></article>)}</div>
          <p className={styles.termsLink}><Link href="/legal/january-head-start-2027">January Head Start terms</Link><Link href="/methodology">How our forecasts work</Link></p>
        </div>
      </section>
      <div className={`${styles.container} ${styles.closingCta}`}>
        <div><p>Your 2027 plan starts here.</p><span>€699 excluding VAT. Limited January session slots.</span></div>
        <a className={styles.primaryButton} href="#fit-call">Request a 20-minute call <ArrowUpRight size={20} aria-hidden="true" /></a>
      </div>
      </OfferWindow>
    </div>
  );
}
