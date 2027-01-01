import { bidCostGuide } from "../../lib/bidCostGuide";
import { walkthroughCta } from "../../lib/bookingMode";
import Link from "next/link";
import Image from "next/image";
import { SectorImage } from "../../components/site/SectorImage";
import { MiniWorkspace } from "../concept/MiniWorkspace";
import { InsightsSignup } from "../../components/site/InsightsSignup";
import { ResourceIndexAccordion } from "../../components/site/ResourceIndexAccordion";
import {
  ResourceLibrarySearch,
  type ResourceSearchItem,
} from "../../components/site/ResourceLibrarySearch";
import { SchemaScript } from "../../components/site/SchemaScript";
import { ArrowRight } from "lucide-react";
import s from "./Library.module.css";
import { reportPhoto } from "../../lib/sectorPhotography";
import { getAllReports } from "../../lib/reportDownloads";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildPageMetadata,
} from "../../lib/seo";

export const dynamic = "force-static";

export const metadata = buildPageMetadata({
  title: "Public procurement guides and forecasts | Civant",
  description:
    "Learn how to spot upcoming public contracts, check who won last time and decide when to prepare a bid. Explore Civant’s guides and sector reports.",
  path: "/resources",
});

type Article = {
  href: string;
  title: string;
  summary: string;
  pillar: string;
};

type PillarProfile = {
  title: string;
  description: string;
  question: string;
  bestFor: string;
  proofPoint: string;
};

