import {
  ResourceArticleTemplate,
  type ResourceArticle,
} from "../../../components/site/ResourceArticleTemplate";
import { getArticleSources } from "../../../lib/articleSources";
import { buildArticleMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

const article: ResourceArticle = {
  path: "/resources/measuring-market-competitiveness-interpreting-supplier-participation-data",
  title: "Measuring Market Competitiveness: Interpreting Supplier Participation Data",
  description:
    "Learn how supplier participation data, bidder counts, incumbent retention, and award patterns help qualify public procurement competition.",
  publishedAt: "2026-04-16T00:00:00+00:00",
  publishedLabel: "April 2026",
  modifiedAt: "2026-12-31T00:00:00+00:00",
  modifiedLabel: "December 2026",
  answer:
    "A published bidder count can tell you how many suppliers took part in a competition. An award identifies a winner. Read the fields separately and compare similar lots before drawing conclusions about competition.",
  intro: (
    <>
      <p className="article-body-text">
        A tender’s attractiveness depends partly on the competitive field. A
        high-value opportunity may be a poor fit if the market is crowded or the
        incumbent position is unusually strong.
      </p>
      <p className="article-body-text">
        Supplier participation data helps teams move beyond instinct and
        understand how competition varies by buyer, category, and market.
      </p>
    </>
  ),
  takeaways: [
    {
      label: "Bidders",
      text: "Check whether the notice counts bids or distinct bidders. A blank field leaves participation unknown.",
    },
    {
      label: "Incumbency",
      text: "A repeat winner is a reason to check previous awards and entry requirements.",
    },
    {
      label: "Decision",
      text: "Assess the competition before deciding whether to bid and how to price your offer.",
    },
  ],
  civantView: {
    title: "Who won, and how many suppliers bid?",
    content: (
      <p>
        Use Civant to review past awards. Check the source notice for the number
        of bids or bidders where disclosed. A winner’s name alone cannot tell you
        who else took part.
      </p>
    ),
  },
  sections: [
    {
      id: "active-players",
      title: "Counting Active Players",
      content: (
        <>
          <p className="article-body-text">
            Check the field label and the lot. One supplier can submit bids for
            multiple lots. A notice may report offers received without identifying
            all the suppliers behind them.
          </p>
          <p className="article-body-text">
            The count matters, but the reason behind the count matters more.
          </p>
        </>
      ),
    },
    {
      id: "concentration-levels",
      title: "Concentration Levels",
      content: (
        <>
          <p className="article-body-text">
            Award concentration shows whether a small group of suppliers wins
            repeatedly. If the same suppliers dominate a category, new entrants
            may need stronger differentiation or earlier positioning.
          </p>
          <p className="article-body-text">
            Conversely, supplier turnover can indicate a more open market where
            credible challengers can compete.
          </p>
        </>
      ),
    },
    {
      id: "what-numbers-reveal",
      title: "What Numbers Reveal",
      content: (
        <>
          <p className="article-body-text">
            Participation data should be interpreted alongside contract value,
            complexity, buyer type, procedure, framework structure, and
            response window.
          </p>
          <p className="article-body-text">
            A low bidder count in a specialist category may be normal. The same
            count in a broad commodity category may signal a competition
            problem.
          </p>
        </>
      ),
    },
    {
      id: "competitive-intensity",
      title: "Competitive Intensity Analysis",
      content: (
        <>
          <p className="article-body-text">
            Good competitiveness analysis helps teams choose where to bid, how
            aggressively to price, whether to partner, and how much effort a
            pursuit deserves.
          </p>
          <p className="article-body-text">
            It turns participation data into a practical bid strategy input.
          </p>
        </>
      ),
    },
  ],
  action: {
    eyebrow: "Next step",
    title: "Check the evidence behind the award.",
    primaryHref: "/platform",
    primaryLabel: "Explore the platform",
    secondaryHref: "/contact",
    secondaryLabel: "Talk to Civant",
  },
  faqs: [
    {
      question: "What is supplier participation data?",
      answer:
        "Where disclosed, this can include how many bids the buyer received, how many suppliers took part and which lots they entered. An award record may identify only the winner.",
    },
    {
      question: "How does bidder count affect bid strategy?",
      answer:
        "High bidder counts can indicate crowded competition and price pressure, while low bidder counts may indicate specialisation, incumbent advantage, or limited market visibility.",
    },
    {
      question: "Why is incumbent data important?",
      answer:
        "Incumbent retention shows whether buyers tend to stay with existing suppliers, which affects how much differentiation and early positioning a challenger may need.",
    },
  ],
  sources: getArticleSources([
    "europeanCourtAuditorsCompetition",
    "europeanCommissionPublicProcurement",
    "tedEforms",
    "europeanCommissionEforms",
  ]),
  relatedSolution: {
    solutionSlug: "public-procurement-intelligence",
    linkLabel: "Explore public procurement intelligence",
    children:
      "See a buyer’s published awards in Civant, then check available participation figures in the original notices.",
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
