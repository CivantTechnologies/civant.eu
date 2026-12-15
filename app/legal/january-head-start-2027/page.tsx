import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buildPageMetadata } from "../../../lib/seo";
import { PrintButton } from "./PrintButton";
import styles from "./Terms.module.css";

export const metadata = buildPageMetadata({
  title: "January Head Start 2027 promotion terms | Civant",
  description: "Eligibility, dates, founder sessions, billing and cancellation for the January Head Start business offer.",
  path: "/legal/january-head-start-2027",
  index: false,
});

const sections = [
  {
    id: "eligibility",
    title: "Who can take part",
    content: (
      <>
        <p>
          The January Head Start promotion is limited to <strong>15 businesses</strong> starting a new monthly
          Civant Summit subscription. Each organisation may purchase one promotional package.
        </p>
        <p>
          Existing Summit subscriptions and annual plans are excluded. This promotion cannot be combined with any
          other offer.
        </p>
        <p>
          Civant Technologies Limited offers this package for business use only. Your representative must have
          authority to place the order.
        </p>
      </>
    ),
  },
  {
    id: "dates",
    title: "Promotion dates and availability",
    content: (
      <>
        <p>
          The promotion runs from <strong>15 December 2026 until 23:59 Dublin time on 15 January 2027</strong>,
          inclusive, subject to availability.
        </p>
        <p>
          Applications are reviewed in the order received. Once all 15 places have been allocated, interested
          businesses may join a waiting list free of charge.
        </p>
        <p>
          Requesting or attending an introductory call does not reserve a place, create a subscription or
          authorise payment.
        </p>
      </>
    ),
  },
  {
    id: "confirmation",
    title: "Confirming your place",
    content: (
      <>
        <p>
          Request a free 20-minute call during the promotion. On the call we agree the offering, market and
          available dates.
        </p>
        <p>
          If a place is available, Civant will issue a written offer confirming the proposed session dates,
          subscription details and payment arrangements.
        </p>
        <p>
          To secure your place, you must accept the written offer and authorise payment by the deadline stated in
          your offer, no later than <strong>17:00 Dublin time on 22 January 2027</strong>.
        </p>
        <p>
          We hold your dates until that deadline. Payment authorisation includes
          the <a href="#billing">recurring monthly Summit charge</a>. The accepted offer becomes your order.
          We confirm by email and send you a copy of the agreed terms.
        </p>
      </>
    ),
  },
  {
    id: "package",
    title: "What the package includes",
    content: (
      <>
        <p>
          <strong>A full month of Summit</strong> for three named users across Ireland, the UK, Spain, France,
          Italy, Finland, Belgium and Germany. Your plan includes 50 saved alert rules, 25 tracked competitors,
          100 intelligence briefs per day and priority email support. The <Link href="/legal/fair-use">Fair Usage Policy</Link> applies
          subject to <a href="#documents">the terms on your information and final documents</a>.
        </p>
        <p>
          <strong>Three 30-minute online working sessions with Civant’s founder</strong> show your team how to use Summit
          in your existing bidding process. We focus on one offering in one priority market. You’ll use Forecast
          and Finder, explore buyer profiles and competitor activity, and agree how your team will share findings
          and assign next steps.
          All three sessions take place within the package month, which may run into February.
          Provide your business context by the agreed date. If you have no list, we can build it together.
        </p>
        <p>
          <strong>Up to ten potential customers reviewed, three personalised buyer intelligence reports and one
          action plan.</strong> We agree on three buyers with you. Each written report covers purchasing history,
          suppliers, potential opportunities, fit, timing evidence, sources, gaps and a practical next step,
          such as checking a past award in Summit. The action plan sets out how your team will use Summit,
          with an owner and date for each task. We deliver the reports and plan by the end of the package month.
          The three reports are separate from the daily platform allowance.
        </p>
        <p>The review, sessions, reports and plan are included once at no extra charge.</p>
      </>
    ),
  },
  {
    id: "billing",
    title: "When you pay and how to cancel",
    content: (
      <>
        <p>
          <strong>First payment.</strong> We charge €699 excluding VAT and start your full month of Summit on your first
          scheduled session date in January 2027. Your order shows the tax payable, total and first renewal date.
          You can withdraw before the start date at no charge by emailing <a href="mailto:hello@civant.eu">hello@civant.eu</a>.
        </p>
        <p>
          <strong>Automatic renewal.</strong> Summit renews at €699 per month excluding VAT, subject to 30 days’ notice
          of future price changes under clause 6.2 of the <Link href="/legal/terms">Terms of Service</Link>.
          Billing follows the start day each month, or the last day of a shorter month. We confirm the date and time
          before charging.
        </p>
        <p>
          <strong>To stop renewal,</strong> email <a href="mailto:hello@civant.eu">hello@civant.eu</a> from your account
          address before the next charge. We use the time your message arrives and confirm cancellation in writing.
          You keep access and the work due through the paid period. Cancellation alone gives no part-month refund.
          The annual plan guarantee does not apply.
        </p>
        <p className={styles.example}>
          <strong>For example,</strong> if your first session is on 20 January, your month runs through 19 February.
          Your next charge is on 20 February unless you cancel renewal first.
        </p>
      </>
    ),
  },
  {
    id: "sessions",
    title: "Session changes and missed appointments",
    content: (
      <>
        <p>
          You may move one session with at least 24 hours’ notice to an available date in the package month.
          We confirm a new first session date and billing dates together.
        </p>
        <p>
          Once the package starts, a session cancelled with less notice or missed counts as used if we were ready
          to deliver. The agreed billing date then stands. If you miss a session or send inputs late, we use the
          information available, explain gaps and still deliver the written work.
        </p>
      </>
    ),
  },
  {
    id: "delivery",
    title: "If Civant cannot deliver",
    content: (
      <>
        <p>
          If we move the first session, you can choose to move billing and access with it or cancel without charge.
          If we delay later work, we arrange a replacement and extend access as needed at no extra cost,
          postponing any renewal.
        </p>
        <p>
          If we cannot complete a material part within ten working days of the agreed deadline, you may end the
          package for a full refund and stop renewal. This does not limit mandatory rights.
        </p>
      </>
    ),
  },
  {
    id: "documents",
    title: "Your information and final documents",
    content: (
      <>
        <p>
          We both protect non-public material and use it only to deliver or use this service. Share only information
          you may lawfully provide. See our <Link href="/legal/privacy">Privacy Policy</Link> for how we handle personal data.
        </p>
        <p>
          Your organisation may keep and share the three final reports and plan internally after cancellation.
          That permission excludes account access, raw data, resale and external distribution.
          We need your written permission to use your name or logo in publicity.
        </p>
      </>
    ),
  },
  {
    id: "forecasts",
    title: "Platform guidance and bid decisions",
    content: (
      <>
        <p>
          <strong>Your team makes the bid decisions.</strong> We show you how to use Summit and interpret the evidence.
          You decide which buyers to contact and whether and how to bid. We do not advise on bid strategy or
          draft, review or submit bids. We do not arrange introductions or act for a public buyer.
        </p>
        <p>
          We use due skill, care and diligence to review buyer information, explain our sources and identify gaps.
          A report can cover a buyer with no live tender. If evidence is limited, we agree an alternative buyer
          with you or explain the limits in the report.
        </p>
        <p>
          Forecasts estimate timing from available evidence. They cannot confirm a tender, buyer budget,
          publication date, contract award or return. Check official notices and procurement rules before acting.
        </p>
      </>
    ),
  },
  {
    id: "agreement",
    title: "Which terms apply",
    content: (
      <>
        <p>
          The accepted order records the buyer, dates, fees and agreed scope. These promotion terms take precedence
          over inconsistent standard terms for this package, including ordinary cancellation, use of the final documents
          and publicity. Ending renewal does not cancel paid work.
        </p>
        <p>
          The remaining Civant <Link href="/legal/terms">Terms of Service</Link> and <Link href="/legal/fair-use">Fair Usage Policy</Link> apply,
          including the rules on misuse, non-payment, liability and Irish law.
          Nothing here excludes rights that cannot lawfully be limited.
        </p>
      </>
    ),
  },
];

