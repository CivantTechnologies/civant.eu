import { SupplierFigure } from "../../../components/site/EditorialFigure";
import Link from "next/link";
import {
  ResourceArticleTemplate,
  type ResourceArticle,
} from "../../../components/site/ResourceArticleTemplate";
import { getArticleSources } from "../../../lib/articleSources";
import { buildArticleMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

const article: ResourceArticle = {
  path: "/resources/competitor-intelligence-in-public-procurement",
  title: "Competitor Intelligence in Public Procurement",
  description:
    "Learn how award history, incumbent footprint, participation patterns, pricing context, and buyer behaviour help teams understand competition before bidding.",
  publishedAt: "2026-04-02T00:00:00+00:00",
  publishedLabel: "April 2026",
  modifiedAt: "2026-12-31T00:00:00+00:00",
  modifiedLabel: "December 2026",
  answer:
    "A tender notice tells you what a buyer wants today. Past awards tell you who won last time, how often they won and whether the same buyer came back.",
  intro: (
    <p className="article-body-text">
      Start with the 16 construction awards above. They cover 11 buyers. Which
      buyers awarded more than one contract to this supplier? Check the dates,
      scope and location of each award before you assume the supplier has a
      foothold in your market.
    </p>
  ),
  editorialFigure: <SupplierFigure />,
  takeaways: [
    {
      label: "Position",
      text: "Award history shows where suppliers have buyer relationships, category strength, and incumbent advantage.",
    },
    {
      label: "Pattern",
      text: "Participation behaviour can reveal crowded markets, low-competition niches, and repeat buyer-supplier relationships.",
    },
    {
      label: "Decision",
      text: "Competitor intelligence should shape account focus, partner strategy, and bid/no-bid discipline.",
    },
  ],
  civantView: {
    title: "Competitor intelligence is useful when it changes a decision.",
    content: (
      <p>
        A list of winners is not enough. Teams need to understand what
        competitor behaviour means for their own position: whether to challenge,
        differentiate, partner, wait, or walk away.
      </p>
    ),
  },
  sections: [
    {
      id: "what-to-track",
      title: "What to Track",
      content: (
        <>
          <p className="article-body-text">
            Useful competitor intelligence starts with award history: which
            suppliers won, which buyers awarded the contracts, what categories
            were involved, and how contract values changed over time.
          </p>
          <p className="article-body-text">
            The next layer is participation behaviour. Repeated bidding,
            single-bidder awards, supplier concentration, framework membership,
            and buyer-supplier recurrence all help explain the competitive shape
            of a market.
          </p>
        </>
      ),
    },
    {
      id: "incumbent-advantage",
      title: "Incumbent Advantage",
      content: (
        <>
          <p className="article-body-text">
            Incumbents often hold operational knowledge that is not visible in a
            tender pack. They may understand delivery constraints, buyer
            preferences, service history, and practical implementation risks.
          </p>
          <p className="article-body-text">
            Competitor intelligence helps challengers identify where incumbent
            advantage is likely to be strongest and where change may be more
            plausible because of renewal timing, performance issues, new policy
            priorities, or market shifts.
          </p>
        </>
      ),
    },
    {
      id: "market-positioning",
      title: "Market Positioning",
      content: (
        <>
          <p className="article-body-text">
            Competitor evidence should inform positioning. A crowded tender may
            require sharper differentiation, a partner-led approach, or a
            decision not to bid. A low-participation category may reveal a
            better opening if the team has the right capabilities.
          </p>
          <p className="article-body-text">
            The goal is not to fear competition. It is to understand it early
            enough to choose a better strategy.
          </p>
        </>
      ),
    },
    {
      id: "civant-workflow",
      title: "Civant Workflow",
      content: (
        <>
          <p className="article-body-text">
            Civant connects competitor evidence with buyer history, lifecycle
            signals, and live market activity so teams can see competition as
            part of the opportunity context.
          </p>
          <p className="article-body-text">
            Learn how Civant supports wider public-sector market planning on the{" "}
            <Link href="/platform" className="text-link">
              Platform page
            </Link>
            .
          </p>
        </>
      ),
    },
  ],
  action: {
    eyebrow: "Next step",
    title: "Who is winning work with your buyers?",
    primaryHref: "/platform",
    primaryLabel: "See the platform",
    secondaryHref: "/contact",
    secondaryLabel: "Talk to Civant",
  },
  faqs: [
    {
      question: "What is competitor intelligence in public procurement?",
      answer:
        "It is the structured analysis of award history, supplier participation, incumbent position, buyer relationships, and market concentration so teams understand competition before bidding.",
    },
    {
      question: "Why does incumbent position matter?",
      answer:
        "Incumbents often have operational knowledge, buyer familiarity, and delivery history that can improve their position in a renewal or retender process.",
    },
    {
      question: "How should teams use competitor intelligence?",
      answer:
        "Teams should use it to prioritise accounts, assess bid/no-bid fit, shape differentiation, choose partners, and avoid markets where the evidence suggests poor odds.",
    },
  ],
  sources: getArticleSources([
    "europeanCommissionPublicProcurement",
    "europeanCourtAuditorsCompetition",
    "tedEforms",
  ]),
  relatedSolution: {
    solutionSlug: "public-procurement-intelligence",
    linkLabel: "Explore public procurement intelligence",
    children:
      "See how Civant connects competitor movement with buyer cycles, awards, and live opportunity context.",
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
