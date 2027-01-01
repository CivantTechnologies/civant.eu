import {
  ResourceArticleTemplate,
  type ResourceArticle,
} from "../../../components/site/ResourceArticleTemplate";
import { getArticleSources } from "../../../lib/articleSources";
import { buildArticleMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

const article: ResourceArticle = {
  path: "/resources/confidence-scoring-prioritising-opportunities-with-ailike-methods",
  title: "Build an evidence-based bid scorecard",
  description:
    "Use a bid team scorecard to weigh fit, timing and delivery risk. Learn how that judgement differs from confidence in a procurement forecast.",
  publishedAt: "2026-03-14T00:00:00+00:00",
  publishedLabel: "March 2026",
  modifiedAt: "2026-12-31T00:00:00+00:00",
  modifiedLabel: "December 2026",
  answer:
    "A bid team can score how well an opportunity fits its capabilities. This guide describes a scorecard your team can use. Civant’s algorithmic forecast estimates a possible tender window; AI assists research, not forecast calculation. Neither a bid score nor a forecast confidence measure tells you how likely you are to win.",
  intro: (
    <>
      <p className="article-body-text">
        A tender may match your services but require a certification you cannot
        obtain in time. A scorecard makes that gap visible before you commit a bid
        writer.
      </p>
      <p className="article-body-text">
        Choose your criteria, record the evidence for each rating and flag any
        requirement that rules you out.
      </p>
    </>
  ),
  visual: {
    src: "/images/resources/guide-confidence-scoring.svg",
    alt: "Three examples show when to prepare for a good fit, verify an uncertain renewal or pass on a high delivery risk.",
    caption:
      "A high contract value can hide weak evidence. Decide what you still need to verify before assigning a bid team.",
    reliefMark: false,
  },
  takeaways: [
    {
      label: "Fit",
      text: "A score should reflect capability match, buyer relevance, timing, and competitive context.",
    },
    {
      label: "Explainability",
      text: "Teams need to see why a score exists, not just accept a number.",
    },
    {
      label: "Discipline",
      text: "The highest value is often in saying no earlier to weak or poorly timed opportunities.",
    },
  ],
  civantView: {
    title: "Can the team explain its score?",
    content: (
      <p>
        Ask sales, delivery and finance to name the evidence behind each rating.
        If a buyer’s budget is unknown, record it as an open question.
      </p>
    ),
  },
  sections: [
    {
      id: "what-to-score",
      title: "What to Score",
      content: (
        <>
          <p className="article-body-text">
            For a bid decision, consider buyer and category fit, contract value,
            timing, current supplier, purchasing route, certifications, geography
            and the capacity to deliver.
          </p>
          <p className="article-body-text">
            Scoring a tender on keywords alone overlooks important risks. A
            tender may match the description of a supplier’s services while
            still being a poor commercial pursuit because the buyer is locked
            into an incumbent, the timeline is unrealistic, or the compliance
            evidence is weak.
          </p>
        </>
      ),
    },
    {
      id: "ai-like-methods",
      title: "Evidence, not guesswork",
      content: (
        <>
          <p className="article-body-text">
            Compare evidence consistently across opportunities: award history,
            buyer behaviour, competition and contract lifecycles. Civant calculates
            forecasts using its algorithmic model. AI can help your team research
            and interpret documents, but it does not calculate the forecast.
          </p>
          <p className="article-body-text">
            Keep each bid score explainable. For a low rating, record whether
            it reflects timing, compliance risk, competitor strength, limited
            delivery evidence or another observable factor. Keep this judgement
            separate from forecast confidence.
          </p>
        </>
      ),
    },
    {
      id: "bid-no-bid",
      title: "Bid/No-Bid Discipline",
      content: (
        <>
          <p className="article-body-text">
            Use the same criteria in each bid review. Ask which ratings rely on
            assumptions and who can check them before the deadline.
          </p>
          <p className="article-body-text">
            The score should not be the final decision. Strategic accounts,
            market-entry goals, and relationship considerations still matter.
            But the score makes trade-offs visible before a team commits weeks
            of work.
          </p>
        </>
      ),
    },
    {
      id: "portfolio-prioritization",
      title: "Portfolio Prioritisation",
      content: (
        <>
          <p className="article-body-text">
            The real benefit appears at portfolio level. When every opportunity
            carries a confidence view, leadership can see whether the pipeline
            is full of high-fit pursuits or inflated by weak, reactive tenders.
          </p>
          <p className="article-body-text">
            Take the buyer’s past awards into the meeting. Compare timing and
            scope with your own capacity, then decide which opportunities need
            attention first.
          </p>
        </>
      ),
    },
  ],
  action: {
    eyebrow: "Next step",
    title: "Bring buyer evidence to your next bid review.",
    primaryHref: "/platform",
    primaryLabel: "Explore the platform",
    secondaryHref: "/contact",
    secondaryLabel: "Talk to Civant",
  },
  faqs: [
    {
      question: "What does a bid team score?",
      answer:
        "Your team can rate the fit between a tender and your skills, capacity and commercial priorities. Keep that assessment separate from any forecast of when a tender may appear.",
    },
    {
      question: "Should confidence scoring decide whether to bid?",
      answer:
        "No. It should inform the bid/no-bid decision by making evidence and risk visible. Final decisions still need commercial judgement and strategic context.",
    },
    {
      question: "Why does explainability matter in opportunity scoring?",
      answer:
        "Explainability lets bid teams understand and challenge the reasons behind a score, which builds trust and prevents weak assumptions from hiding behind a number.",
    },
  ],
  sources: getArticleSources([
    "europeanCourtAuditorsCompetition",
    "eurLexDirective201424",
    "tedEforms",
    "europeanCommissionPublicProcurement",
  ]),
  relatedSolution: {
    solutionSlug: "procurement-intelligence-software",
    linkLabel: "Explore procurement intelligence software",
    children:
      "See how to check past awards and forecast windows in Civant before your team scores an opportunity.",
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
