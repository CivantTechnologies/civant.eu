import Link from "next/link";
import {
  ResourceArticleTemplate,
  type ResourceArticle,
} from "../../../components/site/ResourceArticleTemplate";
import { getArticleSources } from "../../../lib/articleSources";
import { buildArticleMetadata } from "../../../lib/seo";

export const dynamic = "force-static";

const article: ResourceArticle = {
  path: "/resources/timetoopportunity-why-speed-of-tender-discovery-matters",
  title: "Time-to-Opportunity: Why Speed of Tender Discovery Matters",
  description:
    "See how the timing of tender discovery affects the work left for pricing, partner checks, approvals and submission.",
  publishedAt: "2026-03-30T00:00:00+00:00",
  publishedLabel: "March 2026",
  modifiedAt: "2026-12-31T00:00:00+00:00",
  modifiedLabel: "December 2026",
  answer:
    "Time-to-opportunity is the delay between when a tender becomes available and when a supplier sees it, qualifies it, and starts work. Faster discovery protects preparation time, but the real advantage comes when monitoring is combined with lifecycle and signal context before publication.",
  intro: (
    <>
      <p className="article-body-text">
        Once a contract notice is published, every hour belongs to the response
        window. Slow tender discovery reduces the time available for analysis,
        qualification, approvals, partner coordination, pricing, and compliance.
      </p>
      <p className="article-body-text">
        Record when the buyer published the notice and when your team picked it
        up. Check the buyer’s portal for updates before finalising a response.
      </p>
    </>
  ),
  takeaways: [
    {
      label: "Delay",
      text: "Late discovery compresses qualification, approvals, pricing, solution design, and quality review.",
    },
    {
      label: "Speed",
      text: "Measure the time from publication to the first review by your team.",
    },
    {
      label: "Context",
      text: "Review previous awards to identify buyers you want to follow.",
    },
  ],
  civantView: {
    title: "How current is the notice?",
    content: (
      <p>
        Timing depends on when the source publishes a notice and when the data is
        refreshed. Check the original portal for the latest version, amendments
        and deadlines.
      </p>
    ),
  },
  sections: [
    {
      id: "discovery-delay",
      title: "Discovery Delay",
      content: (
        <>
          <p className="article-body-text">
            Time-to-opportunity is shaped by portal fragmentation, manual
            monitoring habits, language differences, internal routing, and the
            speed of initial qualification.
          </p>
          <p className="article-body-text">
            A delay of even a day can matter when the response requires legal
            review, technical input, executive sign-off, partner coordination,
            and a compliant submission pack.
          </p>
        </>
      ),
    },
    {
      id: "preparation-window",
      title: "Preparation Window",
      content: (
        <>
          <p className="article-body-text">
            Faster discovery preserves preparation time. Teams can review the
            requirement, test fit, allocate owners, assess risk, and decide
            whether a credible bid is possible.
          </p>
          <p className="article-body-text">
            But a fast alert still arrives after publication. If the team has no
            buyer context, competitor view, or lifecycle understanding, the bid
            may still begin too late.
          </p>
        </>
      ),
    },
    {
      id: "monitoring-vs-intelligence",
      title: "Monitoring vs Intelligence",
      content: (
        <>
          <p className="article-body-text">
            Tender monitoring tells you what has been published. Procurement
            intelligence helps you assess why the buyer matters, what the timing
            tells you, who might compete and how prepared your team should be.
          </p>
          <p className="article-body-text">
            The combination is powerful. Monitoring catches live notices.
            Intelligence gives teams a reason to prioritise the right ones.
          </p>
        </>
      ),
    },
    {
      id: "reducing-time-to-opportunity",
      title: "Reducing Time-to-Opportunity",
      content: (
        <>
          <p className="article-body-text">
            Teams can reduce time-to-opportunity by using centralised monitoring,
            clear routing rules, saved qualification criteria, and earlier
            watchlists based on buyer cycles and lifecycle signals.
          </p>
          <p className="article-body-text">
            Civant combines monitoring with procurement-cycle context. Learn
            more about market coverage on the{" "}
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
    title: "Protect response time and prepare before the notice lands.",
    primaryHref: "/platform",
    primaryLabel: "Explore the platform",
    secondaryHref: "/contact",
    secondaryLabel: "Talk to Civant",
  },
  faqs: [
    {
      question: "What is time-to-opportunity?",
      answer:
        "Time-to-opportunity is the delay between when a tender becomes available and when a supplier discovers, qualifies, and begins acting on it.",
    },
    {
      question: "Why does tender discovery speed matter?",
      answer:
        "Faster discovery protects preparation time for qualification, pricing, approvals, partner coordination, compliance review, and bid writing.",
    },
    {
      question: "Is fast tender monitoring enough?",
      answer:
        "No. Fast monitoring helps teams see published notices, but procurement intelligence adds earlier context about buyer cycles, lifecycle timing, competitors, and opportunity fit.",
    },
  ],
  sources: getArticleSources([
    "europeanCommissionPublicProcurement",
    "europeanCourtAuditorsCompetition",
    "tedEforms",
    "europeanCommissionEforms",
  ]),
  relatedSolution: {
    solutionSlug: "eu-tender-monitoring",
    linkLabel: "Explore EU tender monitoring",
    children:
      "See how Civant presents notices and buyer history for the markets it covers.",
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
