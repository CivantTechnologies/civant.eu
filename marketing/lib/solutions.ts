import { MARKET_COVERAGE_SNAPSHOT } from "./siteFacts";
import { LIVE_MARKET_LIST } from "./markets";
import { CIVANT_SHORT_DEFINITION } from "./company";

export type SolutionFaq = {
  question: string;
  answer: string;
};

export type SolutionPage = {
  slug: string;
  title: string;
  metaTitle?: string;
  eyebrow: string;
  headline: string;
  description: string;
  metaDescription?: string;
  definition: string;
  primaryAudience: string;
  problem: string;
  civantApproach: string;
  differentiator: string;
  proofPoint: string;
  useCases: string[];
  signals: string[];
  faqs: SolutionFaq[];
};

export const SOLUTIONS: SolutionPage[] = [
  {
    slug: "procurement-intelligence-software",
    title: "Procurement Intelligence Software",
    metaTitle: "Procurement Intelligence Software | Civant",
    eyebrow: "Solution / Procurement Intelligence Software",
    headline: "Find repeat buyers.",
    description:
      `${CIVANT_SHORT_DEFINITION} Start with what each buyer bought, who supplied it and when the contract ends.`,
    metaDescription:
      "Research public contracts, check who won and identify likely renewals across eight European markets.",
    definition:
      "Procurement intelligence software brings together public notices and contract awards. You can compare past purchases and check when a buyer might need a supplier again.",
    primaryAudience:
      "For small businesses, bid managers and sales teams selling to public buyers across Europe.",
    problem:
      "If the published notice is your first look at a contract, you may have days to check eligibility, find partners and agree a price.",
    civantApproach:
      "Find previous purchases by category. Open an award to research the buyer and supplier, then check for signs of a renewal.",
    differentiator:
      "The forecast draws on public records. AI helps your team work through the specification and judge whether you can deliver.",
    proofPoint:
      `Civant covers ${LIVE_MARKET_LIST}. Coverage last reviewed on ${MARKET_COVERAGE_SNAPSHOT.dateLabel}.`,
    useCases: [
      "Build a list of buyers that purchase repeatedly.",
      "Review the work involved before blocking time for a bid.",
      "Track which suppliers win in your category and country.",
    ],
    signals: [
      "Tender and award history",
      "Contract dates and renewals",
      "Repeat purchases by category",
      "Previous suppliers",
      "Early notices and budgets",
    ],
    faqs: [
      {
        question: "What is procurement intelligence software?",
        answer:
          "It helps you search past tenders, see who won and compare contract dates to spot repeat demand.",
      },
      {
        question: "How is Civant different from tender alert software?",
        answer:
          "Alerts tell you when a notice appears. Past purchases help you decide which buyers to follow before their next tender.",
      },
      {
        question: "Which parts use AI?",
        answer:
          "AI helps interpret specifications and assess fit. Separate forecasting rules estimate tender timing from public evidence.",
      },
    ],
  },
  {
    slug: "tender-prediction-software",
    title: "Tender Forecasting Software",
    metaTitle: "Tender Forecasting Software | Civant",
    eyebrow: "Solution / Tender Forecasting Software",
    headline: "Spot renewals early.",
    description:
      "Find past awards, check contract terms and plan for a possible renewal before the next notice appears.",
    metaDescription:
      "See how previous awards, contract dates and repeat purchases help suppliers estimate when a buyer may tender again.",
    definition:
      "A tender forecast estimates a period when a buyer may advertise a contract. The estimate depends on the records available for the buyer and category.",
    primaryAudience:
      "For teams that need time to check delivery capacity, partners or specialist requirements.",
    problem:
      "A short deadline can leave little time to find the right people and agree who will do the work.",
    civantApproach:
      "We combine award dates and contract terms with the buyer’s buying patterns and relevant public announcements.",
    differentiator:
      "The timing model follows fixed rules. AI helps you review the opportunity and cannot override the score.",
    proofPoint:
      "We record the forecast and compare it with later tender notices to check how well the timing matched.",
    useCases: [
      "Find contracts approaching their expected end.",
      "Check whether a buyer has published a market consultation.",
      "Agree when sales, bid and delivery teams should review the account.",
    ],
    signals: [
      "Contract end dates and extensions",
      "Repeat purchases",
      "Suppliers and contract awards",
      "Prior information notices",
      "Public budgets and grants",
    ],
    faqs: [
      {
        question: "Can software really forecast tenders?",
        answer:
          "Yes, where enough records exist to identify a pattern. Treat the dates as an estimate. A buyer may extend an existing contract or change its plans.",
      },
      {
        question: "What data does Civant use for tender forecasting?",
        answer:
          "Civant checks notices, award dates, contract terms and repeat buying patterns. Verified budgets, grants and early notices can support the estimate.",
      },
      {
        question: "Who benefits from tender forecasting?",
        answer:
          "Sales teams can plan accounts. Bid managers and partners can check whether they have the right people available.",
      },
    ],
  },
  {
    slug: "eu-tender-monitoring",
    title: "EU Tender Monitoring",
    metaTitle: "EU Tender Monitoring | Civant",
    eyebrow: "Solution / EU Tender Monitoring",
    headline: "Search tenders across Europe.",
    description:
      "Track public contracts across Europe using TED and national notices, past awards and contract renewal dates.",
    metaDescription:
      "Search TED and national notices across eight markets, then review earlier awards and contract dates.",
    definition:
      "EU tender monitoring brings public notices into one search. Past awards show which buyers have purchased similar services and which suppliers won.",
    primaryAudience:
      "For teams comparing opportunities across European markets.",
    problem:
      "National portals publish on different schedules. A search on a single portal may miss purchases in another region or country.",
    civantApproach:
      "Use the same filters to compare awards and notices across countries. Check the original source for the buyer’s terms.",
    differentiator:
      `Civant covers ${LIVE_MARKET_LIST}. Coverage last reviewed on ${MARKET_COVERAGE_SNAPSHOT.dateLabel}.`,
    proofPoint:
      "Compare contract dates and previous awards across markets to see when each buyer is likely to buy again.",
    useCases: [
      "Compare procurement activity across live European markets.",
      "Find buyers who have awarded similar contracts in another country.",
      "Check likely renewal dates before entering a new market.",
    ],
    signals: [
      "National notices and TED",
      "Award outcomes and contract history",
      "Repeat purchases by category",
      "Local budgets and announcements",
      "Contract end dates and extension options",
    ],
    faqs: [
      {
        question: "Which markets can I search?",
        answer:
          `Civant covers ${LIVE_MARKET_LIST}. Coverage last reviewed on ${MARKET_COVERAGE_SNAPSHOT.dateLabel}.`,
      },
      {
        question: "What can I see beyond the notices?",
        answer:
          "Look for repeat purchases, previous suppliers and contract end dates. Together, these help you plan which accounts to research next.",
      },
      {
        question: "Does Civant use TED?",
        answer:
          "Yes. Civant uses Tenders Electronic Daily (TED) alongside national sources. The records available vary by country.",
      },
    ],
  },
  {
    slug: "public-procurement-intelligence",
    title: "Public Procurement Intelligence",
    metaTitle: "Public Procurement Intelligence | Civant",
    eyebrow: "Solution / Public Procurement Intelligence",
    headline: "Which tenders deserve your time?",
    description:
      "Check what a buyer purchased last time and what it took to deliver. Compare those requirements with your team’s strengths.",
    metaDescription:
      "Review public buyers, earlier awards and competition before you commit time to a bid.",
    definition:
      "Public procurement intelligence lets you compare tenders and awards to see where public buyers have spent money and how regularly they buy.",
    primaryAudience:
      "For commercial leaders, bid managers and partners deciding where to compete.",
    problem:
      "A tender can match your product but require more sites, experience or local support than your team can provide.",
    civantApproach:
      "Check previous contract terms, who delivered the work and whether a buyer purchases the same service repeatedly.",
    differentiator:
      "Compare the evidence with your own costs and available staff. Your team decides whether to pursue the work.",
    proofPoint:
      "A shared view of past contracts gives sales and bid teams the same starting point for a review.",
    useCases: [
      "Review the previous supplier before committing to a bid.",
      "Plan account reviews around possible renewals.",
      "Brief colleagues on changes in public spending.",
    ],
    signals: [
      "Repeat purchases",
      "Supplier participation and competition levels",
      "Framework and contract dates",
      "Budgets, grants and hiring",
      "AI document review",
    ],
    faqs: [
      {
        question: "What is public procurement intelligence?",
        answer:
          "It combines information about purchases, suppliers and contract terms to help teams decide where to look for work.",
      },
      {
        question: "How does public procurement intelligence improve bid/no-bid decisions?",
        answer:
          "You can check past requirements, competition and timing against your team’s ability to deliver before committing staff time.",
      },
      {
        question: "Where does AI fit in Civant?",
        answer:
          "AI helps you review scope and fit. The forecast comes from a separate model using public procurement records.",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string) {
  return SOLUTIONS.find((solution) => solution.slug === slug);
}