const articles: Article[] = [
  bidCostGuide,
  {
    href: "/resources/ireland-sme-public-procurement-gap",
    title: "Ireland’s SME Public Procurement Gap: Why Capable Suppliers Arrive Too Late",
    summary: "Read Ireland’s SME figures in context and explore what a small supplier can prepare before a competition opens.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/external-signals-in-public-procurement",
    title: "External Signals in Public Procurement",
    summary: "Public procurement intent often shows up before a formal notice. Budgets, grants, PINs, hiring, policy changes, and strategic plans can all help teams build readiness before publication.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/competitor-intelligence-in-public-procurement",
    title: "Competitor Intelligence in Public Procurement",
    summary: "Competitor intelligence helps teams understand incumbent strength, participation patterns, and market pressure before committing bid effort.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/european-procurement-coverage-what-market-coverage-really-means",
    title: "European Procurement Coverage: What Market Coverage Really Means",
    summary: "Compare the sources, dates and award details available for each country you want to cover.",
    pillar: "Market Structure",
  },
  {
    href: "/resources/what-is-procurement-intelligence",
    title: "What Is Procurement Intelligence?",
    summary: "Procurement intelligence helps teams identify where public-sector demand is likely to emerge before tender publication, using buying patterns, lifecycle signals, and market participation data.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/public-procurement-cycles",
    title: "Public Procurement Cycles",
    summary: "Public procurement follows planning, execution, review, and renewal rhythms. Understanding those cycles helps suppliers prepare before formal notices compress the available response window.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/contract-lifecycle-signals",
    title: "Contract Lifecycle Signals",
    summary: "Contract lifecycle stages create timing boundaries that can indicate when future procurement activity is more likely, especially in categories with repeat buying patterns.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/beyond-raw-data-extracting-insights-from-historical-contract-records",
    title: "Beyond Raw Data: Extracting Insights from Historical Contract Records",
    summary: "Compare award notices, contract terms and spending records to see what the figures tell you about a buyer.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/detecting-procurement-patterns-what-past-awards-reveal-about-future-tenders",
    title: "Detecting Procurement Patterns: What Past Awards Reveal About Future Tenders",
    summary: "Use past winners, contract lengths and renewal patterns to estimate when a buyer may tender again.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/unified-data-hubs-the-case-for-aggregated-procurement-intelligence",
    title: "Unified Data Hubs: The Case for Aggregated Procurement Intelligence",
    summary: "See how combining notices from national and regional portals helps you trace a buyer’s previous purchases.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/measuring-market-competitiveness-interpreting-supplier-participation-data",
    title: "Measuring Market Competitiveness: Interpreting Supplier Participation Data",
    summary: "Distinguish bids, bidders and winners when comparing competition for similar contracts.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/early-market-engagement-techniques-to-shape-procurement-requirements",
    title: "Early Market Engagement: Techniques to Shape Procurement Requirements",
    summary: "Explore how buyers consult the market and how suppliers can contribute before requirements are finalised.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/predictive-renewal-signals-forecasting-contract-expiration-and-next-tenders",
    title: "Renewal Forecasting Signals: Contract Expiry and Next Tenders",
    summary: "Check contract dates and spending patterns for signs that a buyer may need to tender again.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/maximising-preparation-windows-how-long-before-tender-publication-should-suppliers-act",
    title: "Maximising Preparation Windows: How Long Before Tender Publication Should Suppliers Act?",
    summary: "Decide when to start preparing a bid and which early work can wait until the buyer confirms its plans.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/shrinking-tender-windows-impact-of-planned-procurement-notices",
    title: "Shrinking Tender Windows: Impact of Planned Procurement Notices",
    summary: "Distinguish an early planning date from the submission deadline in the formal competition documents.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/renewal-cycles-how-contract-expiry-drives-tender-pipelines",
    title: "Renewal Cycles: How Contract Expiry Drives Tender Pipelines",
    summary: "Check expiry dates and extension options before adding a possible renewal to your pipeline.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/how-contract-renewal-signals-transform-bid-strategy",
    title: "How Contract Renewal Signals Transform Bid Strategy",
    summary: "Check start dates, extensions and renewal options before planning for a new competition.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/the-role-of-framework-agreements-in-sustaining-supplier-relationships",
    title: "The Role of Framework Agreements in Sustaining Supplier Relationships",
    summary: "Find out how a framework shapes repeat business and when a new supplier might be able to compete.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/framework-agreements-vs-dynamic-purchasing-systems-opportunities-and-constraints",
    title: "Framework Agreements vs Dynamic Purchasing Systems: Opportunities and Constraints",
    summary: "Check when you can join a framework or dynamic purchasing system and which orders you can bid for.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/proactive-vs-reactive-bidding-developing-a-winning-strategy",
    title: "Proactive vs Reactive Bidding: Developing a Winning Strategy",
    summary: "Decide which opportunities justify early preparation and which can wait for a formal notice.",
    pillar: "Strategy",
  },
  {
    href: "/resources/reactive-bidding-vs-proactive-planning-the-timing-challenge",
    title: "Reactive Bidding vs Proactive Planning: The Timing Challenge",
    summary: "Compare the work you can do in advance with the tasks that depend on a published tender.",
    pillar: "Strategy",
  },
  {
    href: "/resources/winning-through-positioning-differentiation-in-a-highly-regulated-market",
    title: "Winning Through Positioning: Differentiation in a Highly Regulated Market",
    summary: "Show how your offer meets the buyer’s requirements and where it differs from competing bids.",
    pillar: "Strategy",
  },
  {
    href: "/resources/pricing-analysis-in-public-tenders-challenges-and-opportunities",
    title: "Pricing Analysis in Public Tenders: Challenges and Opportunities",
    summary: "Weigh delivery costs, market rates and contract risks before setting a bid price.",
    pillar: "Strategy",
  },
  {
    href: "/resources/strategic-sourcing-vs-routine-procurement-how-market-structure-influences-approach",
    title: "Strategic Sourcing vs Routine Procurement: How Market Structure Influences Approach",
    summary: "Decide when a bid needs a tailored solution and when a standard offer will meet the brief.",
    pillar: "Strategy",
  },
  {
    href: "/resources/building-internal-capacity-for-public-tendering-lessons-for-smes",
    title: "Building Internal Capacity for Public Tendering: Lessons for SMEs",
    summary: "What people, processes and systems does a small business need to meet a public buyer’s requirements?",
    pillar: "SME Access",
  },
  {
    href: "/resources/sme-participation-patterns-overcoming-barriers-in-european-public-procurement",
    title: "SME Participation Patterns: Overcoming Barriers in European Public Procurement",
    summary: "Identify common barriers for smaller suppliers and check whether a contract is within your team’s reach.",
    pillar: "SME Access",
  },
  {
    href: "/resources/the-incumbent-advantage-why-new-entrants-struggle-in-public-procurement",
    title: "The Incumbent Advantage: Why New Entrants Struggle in Public Procurement",
    summary: "Check what the current supplier knows about the contract and where a new bidder might be able to compete.",
    pillar: "SME Access",
  },
  {
    href: "/resources/partnering-for-success-collaboration-strategies-in-public-contracts",
    title: "Partnering for Success: Collaboration Strategies in Public Contracts",
    summary: "When a public contract exceeds your capacity, a consortium, joint venture or subcontract can help you take part.",
    pillar: "SME Access",
  },
  {
    href: "/resources/navigating-compliance-and-eligibility-in-eu-procurement",
    title: "Navigating Compliance and Eligibility in EU Procurement",
    summary: "Review eligibility criteria and supporting documents before committing time to a bid.",
    pillar: "SME Access",
  },
  {
    href: "/resources/centralised-vs-local-procurement-structural-differences-across-the-eu",
    title: "Centralised vs Local Procurement: Structural Differences Across the EU",
    summary: "Find out whether to follow a central purchasing body, an individual authority or both.",
    pillar: "Market Structure",
  },
  {
    href: "/resources/fragmented-portals-and-the-challenge-of-early-visibility",
    title: "Fragmented Portals and the Challenge of Early Visibility",
    summary: "Find the original notice and check for updates across national, regional and buyer portals.",
    pillar: "Market Structure",
  },
  {
    href: "/resources/confidence-scoring-prioritising-opportunities-with-ailike-methods",
    title: "Build an evidence-based bid scorecard",
    summary: "Build a bid team scorecard for fit and delivery risk. Keep it separate from confidence in tender timing.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/early-engagement-leveraging-prior-information-and-premarket-engagement-notices",
    title: "Early Engagement: Leveraging Prior Information and Pre-Market Engagement Notices",
    summary: "Distinguish prior information notices from early market engagement and decide when to contact the buyer.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/preprocurement-signals-decoding-meeting-minutes-and-budget-reports",
    title: "Pre-Procurement Signals: Decoding Meeting Minutes and Budget Reports",
    summary: "Check what the buyer approved in its minutes and budget documents before assuming a tender will follow.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/procurement-market-size-assessing-the-14-of-eu-gdp-opportunity",
    title: "How big is the EU public procurement market?",
    summary: "Public procurement represents a significant share of European economic activity. This briefing examines what market size means for suppliers and where aggregate figures can mislead.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/timetoopportunity-why-speed-of-tender-discovery-matters",
    title: "Time-to-Opportunity: Why Speed of Tender Discovery Matters",
    summary: "Measure the time from publication to review and check the buyer’s portal for updates.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/understanding-contract-lifecycles-from-oneoff-contracts-to-multiyear-frameworks",
    title: "Understanding Contract Lifecycles: From One-Off Contracts to Multi-Year Frameworks",
    summary: "A one-off purchase and a multi-year contract call for different plans. Learn how contract length affects when to prepare.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/the-preparation-gap-in-european-public-procurement",
    title: "The Preparation Gap in European Public Procurement",
    summary: "Identify what your team can prepare before a notice appears and what needs to wait for the specification.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/contract-lifecycle-patterns-in-european-public-procurement",
    title: "Contract Lifecycle Patterns in European Public Procurement",
    summary: "Follow a contract from award to expiry and check which dates matter for the next competition.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/the-incumbent-advantage-in-public-sector-procurement",
    title: "The Incumbent Advantage in Public Sector Procurement",
    summary: "Examine how past delivery and familiarity with the buyer’s requirements can help the current supplier.",
    pillar: "Market Structure",
  },
  {
    href: "/resources/pre-information-notices-as-procurement-signals",
    title: "Prior Information Notices as Procurement Signals",
    summary: "Learn what a prior information notice (PIN) reveals about a buyer’s plans and what it leaves open.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/single-bidder-contracts-and-the-competition-deficit-in-eu-procurement",
    title: "Single-Bidder Contracts and the Competition Deficit in EU Procurement",
    summary: "The European Court of Auditors examined competition in EU public procurement from 2011 to 2021. What can suppliers learn from contracts that attracted a single bid?",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/framework-agreements-and-their-impact-on-procurement-competition",
    title: "Framework Agreements and Their Impact on Procurement Competition",
    summary: "Check which suppliers can compete for orders under a framework and when it may reopen to new entrants.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/the-role-of-procurement-data-in-strategic-market-intelligence",
    title: "The Role of Procurement Data in Strategic Market Intelligence",
    summary: "Digitised procurement records create a rich evidence base for market intelligence. The value comes from connecting notices, awards, buyers, suppliers, and contract lifecycles into decisions.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/procurement-timing-dynamics-across-european-markets",
    title: "Procurement Timing Dynamics Across European Markets",
    summary: "Compare procurement timelines across European markets and decide when to start preparing.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/cross-border-procurement-in-the-eu-single-market",
    title: "Cross-Border Procurement in the EU Single Market",
    summary: "Check the local sources, language and delivery requirements before comparing opportunities across borders.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/the-hidden-cost-of-reactive-bidding-in-public-procurement",
    title: "The Hidden Cost of Reactive Bidding in Public Procurement",
    summary: "Count the staff time and other costs involved when work starts only after the tender is published.",
    pillar: "Strategy",
  },
  {
    href: "/resources/how-contracting-authorities-plan-procurement",
    title: "How Contracting Authorities Plan Procurement",
    summary: "Compare published buying plans with previous awards and set a date to check for a formal notice.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/sector-specific-procurement-dynamics-in-healthcare",
    title: "Sector-Specific Procurement Dynamics in Healthcare",
    summary: "Compare healthcare purchasing patterns and identify which buyers and contracts to follow.",
    pillar: "Market Structure",
  },
  {
    href: "/resources/defence-procurement-trends-and-their-market-implications",
    title: "Defence Procurement Trends and Their Market Implications",
    summary: "Explore how changes in defence spending and purchasing priorities affect potential suppliers.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/the-digital-transformation-of-european-procurement-systems",
    title: "The Digital Transformation of European Procurement Systems",
    summary: "Find out how digital procurement systems change the way suppliers find and respond to notices.",
    pillar: "Market Structure",
  },
  {
    href: "/resources/procurement-intelligence-for-smes",
    title: "Procurement Intelligence for SMEs",
    summary: "Use a buyer’s past awards to decide where a small bid team should spend its time.",
    pillar: "SME Access",
  },
  {
    href: "/resources/understanding-procurement-thresholds-in-the-eu",
    title: "Understanding Procurement Thresholds in the EU",
    summary: "Check which procurement thresholds apply and how they affect where buyers publish opportunities.",
    pillar: "Market Structure",
  },
  {
    href: "/resources/the-relationship-between-contract-value-and-competition-levels",
    title: "The Relationship Between Contract Value and Competition Levels",
    summary: "Compare similar lots and check what the buyer disclosed about participation before judging the field.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/preliminary-market-consultations-as-competitive-intelligence",
    title: "Preliminary Market Consultations as Competitive Intelligence",
    summary: "Find out what a preliminary market consultation can reveal about a buyer’s needs and timescale.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/dynamic-purchasing-systems-and-their-growing-role-in-eu-procurement",
    title: "Dynamic Purchasing Systems and Their Growing Role in EU Procurement",
    summary: "Check who can join a dynamic purchasing system and how to recognise an invitation to bid for a specific order.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/procurement-data-quality-across-european-markets",
    title: "Procurement Data Quality Across European Markets",
    summary: "Check for gaps and inconsistencies before comparing procurement records from different markets.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/the-geography-of-eu-procurement-spending",
    title: "The Geography of EU Procurement Spending",
    summary: "Look at how procurement spending varies across EU countries and what the totals mean for your sales team.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/centralised-purchasing-organisations-and-market-concentration",
    title: "Centralised Purchasing Organisations and Market Concentration",
    summary: "Identify who set up a framework and which buyers have placed orders under it.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/environmental-and-social-value-in-procurement-evaluation",
    title: "Environmental and Social Value in Procurement Evaluation",
    summary: "See how buyers assess environmental and social value and what evidence your bid may need.",
    pillar: "Market Structure",
  },
  {
    href: "/resources/procurement-signals-beyond-formal-notices",
    title: "Procurement Signals Beyond Formal Notices",
    summary: "Check funding, hiring and planning clues at their original sources and compare them with past awards.",
    pillar: "Timing & Signals",
  },
  {
    href: "/resources/the-economics-of-bid-no-bid-decisions",
    title: "The Economics of Bid-No-Bid Decisions",
    summary: "Weigh preparation costs against potential return and track the outcome of each bid decision.",
    pillar: "SME Access",
  },
  {
    href: "/resources/consortium-bidding-in-european-procurement",
    title: "Consortium Bidding in European Procurement",
    summary: "Decide whether a joint bid makes sense and agree who will take responsibility for each part of the work.",
    pillar: "SME Access",
  },
  {
    href: "/resources/contract-modification-notices-as-market-intelligence",
    title: "Contract Modification Notices as Market Intelligence",
    summary: "Check changes to a contract’s value, scope and end date against the original award.",
    pillar: "Contract Lifecycle",
  },
  {
    href: "/resources/the-impact-of-eu-procurement-reform-on-market-competition",
    title: "The Impact of EU Procurement Reform on Market Competition",
    summary: "Explore how changes to EU procurement rules have affected competition for contracts.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/procurement-intelligence-maturity",
    title: "Procurement Intelligence Maturity",
    summary: "Assess how your team collects, shares and uses procurement information when deciding whether to bid.",
    pillar: "Market Intelligence",
  },
  {
    href: "/resources/building-a-procurement-intelligence-function",
    title: "Building a Procurement Intelligence Function",
    summary: "Plan who will research buyers, how findings will reach the bid team and how to assess the results.",
    pillar: "Market Intelligence",
  }
];

