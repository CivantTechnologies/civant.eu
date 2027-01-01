import { ReadinessFigure } from "../../../components/site/EditorialFigure";
import Link from "next/link";
import {
  ResourceArticleTemplate,
  type ResourceArticle,
} from "../../../components/site/ResourceArticleTemplate";
import { getArticleSources } from "../../../lib/articleSources";
import { buildArticleMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

const article: ResourceArticle = {
  path: "/resources/the-preparation-gap-in-european-public-procurement",
  title: "The Preparation Gap in European Public Procurement",
  description:
    "Learn how to spot early signs of demand and plan the work your team can do before a procurement notice appears.",
  publishedAt: "2026-03-18T00:00:00+00:00",
  publishedLabel: "March 2026",
  modifiedAt: "2026-12-31T00:00:00+00:00",
  modifiedLabel: "December 2026",
  answer:
    "The preparation gap is the time between the first public sign of a buyer’s need and the moment your team starts preparing. The length of that gap depends on the opportunity and the information available.",
  intro: (
    <>
      <p className="article-body-text">
        Two suppliers can face the same deadline and have very different
        workloads. One has already checked its references and partners. The other
        has just opened the tender pack.
      </p>
      <p className="article-body-text">
        Which tasks could your team start once a buyer publishes a plan or an
        existing contract approaches its end date?
      </p>
    </>
  ),
  editorialFigure: <ReadinessFigure />,
  takeaways: [
    {
      label: "Mismatch",
      text: "Check how much time you need for partner approvals and references before deciding to bid.",
    },
    {
      label: "Asymmetry",
      text: "A current supplier may already know how the buyer operates.",
    },
    {
      label: "Fix",
      text: "The practical response is earlier account planning built on procurement cycles, awards, and public signals.",
    },
  ],
  civantView: {
    title: "What can you prepare in advance?",
    content: (
      <p>
        Choose the buyers to follow, identify partners and gather relevant
        examples. Leave final pricing and compliance checks until you have the
        buyer’s requirements.
      </p>
    ),
  },
  sections: [
    {
      id: "time-mismatch",
      title: "Time Mismatch",
      content: (
        <>
          <p className="article-body-text">
            When a tender is published, the response window may be measured in
            weeks. For complex services, IT, infrastructure, or regulated
            categories, that window must cover requirements analysis, solution
            design, pricing, approvals, partner coordination, and quality
            assurance.
          </p>
          <p className="article-body-text">
            A prepared competitor enters that window with context already built.
            A reactive supplier uses the same window to research the buyer,
            decide whether to bid and prepare a response.
          </p>
        </>
      ),
    },
    {
      id: "readiness-problem",
      title: "The Readiness Problem",
      content: (
        <>
          <p className="article-body-text">
            Many public contracts follow repeatable patterns. Frameworks,
            service renewals, budget cycles, policy programmes, and recurring
            buyer needs all create early evidence that demand may return.
          </p>
          <p className="article-body-text">
            A buyer’s plans, awards and consultations may sit on different
            portals. Record where you found each clue, when it was published and
            who will check for an update.
          </p>
        </>
      ),
    },
    {
      id: "competition-impact",
      title: "Competition Impact",
      content: (
        <>
          <p className="article-body-text">
            An existing supplier may have seen the delivery challenges first hand.
            A new entrant can use previous specifications and awards to identify
            questions for the buyer.
          </p>
          <p className="article-body-text">
            For example, check whether a partner is needed for a specialist
            service before asking the team to price the full contract.
          </p>
        </>
      ),
    },
    {
      id: "closing-the-gap",
      title: "Closing the Gap",
      content: (
        <>
          <p className="article-body-text">
            Closing the gap requires a shift from reactive tender monitoring to
            proactive procurement intelligence. Teams need to track contract
            lifecycles, award outcomes, buyer recurrence, and external signals
            that indicate demand may be forming.
          </p>
          <p className="article-body-text">
            For a deeper look at how Civant connects these signals, explore the{" "}
            <Link href="/methodology" className="text-link">
              Methodology page
            </Link>
            .
          </p>
        </>
      ),
    },
  ],
  action: {
    eyebrow: "Next step",
    title: "Build the preparation window before the notice appears.",
    primaryHref: "/platform",
    primaryLabel: "Explore the platform",
    secondaryHref: "/contact",
    secondaryLabel: "Talk to Civant",
  },
  faqs: [
    {
      question: "What is the preparation gap in public procurement?",
      answer:
        "The preparation gap is the difference between when buyer demand becomes knowable and when a supplier begins preparing for a formal tender response.",
    },
    {
      question: "Why does the preparation gap help incumbents?",
      answer:
        "An incumbent may already understand the buyer’s operations and delivery constraints. Other suppliers can research past specifications and awards before a new competition opens.",
    },
    {
      question: "How can suppliers close the preparation gap?",
      answer:
        "Suppliers can close the gap by tracking contract lifecycles, buyer recurrence, awards, early public signals, and competitor movement before the tender is formally published.",
    },
  ],
  sources: getArticleSources([
    "europeanCommissionPublicProcurement",
    "europeanCourtAuditorsCompetition",
    "tedEforms",
    "europeanCommissionEforms",
  ]),
  relatedSolution: {
    solutionSlug: "public-procurement-intelligence",
    linkLabel: "Explore public procurement intelligence",
    children:
      "See how Civant gives teams earlier context for buyer timing, opportunity fit, and bid/no-bid preparation.",
  },
};

export const metadata = buildArticleMetadata({
  title: article.title,
  description: article.description,
  path: article.path,
  datePublished: article.publishedAt,
  dateModified: article.modifiedAt,
});

export default function ArticlePage() {
  return <ResourceArticleTemplate article={article} />;
}
