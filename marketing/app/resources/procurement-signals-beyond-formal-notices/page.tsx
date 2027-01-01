import { EvidenceChecks } from "../../../components/site/EditorialFigure";
import {
  ResourceArticleTemplate,
  type ResourceArticle,
} from "../../../components/site/ResourceArticleTemplate";
import { getArticleSources } from "../../../lib/articleSources";
import { buildArticleMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

const article: ResourceArticle = {
  path: "/resources/procurement-signals-beyond-formal-notices",
  title: "Procurement Signals Beyond Formal Notices",
  description:
    "Explore procurement signals beyond tender notices, including budgets, plans, consultations, policy updates, contract changes, and lifecycle evidence.",
  publishedAt: "2026-03-23T00:00:00+00:00",
  publishedLabel: "March 2026",
  modifiedAt: "2026-12-31T00:00:00+00:00",
  modifiedLabel: "December 2026",
  answer:
    "Procurement signals beyond formal notices are public indicators that demand may be forming before a tender is published. Budgets, plans, consultations, policy updates, contract modifications, hiring, grants, and lifecycle evidence can all help suppliers identify and qualify future opportunities earlier.",
  intro: (
    <>
      <p className="article-body-text">
        Formal notices are essential, but they are only one part of the public
        procurement signal environment. Buyers often leave evidence of future
        demand in plans, budgets, consultations, approvals, and contract
        records before a tender appears.
      </p>
      <p className="article-body-text">
        The strongest teams do not chase every signal. They connect signals to
        buyer history, category timing, and commercial fit.
      </p>
    </>
  ),
  editorialFigure: (
    <EvidenceChecks
      title="How strong is the evidence?"
      checks={[
        { source: "A policy announcement", question: "Track the topic. Can you identify a buyer with responsibility for the work?" },
        { source: "A funded project", question: "Check the approved scope and find out when the buyer expects delivery." },
        { source: "A contract extension", question: "Update your review date. Does the revised term change when you need to prepare?" },
      ]}
    />
  ),
  takeaways: [
    {
      label: "Range",
      text: "Useful signals can appear in budgets, strategies, consultations, modifications, grants, policy, and hiring.",
    },
    {
      label: "Context",
      text: "A signal needs buyer, category, lifecycle, and competition context before it supports action.",
    },
    {
      label: "Outcome",
      text: "The goal is earlier qualification, not more alerts.",
    },
  ],
  civantView: {
    title: "Which signals can you verify?",
    content: (
      <p>
        Check grants, recruitment notices and budget announcements at their
        original sources. Compare them with the buyer’s published awards in
        Civant. A new post or a funding announcement alone does not confirm a
        tender.
      </p>
    ),
  },
  sections: [
    {
      id: "informal-signals",
      title: "Signals Outside Tender Portals",
      content: (
        <>
          <p className="article-body-text">
            Procurement intent can appear in budget allocations, public
            strategies, capital plans, policy announcements, grant awards,
            consultation notices, contract extensions, and published meeting
            decisions.
          </p>
          <p className="article-body-text">
            These sources are often fragmented. A supplier may see one signal,
            but the real insight appears when multiple records point to the
            same buyer need.
          </p>
        </>
      ),
    },
    {
      id: "stakeholder-cues",
      title: "Stakeholder Cues",
      content: (
        <>
          <p className="article-body-text">
            Stakeholder cues can include new leadership priorities, programme
            approvals, service reviews, market engagement, hiring for delivery
            roles, or public discussion of operational problems.
          </p>
          <p className="article-body-text">
            None of these cues proves a tender will happen. But together, they
            can indicate that the buyer is moving from identifying a need towards
            procurement planning.
          </p>
        </>
      ),
    },
    {
      id: "signal-quality",
      title: "Signal Quality",
      content: (
        <>
          <p className="article-body-text">
            Signals vary in reliability. A budget line connected to an expiring
            contract is stronger than a general policy statement. A published
            consultation connected to a known renewal window is stronger than a
            vague market update.
          </p>
          <p className="article-body-text">
            Good procurement intelligence scores the strength of evidence
            instead of treating every mention as an opportunity.
          </p>
        </>
      ),
    },
    {
      id: "signal-detection",
      title: "Signal Detection",
      content: (
        <>
          <p className="article-body-text">
            For each clue, record the original source and date. Decide what would
            confirm demand and who will look for the next update.
          </p>
          <p className="article-body-text">
            For example, after a grant announcement, check whether the recipient
            has published a procurement plan.
          </p>
        </>
      ),
    },
  ],
  action: {
    eyebrow: "Next step",
    title: "Find the awards behind your market research.",
    primaryHref: "/platform",
    primaryLabel: "Explore the platform",
    secondaryHref: "/contact",
    secondaryLabel: "Talk to Civant",
  },
  faqs: [
    {
      question: "What are procurement signals beyond formal notices?",
      answer:
        "They are public indicators of possible procurement demand before a tender notice, including budgets, plans, consultations, policy updates, contract modifications, hiring, grants, and lifecycle evidence.",
    },
    {
      question: "Are signals beyond notices reliable?",
      answer:
        "Reliability varies. Signals are most useful when they align with buyer history, contract lifecycle timing, funding evidence, and related procurement activity.",
    },
    {
      question: "How should suppliers use early procurement signals?",
      answer:
        "Suppliers should use them to prioritise monitoring, decide when to engage, prepare early, and improve bid/no-bid decisions before deadline pressure builds.",
    },
  ],
  sources: getArticleSources([
    "europeanCommissionPublicProcurement",
    "eurLexDirective201424",
    "ukProcurementActGuidance",
    "tedEforms",
  ]),
  relatedSolution: {
    solutionSlug: "procurement-intelligence-software",
    linkLabel: "Explore procurement intelligence software",
    children:
      "Review published notices and past awards in Civant alongside your own research into budgets, hiring and grants.",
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
