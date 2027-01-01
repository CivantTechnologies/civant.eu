import Link from "next/link";
import { ResourceArticleTemplate, type ResourceArticle } from "../../../components/site/ResourceArticleTemplate";
import { bidCostGuide } from "../../../lib/bidCostGuide";
import { buildArticleMetadata } from "../../../lib/seo";
import s from "./Evidence.module.css";

export const dynamic = "force-static";

const commission = {
  label: "European Commission, Public Procurement Act impact assessment (2026)",
  href: "https://single-market-economy.ec.europa.eu/document/download/a7bd4700-7601-4c63-b5ab-21f6a532e6b8_en?filename=Impact+assessment+-+Public+Procurement+Act.pdf#page=8",
  note: "SWD(2026) 591 final, pp. 6–7, notes 13, 14, 18 and 19. Supplier time and costs per procedure above EU thresholds across the EU27 (excluding the UK) in 2019–2024.",
};
const study = {
  label: "Ecorys and Capgemini Invent, Cost-benefit analysis of public procurement procedures (2025)",
  href: "https://op.europa.eu/en/publication-detail/-/publication/d8e2e8e0-daf4-11f0-8da2-01aa75ed71a1/language-en",
  note: "Tables 5.9 and 5.10, pp. 59–61, and Table 5.14, p. 63. Cost estimates and allocation of supplier time.",
};
const cso = {
  label: "Central Statistics Office, Earnings and Labour Costs (7 December 2026)",
  href: "https://www.cso.ie/en/releasesandpublications/ep/p-elcq/earningsandlabourcostsq22026finalq32026preliminaryestimates/",
  note: "Table 6c. Average hourly total labour costs in Ireland, preliminary estimates for Q3 2026.",
};
const denmark = {
  label: "Hansen and colleagues, Danish supplier transaction costs (2017)",
  href: "https://itb.dk/wp-content/uploads/2018/12/cops-private-virksomheders-transaktionsomkostninger.pdf#page=41",
  note: "Table 4.1, pp. 40–41. IT sector results from the 2016 survey. Report in Danish.",
};
const journal = {
  label: "Petersen, Hansen and Houlberg, Public Administration (2024)",
  href: "https://onlinelibrary.wiley.com/doi/10.1111/padm.12904",
  note: "Volume 102, pp. 194–195. How the researchers measured the work involved in winning Danish public contracts.",
};