const featuredArticleHrefs = [
  "/resources/ireland-sme-public-procurement-gap",
  "/resources/what-is-procurement-intelligence",
  "/resources/external-signals-in-public-procurement",
  "/resources/competitor-intelligence-in-public-procurement",
];

const forecastReports = getAllReports();

const pillarProfiles: Record<string, PillarProfile> = {
  "Market Intelligence": {
    title: "Who buys what?",
    description:
      "Check past awards to see which buyers use your services and who supplies them.",
    question: "Which buyers need what we sell?",
    bestFor: "Sales and bid teams researching a new market.",
    proofPoint: "Past contracts, winning suppliers and buying patterns.",
  },
  "Timing & Signals": {
    title: "Clues before a tender",
    description:
      "Learn where to look for early signs of a purchase and how to check the source.",
    question: "What can we find before the tender?",
    bestFor: "Teams that want time to prepare a bid.",
    proofPoint: "Budgets, prior information notices, public plans and renewal dates.",
  },
  "Contract Lifecycle": {
    title: "Contract renewals and extensions",
    description:
      "See how extensions, frameworks and dynamic purchasing systems affect when you can bid.",
    question: "When might this contract come up again?",
    bestFor: "Suppliers tracking renewals and frameworks.",
    proofPoint: "Award dates, contract lengths, extensions and changes.",
  },
  Strategy: {
    title: "Which bids are worth the time?",
    description:
      "Weigh the size of the contract, your chances against other suppliers and the time you have to respond.",
    question: "Is this a good fit for our team?",
    bestFor: "Sales and bid teams deciding where to spend their time.",
    proofPoint: "Contract value, the current supplier, competition and preparation time.",
  },
  "SME Access": {
    title: "Bidding as a small business",
    description:
      "Work out what you need to qualify and whether a partner can help you bid.",
    question: "How can we compete with larger suppliers?",
    bestFor: "SMEs entering public-sector markets or expanding across Europe.",
    proofPoint: "Eligibility, partners, capacity and the buyer’s requirements.",
  },
  "Market Structure": {
    title: "How public buying differs across Europe",
    description:
      "Compare where buyers publish contracts, what rules apply and who makes the purchase.",
    question: "How does buying work in a new country?",
    bestFor: "Suppliers entering a new country or sector.",
    proofPoint: "Thresholds, tender portals, purchasing bodies and local rules.",
  },
};