export default function JanuaryHeadStartTerms() {
  const contents = (
    <ol>
      {sections.map(({ id, title }) => (
        <li key={id}><a href={`#${id}`}>{title}</a></li>
      ))}
    </ol>
  );

  return (
    <article className={styles.page}>
      <div className={styles.tools}>
        <Link href="/january-head-start"><ArrowLeft size={17} aria-hidden="true" /> Back to the offer</Link>
        <PrintButton />
      </div>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>January Head Start 2027</p>
        <h1>Promotion terms</h1>
        <p className={styles.version}>
          Version dated <time dateTime="2026-12-15">15 December 2026</time>
        </p>
        <p className={styles.summary}>
          <strong>€699 excluding VAT</strong> covers a month of Summit and three sessions with Civant’s founder.
          Only Summit renews automatically at €699/month excluding VAT. <a href="#billing">How to cancel</a>
        </p>
      </header>
      <div className={styles.columns}>
        <nav className={styles.contents} aria-label="Promotion terms sections">
          <div className={styles.desktopContents}><p>On this page</p>{contents}</div>
          <details className={styles.mobileContents}><summary>Jump to a section</summary>{contents}</details>
        </nav>
        <div className={styles.clauses}>
          {sections.map(({ id, title, content }, index) => (
            <section id={id} key={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
              <h2 id={`${id}-title`}><span>{index + 1}.</span> {title}</h2>
              {content}
            </section>
          ))}
          <div className={styles.back}>
            <Link href="/january-head-start#fit-call">Request a free 20-minute call <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </article>
  );
}