const article: ResourceArticle = {
  path: bidCostGuide.href,
  byline: "Civant",
  cover: {
    src: "/images/resources/bid-cost-plans.jpg", width: 1000, height: 1500,
    alt: "A person using a calculator while reviewing floor plans.",
  },
  title: bidCostGuide.title,
  description: bidCostGuide.summary,
  publishedAt: bidCostGuide.published,
  publishedLabel: "1 January 2027",
  answer: "Five people spend a week on a tender. At 40 hours each and €50 an hour, that’s €10,000 in staff time. How much work had your team already done before anyone opened the response document?",
  intro: (
    <p>
      That’s an example of a complex bid. To <Link href="/pricing/#roi-calculator">price your own bid</Link>,
      start with the people who worked on it. Include the engineer who designed the solution,
      the salesperson who checked the buyer’s requirements and the director who signed off the price.
    </p>
  ),
  takeaways: [
    { label: "Time", text: "Count hours across the whole team. Give each hour a single place in your estimate." },
    { label: "Cost", text: "Use your internal hourly cost and add only expenses you have yet to count." },
    { label: "Decision", text: "Before the next bid, check which requirements could rule you out and what work is still ahead." },
  ],
  sections: [
    {
      id: "eu-figures",
      title: "What does the €11,400 figure cover?",
      content: (
        <>
          <p>
            The <a href={commission.href}>European Commission’s 2026 assessment</a> estimates
            an average administrative cost of <strong>€11,400 per bidder</strong> for procurement
            procedures above EU thresholds across the EU27 (excluding the UK) in 2019–2024. Researchers multiplied the median number of
            person-days by the EU’s average private-sector wage rate for 2022, then added average reported expenses.
          </p>
          <p>
            The median was <strong>11 person-days</strong> per supplier. At eight hours a day,
            that would be 88 hours across the team. Our 200-hour example assumes more work.
            Neither figure sets a minimum for your bid.
          </p>
          <figure className={s.phases}>
            <figcaption>Where suppliers spent their time</figcaption>
            <div className={s.scale} aria-hidden="true"><i /><i /><i /></div>
            <dl>
              <div><dt>Pre-bid work</dt><dd>31%</dd></div>
              <div><dt>Proposal</dt><dd>45%</dd></div>
              <div><dt>Follow-up</dt><dd>24%</dd></div>
            </dl>
            <small>Share of supplier time in above-threshold EU27 procedures, 2019–2024.
              {" "}<a href={study.href}>Ecorys and Capgemini Invent, Table 5.14</a>, p. 63.</small>
          </figure>
          <p>
            The proposal phase, including documentation and negotiations, took less than half the time. The
            {" "}<a href={study.href}>underlying study</a> drew on winning suppliers’ experiences,
            so it may overstate the effort for a bidder eliminated early.
          </p>
          <p>
            You may also see <strong>€43,200</strong> quoted. That estimate covers the entire
            procedure, including the buyer’s €6,000 and the costs of <em>all</em> bidders.
            Use the supplier figure for EU27 context, not as a UK benchmark or a country-specific estimate. Leave both EU estimates out of your own total.
          </p>
        </>
      ),
    },
    {
      id: "worked-example",
      title: "How a €10,000 bid can reach €20,000",
      content: (
        <>
          <p>
            Suppose your sales and technical teams put in another 100 hours <em>between them</em> before
            the bid started. You also paid for travel, a demonstration and specialist legal advice.
            Here’s what the <Link href="/#bid-calculator">bid cost calculator</Link> shows if you enter those costs.
          </p>
          <table className={s.ledger}>
            <caption>Illustrative costs for one complex bid</caption>
            <thead><tr><th scope="col">Work and expenses</th><th scope="col">Cost</th></tr></thead>
            <tbody>
              <tr><th scope="row">Bid preparation<small>5 people × 40 hours × €50</small></th><td>€10,000</td></tr>
              <tr><th scope="row">Earlier commercial work<small>100 team hours × €50</small></th><td>€5,000</td></tr>
              <tr><th scope="row">Direct expenses<small>Travel, demo and legal fees</small></th><td>€5,000</td></tr>
            </tbody>
            <tfoot><tr><th scope="row">Total for this example</th><td>€20,000</td></tr></tfoot>
          </table>
          <p>
            If the team logged those earlier hours within the original 200, leave pre-bid hours at zero.
            If the legal review came from a colleague whose time you counted, leave it out of expenses.
          </p>
          <p>
            We chose <strong>€50</strong> as an illustrative blended rate. In Ireland,
            {" "}<a href={cso.href}>preliminary CSO figures for Q3 2026</a> put average hourly
            labour costs at €37.08 across all sectors and €60.69 in information and communication.
            These include employer costs. Your finance team can give you a rate that also reflects
            your overheads. Count those costs once.
          </p>
        </>
      ),
    },
    {
      id: "contract-value",
      title: "Can you estimate the cost from the contract value?",
      content: (
        <>
          <p>
            A <a href={denmark.href}>2017 Danish study</a> found that bid costs averaged
            5.48% of the supplier’s own share of the contract value in 29 IT responses.
            For a supplier share of €400,000, that calculation gives €21,920.
            It’s a small sample from 2016, specific to one country and sector.
            The calculator never applies that percentage to your bid.
          </p>
          <p>
            A <a href={journal.href}>separate study of 491 winning businesses in Denmark</a> counted
            work from finding and understanding an opportunity through to signing the contract.
            That includes tasks an unsuccessful bidder may never reach.
          </p>
        </>
      ),
    },
    {
      id: "decision",
      title: "What could you decide earlier?",
      content: (
        <>
          <p>
            Take the last tender you declined after work had started. What changed your mind?
            Perhaps the buyer required three comparable installations and you had evidence for two.
            When could someone have spotted that gap?
          </p>
          <p>
            For the next opportunity, use Civant to review the buyer’s past awards, suppliers and
            contract values. Check the current tender documents for mandatory requirements before
            you commit engineering time. If you have already spent 20 hours on research,
            decide whether the work still ahead is worth doing.
          </p>
        </>
      ),
    },
  ],
  action: {
    eyebrow: "Bid cost calculator",
    title: "What did your last bid cost?",
    body: "Bring your team’s hours, hourly cost and direct expenses.",
    primaryHref: "/pricing/#roi-calculator",
    primaryLabel: "Calculate your bid cost",
    secondaryHref: "/resources/the-economics-of-bid-no-bid-decisions",
    secondaryLabel: "How to decide whether to bid",
  },
  faqs: [
    { question: "What if different people cost different amounts?",
      answer: "Multiply each person’s hours by their hourly cost. Add the results and divide by total hours to get a weighted hourly cost. Enter that rate and the average hours per person." },
    { question: "Would passing on the bid save the entire amount?",
      answer: "No. Some work may already be complete, and salaried staff may move to another opportunity. The calculator compares costs. It cannot predict how much time or money Civant will save you." },
  ],
  sources: [commission, study, cso, denmark, journal],
};

export const metadata = {
  authors: [{ name: "Civant" }],
  ...buildArticleMetadata({
    title: article.title,
    description: article.description,
    path: article.path,
    datePublished: article.publishedAt,
  }),
};

export default function BidCostArticle() {
  return <ResourceArticleTemplate article={article} />;
}
