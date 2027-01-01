import { EnterpriseFigure } from "../../../components/site/EditorialFigure";
import Link from "next/link";
import {
  ResourceArticleTemplate,
  type ResourceArticle,
} from "../../../components/site/ResourceArticleTemplate";
import { getArticleSources } from "../../../lib/articleSources";
import { buildArticleMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

const article: ResourceArticle = {
  path: "/resources/ireland-sme-public-procurement-gap",
  eyebrow: "Market Intelligence",
  title: "Ireland’s SME Public Procurement Gap: Why Capable Suppliers Arrive Too Late",
  description:
    "See what Ireland’s enterprise figures tell us about SMEs, where bid preparation can stall and how to research a buyer before a tender opens.",
  publishedAt: "2026-05-20T00:00:00+00:00",
  publishedLabel: "May 2026",
  modifiedAt: "2026-12-31T00:00:00+00:00",
  modifiedLabel: "December 2026",
  answer:
    "A small firm may have the skills to deliver a contract but too little time to prepare a bid. Past awards can help it identify buyers to watch. Ireland’s business figures describe the size of the SME population. They do not measure how many firms bid or win.",
  intro: (
    <>
      <p className="article-body-text">
        Imagine a maintenance firm spotting a school facilities tender on
        eTenders. The team has relevant experience, but it still needs references,
        insurance documents and a partner for specialist work.
      </p>
      <p className="article-body-text">
        Which of those tasks could the firm have started before publication?
      </p>
    </>
  ),
  editorialFigure: <EnterpriseFigure />,
  takeaways: [
    {
      label: "Scale",
      text: "The CSO reported 401,359 active enterprises in Ireland in 2023, while InterTradeIreland put the all-island market at €21 billion (£18 billion) in July 2025.",
    },
    {
      label: "Barriers",
      text: "A short deadline can leave little time to gather references, check terms or find a delivery partner.",
    },
    {
      label: "Access",
      text: "Review past awards and contract dates to decide which buyers to follow.",
    },
  ],
  civantView: {
    title: "Start with a buyer you could serve.",
    content: (
      <p>
        Find the last award for your service. Check the term, extension options
        and lot requirements. Which documents could you prepare now, and which
        details depend on the next notice?
      </p>
    ),
  },
  sections: [
    {
      id: "scale-of-the-opportunity",
      title: "The Scale of the Opportunity",
      content: (
        <>
          <p className="article-body-text">
            In July 2025, InterTradeIreland estimated the procurement market across
            the island of Ireland at €21 billion (£18 billion). That includes goods, services, and works purchased
            by government departments, local authorities, schools, universities,
            health bodies, utilities, and other public-sector organisations.
          </p>
          <p className="article-body-text">
            Ireland’s enterprise base is overwhelmingly SME-led. The Central
            Statistics Office reported 401,359 active enterprises in Ireland in
            2023. SMEs accounted for 99.8% of the enterprise population, and
            micro enterprises with fewer than 10 people employed accounted for
            92.6%.
          </p>
          <p className="article-body-text">
            The CSO figures cover active enterprises in the Republic of Ireland.
            The procurement estimate covers the island of Ireland. Neither tells
            us how many eligible SMEs submitted bids or received awards.
          </p>
        </>
      ),
    },
    {
      id: "why-many-companies-never-tender",
      title: "Where an SME Bid Can Stall",
      content: (
        <>
          <p className="article-body-text">
            Public procurement documentation is built for compliance,
            auditability, and fairness. That is necessary, but it also creates
            friction. Tender documents can run to dozens or hundreds of pages
            across specifications, evaluation criteria, pricing schedules,
            declarations, insurance requirements, and contract terms.
          </p>
          <p className="article-body-text">
            If a firm first sees an opportunity on eTenders or TED when the
            competition opens, it has to qualify the work and prepare its response
            within the published timetable.
          </p>
          <p className="article-body-text">
            An existing supplier may know the delivery conditions from experience.
            A new entrant can look for the last specification, check any changes
            and list questions for the formal clarification process.
          </p>
        </>
      ),
    },
    {
      id: "go-2-tender-programme",
      title: "The Go-2-Tender Programme",
      content: (
        <>
          <p className="article-body-text">
            The Irish and Northern Irish governments, through
            InterTradeIreland, have recognised the participation gap.
            Go-2-Tender provides workshops, masterclasses, and one-to-one
            mentoring to help SMEs understand procurement and compete for public
            contracts.
          </p>
          <p className="article-body-text">
            The programme is valuable. InterTradeIreland reported that
            Go-2-Tender assisted more than 1,100 businesses between 2021 and
            2024. It addresses a real capability need: many SMEs benefit from
            guidance on bid structure, qualification, compliance, and how to
            make tendering a repeatable business process.
          </p>
          <p className="article-body-text">
            Bid training can help a team prepare its response. Researching past
            purchases addresses a different question. Which buyers are worth
            following?
          </p>
        </>
      ),
    },
    {
      id: "what-procurement-intelligence-changes",
      title: "What Procurement Intelligence Changes",
      content: (
        <>
          <p className="article-body-text">
            Start with published notices and awards on TED, eTenders or the
            buyer’s own portal. Check the dates and scope of each record.
          </p>
          <p className="article-body-text">
            A useful buyer history links earlier contracts to the service you
            sell. If the record omits the start date or extension terms, note what
            you need to verify.
          </p>
          <p className="article-body-text">
            For example, a maintenance contract awarded four years ago may still
            be running. Before assigning a bid writer, check whether the buyer
            took up an extension or changed the scope.
          </p>
          <p className="article-body-text">
            To see how this works inside the Civant product, review the{" "}
            <Link href="/platform" className="text-link">
              Platform page
            </Link>{" "}
            and the{" "}
            <Link href="/methodology" className="text-link">
              Methodology page
            </Link>
            .
          </p>
        </>
      ),
    },
    {
      id: "why-this-matters-for-competition",
      title: "Why This Matters for Competition",
      content: (
        <>
          <p className="article-body-text">
            A buyer may have more options if additional qualified suppliers bid.
            To measure that change, compare the number of bids received for
            similar competitions and check the lot structure.
          </p>
          <p className="article-body-text">
            This is the direction of travel in European procurement policy. The
            Open Data Directive supports the reuse of public-sector information.
            The eForms standard makes procurement notice data more consistent
            across the EU. The OECD has also highlighted the importance of a
            clearer digital procurement strategy for Ireland.
          </p>
          <p className="article-body-text">
            A practical first step for a small team is to give each priority buyer
            an owner and a date for the next check.
          </p>
        </>
      ),
    },
  ],
  action: {
    eyebrow: "Next step",
    title: "See what a buyer bought last time.",
    body: "Explore the buyer’s award history and use contract dates to plan your next check.",
    primaryHref: "/platform",
    primaryLabel: "Explore the platform",
    secondaryHref: "/pricing",
    secondaryLabel: "View plans",
  },
  faqs: [
    {
      question: "How big is Ireland’s public procurement opportunity?",
      answer:
        "In July 2025, InterTradeIreland put the all-island procurement market at €21 billion (£18 billion). In the Republic of Ireland, the CSO reported 401,359 active enterprises in 2023, with SMEs making up 99.8% of the enterprise population.",
    },
    {
      question: "What can prevent a small firm from bidding?",
      answer:
        "A tender may require references, insurance or specialist capacity that a small team cannot secure before the deadline.",
    },
    {
      question: "Is the problem tender-writing skill or market visibility?",
      answer:
        "It depends on the firm. A team may need writing support, more time to gather evidence or a clearer view of future purchases.",
    },
    {
      question: "What is procurement intelligence?",
      answer:
        "Procurement intelligence is the process of turning public procurement data into actionable signals. It analyses contract lifecycles, award histories, buyer behaviour, market concentration, early notices, and external signals to help suppliers understand where future demand is likely to appear.",
    },
    {
      question: "How can an SME prepare before a tender opens?",
      answer:
        "Check relevant awards and possible renewal dates, prepare references and identify any delivery partners. Confirm requirements once the notice appears.",
    },
    {
      question: "Does Civant replace tender-writing support?",
      answer:
        "No. Civant provides buyer and contract history. Your team decides whether to bid and prepares the response.",
    },
  ],
  sources: getArticleSources([
    "csoBusinessIreland2023",
    "interTradeIrelandGo2Tender",
    "irelandCircular1014",
    "irelandOgpSmes",
    "europeanCourtAuditorsCompetition",
    "tedEforms",
    "euOpenDataDirective",
    "oecdIrelandDigitalProcurement",
  ]),
  relatedSolution: {
    solutionSlug: "procurement-intelligence-software",
    linkLabel: "Explore procurement intelligence software",
    children:
      "Explore buyer history and forecast windows in Civant for the services your team supplies.",
  },
};

export const metadata = buildArticleMetadata({
  title: "Ireland SME Public Procurement Gap",
  description: article.description,
  path: article.path,
  datePublished: article.publishedAt,
  dateModified: article.modifiedAt,
});

export default function ArticlePage() {
  return <ResourceArticleTemplate article={article} />;
}