const libraryEntryPoints = [
  {
    label: "Primer",
    mark: "contract-lifecycle-signals",
    title: "Understand the market",
    body: "Find out what past awards tell you about buyers and their suppliers.",
    href: "/resources/what-is-procurement-intelligence",
    cta: "Read the guide",
  },
  {
    label: "Preparation",
    mark: "renewal-cycles",
    title: "Start before the notice",
    body: "Check what the buyer needs, who to involve and whether you need a partner.",
    href: "/resources/external-signals-in-public-procurement",
    cta: "Plan your next steps",
  },
  {
    label: "Decision",
    mark: "reactive-bidding-cost",
    title: bidCostGuide.title,
    body: "January 2027 · Count the work behind a bid and check the EU figures.",
    href: bidCostGuide.href,
    cta: "Weigh the costs",
  },
];

const resourcePathLinks = [
  {
    title: "Explore a forecast",
    body: "See how to check a forecast against the buyer’s past contracts.",
    href: "/platform",
    cta: "See the platform",
  },
  {
    title: "Find your team’s starting point",
    body: "Explore how sales and bid teams use the same evidence.",
    href: "/solutions",
    cta: "See how teams use Civant",
  },
  {
    title: "Check the evidence",
    body: "See how Civant calculates dates and where AI helps interpret the records.",
    href: "/methodology",
    cta: "How forecasts work",
  },
  {
    title: "Compare plans",
    body: "Check what each plan includes and how much it costs.",
    href: "/pricing",
    cta: "View pricing",
  },
];

