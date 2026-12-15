import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Compass, FileText, ListChecks } from "lucide-react";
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
  description: "Win before the tender in 2027. Get a full month of Summit and three working sessions with Civant’s founder for €699 excluding VAT. Limited to 15 businesses from 15 December 2026 to 15 January 2027. Renews monthly unless cancelled.",
  path: "/january-head-start",
});

const packageSummary = [
  "Full platform access for three users across eight European markets",
  "Three dedicated 30-minute online working sessions",
  "Up to ten potential customers reviewed",
  "Three personalised buyer intelligence reports",
  "A practical action plan for your team",
];

const outcomes = [
  {
    number: "10", prefix: "Up to", label: "Potential customers reviewed", icon: Compass,
    body: "Explore organisations that purchase what you sell and understand their buying patterns.",
  },
  {
    number: "3", label: "Personalised buyer reports", icon: FileText,
    body: "Receive written reports on three agreed buyers, covering purchasing history, suppliers, potential opportunities and supporting evidence.",
  },
  {
    number: "1", label: "Team action plan", icon: ListChecks,
    body: "Establish how your team will use Civant, share intelligence and follow up on opportunities.",
  },
];

const summitBenefits = [
  "Three user licences",
  "Access to all eight markets",
  "Public buyer profiles and purchasing history",
  "Contract award history",
  "Tender forecasting",
  "Competitor intelligence",
  "50 saved alert rules",
  "25 monitored competitors",
  "100 intelligence briefs per day",
  "Priority email support",
];

const faqs = [
  {
    question: "Who can take advantage of this offer?",
    answer: "Businesses starting a new monthly Civant Summit subscription. The promotion is limited to 15 businesses, with one package per organisation.",
  },
  {
    question: "What do I need to prepare?",
    answer: "Tell us what you sell and which market you’d like to focus on. If you already have potential customers in mind, bring your list. Otherwise, we’ll build one together.",
  },
  {
    question: "When does my month start?",
    answer: "Your subscription and billing begin on the date of your first scheduled session in January 2027. We’ll agree the dates together, subject to availability. Your full month may extend into February.",
  },
  {
    question: "What happens after the first month?",
    answer: "Summit continues at €699 per month excluding VAT unless cancelled. The three working sessions, personalised reports and action plan are included in your first month only.",
  },
  {
    question: "Are forecasted tenders guaranteed?",
    answer: "No. Civant uses historical procurement data and supporting evidence to estimate when opportunities may arise. Forecasts cannot guarantee publication dates or contract awards.",
  },
  {
    question: "How do I secure my place?",
    answer: "Request your free call by 15 January 2027. If a place is available, we’ll send you a written offer with your agreed dates and instructions to confirm your subscription.",
  },
];

