import {
  ResourceArticleTemplate,
  type ResourceArticle,
} from "../../../components/site/ResourceArticleTemplate";
import { getArticleSources } from "../../../lib/articleSources";
import { buildArticleMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

const article: ResourceArticle = {
  path: "/resources/shrinking-tender-windows-impact-of-planned-procurement-notices",
  title: "Shrinking Tender Windows: Impact of Planned Procurement Notices",
  description:
    "Use planned procurement notices to start preparing for possible tenders. Check the published timetable before committing your team.",
  publishedAt: "2026-04-05T00:00:00+00:00",
  publishedLabel: "April 2026",
  modifiedAt: "2026-12-31T00:00:00+00:00",
  modifiedLabel: "December 2026",
  answer:
    "A planned procurement notice can give you time to check fit and prepare evidence. A missed notice may leave you with more work to do once the tender opens. Check the formal deadline in the competition documents and any updates.",
  intro: (
    <>
      <p className="article-body-text">
        Planned procurement notices are designed to give the market earlier
        visibility. They can help authorities communicate future procurement
        activity before the formal tender process begins.
      </p>
      <p className="article-body-text">
        When a plan appears, make a note of the expected date and decide what you
        can prepare without a final specification.
      </p>
    </>
  ),
  takeaways: [
    {
      label: "Shift",
      text: "Planned notices shift useful preparation earlier in the procurement timeline.",
    },
    {
      label: "Pressure",
      text: "Missing an early signal can leave more work for the formal response period.",
    },
    {
      label: "Readiness",
      text: "Bid teams need alerts, qualification criteria and a plan before the contract notice arrives.",
    },
  ],
  civantView: {
    title: "How much preparation time do you have?",
    content: (
      <p>
        Record the expected timetable as provisional. When the competition opens,
        check the procedure, submission deadline and any changes the buyer
        publishes.
      </p>
    ),
  },
  sections: [
    {
      id: "speed-becomes-critical",
      title: "Speed Becomes Critical",
      content: (
        <>
          <p className="article-body-text">
            A planned procurement notice can include subject matter, estimated
            timing, and related engagement information. That makes it a useful
            trigger for early qualification.
          </p>
          <p className="article-body-text">
            Suppliers that wait for the later contract notice may have less
            practical time to prepare than competitors who acted on the earlier
            signal.
          </p>
        </>
      ),
    },
    {
      id: "window-shortens",
      title: "Planning Dates and Submission Deadlines",
      content: (
        <>
          <p className="article-body-text">
            A planned date can change. If the formal notice arrives earlier than
            expected, check your team’s capacity against the actual submission
            date.
          </p>
          <p className="article-body-text">
            For a complex bid, allow time for partner approvals and pricing
            reviews.
          </p>
        </>
      ),
    },
    {
      id: "racing-clock",
      title: "Racing the Clock",
      content: (
        <>
          <p className="article-body-text">
            Identify who will check eligibility, gather references and confirm
            partner availability.
          </p>
          <p className="article-body-text">
            Keep time in the schedule to check the final specification and respond
            to clarifications.
          </p>
        </>
      ),
    },
    {
      id: "acceleration-pressure",
      title: "Acceleration Pressure",
      content: (
        <>
          <p className="article-body-text">
            Give one person responsibility for checking the buyer’s next update.
            Review the timetable again before committing bid resources.
          </p>
          <p className="article-body-text">
            Procurement intelligence should connect planned notices with buyer
            history, lifecycle timing, and internal bid planning.
          </p>
        </>
      ),
    },
  ],
  action: {
    eyebrow: "Next step",
    title: "Use the plan to prepare for the notice.",
    primaryHref: "/platform",
    primaryLabel: "Explore the platform",
    secondaryHref: "/contact",
    secondaryLabel: "Talk to Civant",
  },
  faqs: [
    {
      question: "What is a planned procurement notice?",
      answer:
        "A planned procurement notice is an early notice that signals a contracting authority’s intention to run a future procurement.",
    },
    {
      question: "Does a planned notice set my submission deadline?",
      answer:
        "Check the formal competition documents, the applicable procedure and any updates from the buyer. An earlier planning date alone does not tell you how long you have to respond.",
    },
    {
      question: "How should suppliers respond to planned procurement notices?",
      answer:
        "They should qualify the buyer, assess strategic fit, monitor expected timing, prepare core evidence, and decide whether early engagement or partner planning is needed.",
    },
  ],
  sources: getArticleSources([
    "ukProcurementActGuidance",
    "ukProcurementAct2023",
    "eurLexDirective201424",
    "tedEforms",
  ]),
  relatedSolution: {
    solutionSlug: "tender-prediction-software",
    linkLabel: "Explore tender forecasting software",
    children:
      "Look at past awards in Civant and check the buyer’s published timetable separately.",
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
