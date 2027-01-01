import { Recognition } from "../../components/site/Recognition";
import { JanuaryFrame } from "../../components/site/SiteFrame";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Compass, FileText, ListChecks } from "lucide-react";
import { founder } from "../../lib/company";
import { buildPageMetadata } from "../../lib/seo";
import { JanuaryActionText } from "./JanuaryActionText";
import { FitCallEmail, OfferWindow } from "./OfferWindow";
import { ReportPreview } from "./ReportPreview";
import { ProductShots } from "./ProductShots";
import styles from "./JanuaryHeadStart.module.css";
import { januaryStatus } from "../../lib/campaign";

// Static export fixes the campaign window at build time. The browser may
// close the request path sooner, never reopen a closed export.
const status = januaryStatus();

export function generateMetadata() {
  if (status === "closed") return buildPageMetadata({
    title: "January Head Start requests have closed",
    description: "See the promotion terms or ask about an existing offer.",
    path: "/january-head-start", index: false,
  });
  return buildPageMetadata({
    title: "January Head Start | Civant",
    description: "Win before the tender in 2027. Get a full month of Summit and three working sessions with Civant’s founder for €699 excluding VAT. Limited to 15 businesses from 15 December 2026 to 15 January 2027. Renews monthly unless cancelled.",
    path: "/january-head-start",
    index: status === "open",
  });
}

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
    question: "Does a forecast guarantee a tender?",
    answer: "No. Civant uses historical procurement data and supporting evidence to estimate when opportunities may arise. Forecasts cannot guarantee publication dates or contract awards.",
  },
  {
    question: "How do I secure my place?",
    answer: "Email us to request a free call by 15 January 2027. If all places are allocated, you can join the free waiting list. After your call, accept the written offer and authorise payment by the deadline in your offer, no later than 17:00 Dublin time on 22 January 2027.",
  },
];

export default function JanuaryHeadStartPage() {
  return (
    <JanuaryFrame openAtRender={status === "open"} buildYear={new Date().getUTCFullYear()}>
      <div className={styles.page}>
        <OfferWindow serverStatus={status}>
          {status === "open" ? <OfferContent /> : null}
        </OfferWindow>
      </div>
    </JanuaryFrame>
  );
}

function OfferContent() {
  return (
    <>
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
                <a className={`${styles.primaryButton} ${styles.earlyCall}`} href="#fit-call">
                  <JanuaryActionText /> <ArrowRight size={19} aria-hidden="true" />
                </a>
                <ul className={styles.packageSummary}>
                  {packageSummary.map(item => (
                    <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>
                  ))}
                </ul>
                <div className={styles.offerWindow}>
                  <p>Applications run from <time dateTime="2026-12-15">15 December 2026</time> to <time dateTime="2027-01-15">15 January 2027</time>.</p>
                </div>
              </div>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#fit-call"><JanuaryActionText /> <ArrowRight size={19} aria-hidden="true" /></a>
                <a className={styles.textLink} href="#what-you-get">See everything included <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
              <p className={styles.heroTerms}>
                Available to businesses starting a new monthly Summit subscription.{" "}
                <strong>Summit renews automatically at €699 per month excluding VAT unless cancelled.</strong>{" "}
                <Link href="/legal/january-head-start-2027">Promotion terms</Link>
              </p>
            </div>
            <aside className={`${styles.formCard} ${styles.heroForm}`} id="fit-call" tabIndex={-1} aria-labelledby="booking-title">
              <div className={styles.callHeading}>
                <h2 id="booking-title">Could Civant help your business?</h2>
              </div>
              <p className={styles.formLead}>Request a free 20-minute call by email. Tell us your company name, what you sell and which market you’d like to explore.</p>
              <FitCallEmail />
              <div className={styles.requestDetails}>
                <p>We’ll agree a time by email. Requesting a call doesn’t reserve a place, start a subscription or authorise payment.</p>
                <p>We review requests in the order received. If all 15 places are taken, you can join the free waiting list.</p>
              </div>
              <nav className={styles.requestLinks} aria-label="About your request">
                <Link href="/legal/privacy">Privacy policy</Link>
                <Link href="/legal/january-head-start-2027">Promotion terms</Link>
              </nav>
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
              <p>A bid that takes 200 hours at an average internal rate of €100 per hour costs{" "}
                <strong>€20,000</strong> in staff time.<sup>*</sup>
              </p>
              <small>* Illustrative example. Actual bid preparation costs vary according to the organisation and complexity of the tender.</small>
            </div>
            <div className={styles.costDetail}>
              <p>Understanding the buyer, the competition and the history behind a contract can help you make better-informed decisions about where to invest those resources.</p>
              <p><strong>How much could better business intelligence be worth to your business?</strong></p>
              <Link href="/pricing#roi-calculator" className={styles.valueLink}>Calculate your bid costs <ArrowRight size={16} aria-hidden="true" /></Link>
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
                  <p className={styles.markets}>Ireland, the United Kingdom, Spain, France, Italy, Finland, Belgium and Germany.</p>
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
              The three personalised reports are in addition to your regular platform allowance.{" "}
              <strong>You can keep the reports and your action plan.</strong>
            </p>
          </div>
        </section>

        <ReportPreview />

        <section id="your-working-partner" className={styles.founder} aria-labelledby="founder-name">
          <div className={styles.founderIntro}>
            <p>Who you’ll be working with</p>
            <h2 id="founder-name">{founder.name}</h2>
            <span>{founder.role}</span>
          </div>
          <div className={styles.founderSummary}>
            <p>David has worked in sales, partnerships and business development across SaaS, education technology and European public-sector markets.</p>
            <p>He’ll work with you to understand your existing bidding process and help your team get the most out of Civant from the outset.</p>
          </div>
          <Link className={styles.founderLink} href={founder.profilePath}>Meet David <ArrowRight size={16} aria-hidden="true" /></Link>
        </section>


        <div className={`${styles.container} ${styles.credibility}`}>
          <Recognition campaign />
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
            <a className={styles.primaryButton} href="#fit-call"><JanuaryActionText /> <ArrowRight size={19} aria-hidden="true" /></a>
            <small>Summit renews at €699 per month excluding VAT unless cancelled.</small>
          </div>
        </section>
    </>
  );
}