export default function JanuaryHeadStartPage() {
  return (
    <div className={styles.page}>
      <OfferWindow>
        <section className={styles.hero} aria-labelledby="january-title">
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.audience}>For ProAV and IT companies selling to the public sector</p>
              <h1 id="january-title">Win before the tender <em>in 2027.</em></h1>
              <div className={styles.lead}>
                <p>How much time and money did your team spend last year responding to tenders they had little chance of winning?</p>
                <p>Civant gives you the business intelligence to understand what public buyers purchase, who they buy from and when they’re likely to go back to market.</p>
                <p>Use that knowledge to build your sales pipeline and prepare for opportunities months before the tender is published.</p>
              </div>
              <div className={styles.heroOffer}>
                <div className={styles.offerHeader}>
                  <p className={styles.offerLabel}>JANUARY HEAD START</p>
                  <strong>Strictly limited to 15 businesses.</strong>
                </div>
                <div className={styles.priceRow}>
                  <p className={styles.heroPrice}><strong>€699</strong><span>Excluding VAT</span></p>
                  <p className={styles.priceValue}>
                    Get a full month of Civant Summit at its standard monthly price, including{" "}
                    <strong>three personalised working sessions with Civant’s founder at no additional cost.</strong>
                  </p>
                </div>
                <ul className={styles.packageSummary}>
                  {packageSummary.map(item => (
                    <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
                <div className={styles.offerWindow}>
                  <p>Available from <time dateTime="2026-12-15">15 December 2026</time> to <time dateTime="2027-01-15">15 January 2027</time>.</p>
                </div>
              </div>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#fit-call">Request a free 20-minute call <ArrowRight size={19} aria-hidden="true" /></a>
                <a className={styles.textLink} href="#what-you-get">See everything included <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
              <p className={styles.heroTerms}>
                Available to businesses starting a new monthly Summit subscription.{" "}
                <strong>Summit renews automatically at €699 per month excluding VAT unless cancelled.</strong>{" "}
                <Link href="/legal/january-head-start-2027">Promotion terms</Link>
              </p>
            </div>
            <aside className={`${styles.formCard} ${styles.heroForm}`} id="fit-call" aria-labelledby="booking-title">
              <div className={styles.callHeading}>
                <Image src={founder.image} width={60} height={60} sizes="60px" alt="Civant’s founder" className={styles.founderPortrait} />
                <h2 id="booking-title">Could Civant help your business?</h2>
              </div>
              <p className={styles.formLead}>Tell us a little about your company. During a free 20-minute call, we’ll explore how Civant could support your public-sector sales strategy and discuss availability for January.</p>
              <FitCallForm />
            </aside>
          </div>
        </section>

        <section className={styles.bidCost} aria-labelledby="bid-cost-title">
          <div className={`${styles.container} ${styles.bidCostGrid}`}>
            <div className={styles.costIntro}>
              <h2 id="bid-cost-title">What does it cost to pursue the wrong tender?</h2>
              <p>Every bid requires an investment. Your sales team, presales engineers, management and operations staff all contribute before you know whether you’ve won.</p>
            </div>
            <div className={styles.costFigure}>
              <p>200 hours of work at an average internal cost of €100 per hour represents a{" "}
                <strong>€20,000</strong> investment in a single bid.<sup>*</sup>
              </p>
              <small>*Illustrative example. Actual bid preparation costs vary according to the organisation and complexity of the tender.</small>
            </div>
            <div className={styles.costDetail}>
              <p>Understanding the buyer, the competition and the history behind a contract can help you make better-informed decisions about where to invest those resources.</p>
              <p><strong>How much could better business intelligence be worth to your business?</strong></p>
              <Link href="/pricing#roi-calculator" className={styles.valueLink}>Explore our ROI calculator <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className={styles.outcomesSection} id="what-you-get" aria-labelledby="outcomes-title">
          <div className={styles.container}>
            <h2 id="outcomes-title">Everything you need to get started with Civant.</h2>
            <div className={styles.packageShowcase}>
              <div className={styles.licenseCopy}>
                <h3>One full month of Civant Summit</h3>
                <p>Give your team access to procurement intelligence across eight European markets. Explore previous contracts, identify potential customers, monitor competitors and anticipate upcoming opportunities.</p>
                <details className={styles.benefitDetails}>
                  <summary>Your Summit subscription includes <span aria-hidden="true">+</span></summary>
                  <ul>{summitBenefits.map(benefit => <li key={benefit}><Check size={15} aria-hidden="true" />{benefit}</li>)}</ul>
                  <p className={styles.markets}>Ireland, United Kingdom, Spain, France, Italy, Finland, Belgium and Germany.</p>
                </details>
                <Link href="/pricing#plans" className={styles.valueLink}>View standard Summit pricing and benefits <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
              <ProductShots />
            </div>
            <h3 className={styles.extrasTitle}>Plus, exclusively with January Head Start</h3>
            <div className={styles.outcomes}>
              {outcomes.map(({ number, prefix, label, icon: Icon, body }) => (
                <article key={number} className={styles.outcome}>
                  <div className={styles.outcomeTop}><span>{prefix && <small>{prefix}</small>}{number}</span><Icon size={28} strokeWidth={1.25} aria-hidden="true" /></div>
                  <h3>{label}</h3><p>{body}</p>
                </article>
              ))}
            </div>
            <p className={styles.reportNote}>
              The three personalised reports are additional to your regular platform allowance.{" "}
              <strong>Yours to keep, together with your action plan.</strong>
            </p>
          </div>
        </section>

        <ReportPreview />

        <section id="your-working-partner" className={styles.founder} aria-labelledby="founder-name">
          <div className={styles.founderPhoto}>
            <Image src={founder.image} alt="" fill sizes="(max-width: 760px) 96px, 220px" />
          </div>
          <div className={styles.founderIntro}>
            <p>Who you’ll be working with</p>
            <h2 id="founder-name">{founder.name}</h2>
            <span>{founder.role}</span>
          </div>
          <div className={styles.founderSummary}>
            <p>David brings commercial, partnerships and business development experience across SaaS, education technology and European public-sector markets.</p>
            <p>He’ll work with you to understand your existing bidding process and help your team get the most out of Civant from the outset.</p>
          </div>
          <Link className={styles.founderLink} href={founder.profilePath}>Meet David <ArrowRight size={16} aria-hidden="true" /></Link>
        </section>

        <CustomerProof />

        <div className={`${styles.container} ${styles.credibility}`} aria-label="Recognition and media coverage">
          <p className={styles.credibilityLabel}>READ ABOUT US</p>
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
            <h2 id="faq-title">Frequently asked questions</h2>
            <div className={styles.faqs}>
              {faqs.map(faq => (
                <details key={faq.question}>
                  <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
            <p className={styles.termsLink}>
              <Link href="/legal/january-head-start-2027">January Head Start terms and conditions</Link>
              <Link href="/methodology">How our forecasts work</Link>
            </p>
          </div>
        </section>

        <section className={`${styles.container} ${styles.closingCta}`} aria-labelledby="closing-title">
          <div>
            <h2 id="closing-title">How much better prepared could your team be in 2027?</h2>
            <p>Start the year with a clearer understanding of your market, your potential customers and your competition.</p>
          </div>
          <div className={styles.closingOffer}>
            <p><strong>€699</strong> excluding VAT</p>
            <p>One full month of Civant Summit, three personalised working sessions, three buyer intelligence reports and your team’s action plan.</p>
            <p><strong>15 businesses only. Offer ends <time dateTime="2027-01-15">15 January 2027</time>.</strong></p>
            <a className={styles.primaryButton} href="#fit-call">Request your free 20-minute call <ArrowRight size={19} aria-hidden="true" /></a>
            <small>Summit renews at €699 per month excluding VAT unless cancelled.</small>
          </div>
        </section>
      </OfferWindow>
    </div>
  );
}