const pillarOrder = [
  "Market Intelligence",
  "Timing & Signals",
  "Contract Lifecycle",
  "Strategy",
  "SME Access",
  "Market Structure",
];

function slugFromHref(href: string) {
  return href.split("/").filter(Boolean).at(-1);
}

function reportSectorFromTitle(title: string) {
  const normalizedTitle = title.toLowerCase();
  if (normalizedTitle.includes("education")) return "Education";
  if (normalizedTitle.includes("healthcare")) return "Healthcare";
  if (normalizedTitle.includes("construction")) return "Public construction";
  return undefined;
}

function publicArticleSummary(article: Article) {
  const cleaned = article.summary.replace(/【[^】]+】/g, "").replace(/\s+/g, " ").trim();

  if (!cleaned.endsWith("...")) return cleaned;

  const truncated = cleaned.slice(0, -3).trim();
  const sentenceEnds = Array.from(truncated.matchAll(/[.!?](?=\s|$)/g));
  const lastCompleteSentence = sentenceEnds.at(-1);

  if (lastCompleteSentence?.index && lastCompleteSentence.index >= 70) {
    return truncated.slice(0, lastCompleteSentence.index + 1);
  }

  return `A practical briefing covering ${article.title}.`;
}

const resourceSearchItems: ResourceSearchItem[] = [
  ...forecastReports.map((report) => ({
    href: report.landingPath,
    title: report.title,
    description: report.summary || report.metaDescription || report.subtitle,
    type: "Report" as const,
    category: "Forecast reports",
    sector: reportSectorFromTitle(report.title),
    slug: report.slug,
    tags: [
      report.eyebrow,
      "forecast reports",
      "public-sector demand",
      "market timing",
      reportSectorFromTitle(report.title),
    ].filter((tag): tag is string => Boolean(tag)),
    searchableText: [
      report.subtitle,
      report.metaDescription,
      report.landingIntro,
      report.audience.join(" "),
      report.visibleSignals.join(" "),
      report.visibleActions.join(" "),
      report.reportIncludes.join(" "),
    ].join(" "),
  })),
  ...articles.map((article) => ({
    href: article.href,
    title: article.title,
    description: publicArticleSummary(article),
    type: "Briefing" as const,
    category: article.pillar,
    slug: slugFromHref(article.href),
    tags: [
      article.pillar,
      "resource briefings",
      ...(article.href === bidCostGuide.href ? ["2027", "cost of bidding", "bid cost calculator", "staff hours", "bid costs", "11,400"] : []),
      "procurement forecasting intelligence",
    ],
    searchableText: `${article.title} ${publicArticleSummary(article)} ${article.pillar}`,
  })),
];

function groupByPillar(items: Article[]) {
  const groups: Record<string, Article[]> = {};
  for (const p of pillarOrder) groups[p] = [];
  for (const a of items) {
    if (!groups[a.pillar]) groups[a.pillar] = [];
    groups[a.pillar].push(a);
  }
  return groups;
}

export default function ResourcesPage() {
  const grouped = groupByPillar(articles);
  const featuredArticles = featuredArticleHrefs
    .map((href) => articles.find((article) => article.href === href))
    .filter((article): article is Article => Boolean(article) && !libraryEntryPoints.some((item) => item.href === article?.href));
  const topicCollections = pillarOrder
    .map((pillar) => ({
      pillar,
      profile: pillarProfiles[pillar],
      articles: grouped[pillar] || [],
      id: pillar.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and"),
    }))
    .filter((collection) => collection.articles.length > 0);
  const resourceSchema = [
    buildCollectionPageSchema({
      name: "Public procurement guides and forecasts",
      description:
        "Learn how to spot upcoming public contracts, check who won last time and decide when to prepare a bid. Explore Civant’s guides and sector reports.",
      path: "/resources",
      items: [
        ...articles.map((article) => ({
          name: article.title,
          path: article.href,
          description: publicArticleSummary(article),
        })),
        ...forecastReports.map((report) => ({
          name: report.title,
          path: report.landingPath,
          description: report.metaDescription,
        })),
      ],
    }),
    buildBreadcrumbSchema([
      { name: "Home", item: "https://civant.eu" },
      { name: "Resources", item: "https://civant.eu/resources" },
    ]),
  ];

  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <div>
            <p className={s.label}>Civant resources</p>
            <h1 className={s.title}>What can you learn before a tender?</h1>
            <p className={s.lead}>
              Find out where to look for early signs of a purchase, how to check who won last time and when to start preparing a bid.
            </p>
            <div className={s.actions}>
              <a className={s.primary} href="#start-here">Browse guides</a>
              <Link className={s.link} href="/resources/reports">View reports <ArrowRight size={18} aria-hidden /></Link>
            </div>
          </div>
          <aside aria-label="Start here" className={s.picks}>
            <p className={s.label}>Start here</p>
            {libraryEntryPoints.map((entry) => (
              <Link key={entry.href} href={entry.href}>
                <Image className={s.mark} src={`/images/resources/guide-${entry.mark}.svg`} width={84} height={84} alt="" />
                <span><strong>{entry.title}</strong>{entry.body}</span>
                <ArrowRight size={21} aria-hidden />
              </Link>
            ))}
          </aside>
        </div>
      </section>

      <section id="start-here" className={s.library} aria-labelledby="topics-heading">
        <div className={s.wrap} id="complete-index">
          <div className={s.heading}>
            <div>
              <p className={s.label}>{articles.length} guides across {topicCollections.length} topics</p>
              <h2 className={s.title} id="topics-heading">Browse guides by topic</h2>
            </div>
            <ResourceLibrarySearch items={resourceSearchItems} />
          </div>
          <ResourceIndexAccordion
            collections={topicCollections.map(({ pillar, profile, articles: group, id }) => ({
              pillar,
              id,
              question: profile.question,
              description: profile.description,
              articles: group.map(({ href, title }) => ({ href, title })),
            }))}
          />
          <div className={s.featured}>
            <h3 className={s.label}>Essential guides</h3>
            {featuredArticles.map((article) => (
              <Link key={article.href} href={article.href}>
                <Image
                  className={s.mark}
                  src={article.href === "/resources/ireland-sme-public-procurement-gap"
                    ? "/images/resources/marks/enterprise.svg"
                    : "/images/resources/marks/supplier.svg"}
                  width={72} height={72} alt=""
                />
                {article.title}
                <ArrowRight size={18} aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={s.reports} aria-labelledby="reports-heading">
        <div className={s.wrap}>
          <div>
            <p className={s.label}>Sector reports</p>
            <h2 className={s.title} id="reports-heading">The Q4 2026 collection</h2>
            <p className={s.lead}>
              See how 41 education forecasts split across four countries and explore two planning guides from April 2026.
            </p>
            <Link href="/resources/reports" className={s.link}>Browse reports <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <div className={s.sectors}>
            {forecastReports.map((report) => {
              const photo = reportPhoto(report);
              return (
                <Link key={report.slug} href={report.landingPath}>
                  <SectorImage
                    src={photo.src}
                    alt=""
                    width={160}
                    height={96}
                    sizes="(max-width: 580px) 80px, 128px"
                    style={{ objectPosition: photo.position }}
                  />
                  {photo.label}
                  <ArrowRight size={19} aria-hidden />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className={s.product}>
        <div className={s.wrap}>
          <div>
            <p className={s.label}>Inside Civant</p>
            <h2 className={s.title}>See how a forecast works</h2>
            <p className={s.lead}>
              Civant uses past awards, contract dates and public notices to estimate when a buyer might tender again.
            </p>
            <Link href="/walkthrough/" className={s.primary}>{walkthroughCta}</Link>
          </div>
          <MiniWorkspace start="forecast-pipeline" layout="compact" />
          <nav aria-label="Using Civant" className={s.paths}>
            {resourcePathLinks.map((item) => (
              <Link className={s.link} key={item.href} href={item.href}>
                {item.cta} <ArrowRight size={17} aria-hidden />
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <div className={s.wrap}>
        <InsightsSignup />
      </div>
      <SchemaScript data={resourceSchema} />
    </div>
  );
}
