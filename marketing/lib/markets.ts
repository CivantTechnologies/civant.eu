import { CIVANT_SHORT_DEFINITION } from "./company";

export type MarketFaq = {
  question: string;
  answer: string;
};

export type Market = {
  slug: string;
  country: string;
  adjective: string;
  code: string;
  headline: string;
  description: string;
  metaDescription?: string;
  summary: string;
  buyersLabel: string;
  procurementSpend: {
    period: string;
    value: string;
    label: string;
    note: string;
    sourceLabel: string;
    sourceHref: string;
  };
  signalFocus: string[];
  useCases: string[];
  faqs: MarketFaq[];
};

const liveFaqSuffix =
  "You can check past awards and tender notices. The detail available for each buyer depends on what the source publishes.";

export const MARKETS: Market[] = [
  {
    slug: "ireland",
    country: "Ireland",
    adjective: "Irish",
    code: "IE",
    headline: "Public tenders in Ireland",
    description:
      "Find Irish public buyers on eTenders and TED. Check previous awards and see when similar contracts might return.",
    metaDescription:
      "Find Irish public buyers on eTenders and TED. Check previous awards and see when similar contracts might return.",
    summary:
      "Compare repeat purchases across Irish buyers before assigning time to an account.",
    buyersLabel: "Irish public-sector buyers",
    procurementSpend: {
      period: "2025 estimate",
      value: "€18.5bn",
      label: "Annual State procurement",
      note: "The Irish public expenditure minister estimated this annual cost for goods, services and works in June 2025.",
      sourceLabel: "Ireland’s 2025 Estimates, Vote 39",
      sourceHref: "https://data.oireachtas.ie/ie/oireachtas/committee/dail/34/select_committee_on_finance_public_expenditure_public_service_reform_and_digitalisation_and_taoiseach/submissions/2025/2025-06-25_opening-statement-1-jack-chambers-t-d-minister-for-public-expenditure-infrastructure-public-service-reform-and-digitalisation_en.pdf#page=9",
    },
    signalFocus: [
      "National and TED procurement records",
      "Past awards and contract dates",
      "Repeat buyers and purchases",
      "Suppliers that won previous contracts",
    ],
    useCases: [
      "Spot buyers purchasing similar services year after year.",
      "Check the previous scope against what you sell.",
      "Find the current supplier before a contract approaches its end.",
    ],
    faqs: [
      {
        question: "Does Civant cover public procurement in Ireland?",
        answer: `Yes. Ireland is live in Civant. ${liveFaqSuffix}`,
      },
      {
        question: "How is this different from Irish tender alerts?",
        answer:
          "An alert tells you when a notice appears. Past awards can reveal who bought similar services and when the contract is due to end.",
      },
      {
        question: "How can I build an Irish sales pipeline?",
        answer:
          "Look for buyers that purchased your type of product. Use past award dates to plan when to review those accounts with your team.",
      },
    ],
  },
  {
    slug: "united-kingdom",
    country: "United Kingdom",
    adjective: "UK",
    code: "UK",
    headline: "Public tenders in the UK",
    description:
      "Research UK buyers and past awards. Check framework dates before choosing where to focus.",
    metaDescription:
      "Research UK buyers and past awards. Check framework dates before choosing where to focus.",
    summary:
      "Use Find a Tender and Contracts Finder records to investigate previous suppliers and contract terms.",
    buyersLabel: "UK public-sector buyers",
    procurementSpend: {
      period: "2025/26",
      value: "£461bn",
      label: "Gross procurement spending",
      note: "This UK Treasury measure includes purchases by one public body from another. Only part of that spending goes to private suppliers.",
      sourceLabel: "House of Commons Library, July 2026",
      sourceHref: "https://commonslibrary.parliament.uk/research-briefings/cbp-9317/",
    },
    signalFocus: [
      "National procurement records and public notices",
      "Past awards and contract terms",
      "Repeat buyers and frameworks",
      "Early notices and public budgets",
    ],
    useCases: [
      "Check when a framework comes up for renewal.",
      "Find the suppliers that already serve your target accounts.",
      "Agree when your sales team should involve bid colleagues.",
    ],
    faqs: [
      {
        question: "Does Civant cover public procurement in the United Kingdom?",
        answer: `Yes. The United Kingdom is live in Civant. ${liveFaqSuffix}`,
      },
      {
        question: "Can Civant help with UK framework and renewal planning?",
        answer:
          "Yes. Look at previous framework awards and expected end dates, then confirm any extensions in the latest notices.",
      },
      {
        question: "How does Civant support UK market entry?",
        answer:
          "Check which buyers have used similar suppliers, which frameworks they buy through and how to qualify for the next round.",
      },
    ],
  },
  {
    slug: "spain",
    country: "Spain",
    adjective: "Spanish",
    code: "ES",
    headline: "Public tenders in Spain",
    description:
      "Compare Spanish buyers by region. Check previous award values, suppliers and signs of repeat demand.",
    metaDescription:
      "Compare Spanish buyers by region. Check previous award values, suppliers and signs of repeat demand.",
    summary:
      "Look at national and regional purchasing activity alongside published European notices.",
    buyersLabel: "Spanish public-sector buyers",
    procurementSpend: {
      period: "2024",
      value: "€113.1bn",
      label: "Advertised tender budgets",
      note: "The total covers 206,242 tenders across national, regional and local government. The final contract values can differ from these budgets.",
      sourceLabel: "OIReScon, 2025 report, figure 2",
      sourceHref: "https://www.hacienda.gob.es/rsc/oirescon/informe-anual-actuaciones/informe-anual-actuaciones-2025.pdf#page=46",
    },
    signalFocus: [
      "National and TED procurement records",
      "Awards and repeat buyers",
      "Contract start and end dates",
      "Budgets, grants and recruitment",
    ],
    useCases: [
      "Identify the regions that buy your services.",
      "Check which categories come up repeatedly.",
      "Compare the suppliers that competed and who won.",
    ],
    faqs: [
      {
        question: "Does Civant cover public procurement in Spain?",
        answer: `Yes. Spain is live in Civant. ${liveFaqSuffix}`,
      },
      {
        question: "Why check more than open tenders?",
        answer:
          "Spanish public buyers publish on different schedules. Checking past awards helps you plan research by region before the next notice.",
      },
      {
        question: "Can Civant support Spanish market expansion?",
        answer:
          "Yes. Identify buyers in your target regions, see how regularly they buy and check where an established supplier already operates.",
      },
    ],
  },
  {
    slug: "france",
    country: "France",
    adjective: "French",
    code: "FR",
    headline: "Public tenders in France",
    description:
      "Review French contract awards, see which suppliers won and track when buyers may return to market.",
    metaDescription:
      "Review French contract awards, see which suppliers won and track when buyers may return to market.",
    summary:
      "Compare past contracts across national buyers, local authorities and hospitals.",
    buyersLabel: "French public-sector buyers",
    procurementSpend: {
      period: "2024",
      value: "€233.3bn",
      label: "Recorded contract value",
      note: "The French procurement observatory recorded 223,383 public contracts signed in 2024.",
      sourceLabel: "OECP, 2024 census, page 6",
      sourceHref: "https://www.economie.gouv.fr/files/files/directions_services/daj/media-document/Recensement2024-0326DEF.pdf#page=6",
    },
    signalFocus: [
      "National and TED procurement records",
      "Award and buyer history",
      "Framework and renewal dates",
      "Suppliers and early public notices",
    ],
    useCases: [
      "Check expiry dates for contracts in your sector.",
      "Find out which suppliers already serve a buyer.",
      "Compare previous requirements with the work your team can deliver.",
    ],
    faqs: [
      {
        question: "Does Civant cover public procurement in France?",
        answer: `Yes. France is live in Civant. ${liveFaqSuffix}`,
      },
      {
        question: "How does Civant help with French public-sector planning?",
        answer:
          "Use contract dates and repeat purchases to decide which accounts to review before approaching a new region or sector.",
      },
      {
        question: "Does AI predict French tenders?",
        answer:
          `No. ${CIVANT_SHORT_DEFINITION} The model uses procurement records to estimate timing. AI helps your team interpret the tender documents.`,
      },
    ],
  },
  {
    slug: "italy",
    country: "Italy",
    adjective: "Italian",
    code: "IT",
    headline: "Public tenders in Italy",
    description:
      "See what Italian buyers purchased, how the contracts were structured and when they might buy again.",
    metaDescription:
      "See what Italian buyers purchased, how the contracts were structured and when they might buy again.",
    summary:
      "Review national and European records together to check dates, winners and repeat purchases.",
    buyersLabel: "Italian public-sector buyers",
    procurementSpend: {
      period: "2025",
      value: "€309.7bn",
      label: "Tender value from €40,000",
      note: "ANAC counts procurement procedures worth at least €40,000 in both ordinary and special sectors. The figure uses the tender’s starting value.",
      sourceLabel: "ANAC, 2026 report, figure 7.1",
      sourceHref: "https://www.anticorruzione.it/documents/91439/393633199/Anac%2B-%2BRelazione%2Bannuale%2B2026%2Bsu%2Battivit%C3%A0%2B2025.pdf/165c4f77-a913-1fde-ff23-887cbcee3095?t=1776845818213#page=171",
    },
    signalFocus: [
      "National and TED procurement records",
      "Past awards and contract dates",
      "Repeat purchases by category",
      "Suppliers and early public notices",
    ],
    useCases: [
      "Find buyers who regularly purchase your type of service.",
      "Compare the previous award with the latest tender requirements.",
      "Plan when to involve Italian delivery partners.",
    ],
    faqs: [
      {
        question: "Does Civant cover public procurement in Italy?",
        answer: `Yes. Italy is live in Civant. ${liveFaqSuffix}`,
      },
      {
        question: "What signals does Civant track for Italy?",
        answer:
          "Check national and TED notices, previous winners and public announcements linked to the buyer.",
      },
      {
        question: "How can Italian procurement intelligence improve bid planning?",
        answer:
          "Compare the last contract term with earlier award dates. Use that timeline to decide when to involve a local partner.",
      },
    ],
  },
  {
    slug: "finland",
    country: "Finland",
    adjective: "Finnish",
    code: "FI",
    headline: "Public tenders in Finland",
    description:
      "Explore Finnish public contracts using Hilma and TED records. Check past purchases and likely renewal dates.",
    metaDescription:
      "Explore Finnish public contracts using Hilma and TED records. Check past purchases and likely renewal dates.",
    summary:
      "Look at previous purchases in areas such as education, software and services before planning a move into Finland.",
    buyersLabel: "Finnish public-sector buyers",
    procurementSpend: {
      period: "2026 estimate",
      value: "€38bn",
      label: "Annual public procurement",
      note: "The Finnish government published this annual estimate in June 2026. Individual buyers’ past awards give a closer view of demand for your category.",
      sourceLabel: "Finnish Government, June 2026",
      sourceHref: "https://valtioneuvosto.fi/en/-/1410877/new-public-procurement-act-enters-into-force-competition-in-public-procurement-to-increase",
    },
    signalFocus: [
      "National and TED procurement records",
      "Buyers and renewal dates",
      "Competing suppliers and winners",
      "Education budgets and recruitment",
    ],
    useCases: [
      "Research previous technology purchases by education buyers.",
      "Check which suppliers secured similar contracts.",
      "Review local delivery requirements with your team.",
    ],
    faqs: [
      {
        question: "Does Civant cover public procurement in Finland?",
        answer: `Yes. Finland is live in Civant. ${liveFaqSuffix}`,
      },
      {
        question: "How can I research Finnish education buyers?",
        answer:
          "Look for contracts covering your product or service. Compare the purchasing dates and suppliers across buyers to see which accounts to follow.",
      },
      {
        question: "How can we compare Finland with another market?",
        answer:
          "Choose the same category in both countries. Check the mix of buyers and compare contract terms before assigning time to either market.",
      },
    ],
  },
  {
    slug: "belgium",
    country: "Belgium",
    adjective: "Belgian",
    code: "BE",
    headline: "Public tenders in Belgium",
    description:
      "Compare Belgian public purchases across regions. Find past suppliers and see which contracts may come up again.",
    metaDescription:
      "Compare Belgian public purchases across regions. Find past suppliers and see which contracts may come up again.",
    summary:
      "Track national and regional buyers alongside the records they publish at European level.",
    buyersLabel: "Belgian public-sector buyers",
    procurementSpend: {
      period: "2026 estimate",
      value: "€90–100bn",
      label: "Annual public procurement",
      note: "Belgium’s economy minister estimated annual orders at roughly 15% to 17% of GDP in December 2026. This is a range across the public sector.",
      sourceLabel: "Belgian economy minister, December 2026",
      sourceHref: "https://clarinval.belgium.be/fr/actualites/david-clarinval-rend-les-marches-publics-plus-attractifs",
    },
    signalFocus: [
      "National, regional, and TED procurement records",
      "Repeat buyers and purchases",
      "Contracts and framework dates",
      "Policy decisions, grants and budgets",
    ],
    useCases: [
      "Group target accounts by region.",
      "Check which contracts cover multiple sites.",
      "Compare delivery requirements with your cross-border capacity.",
    ],
    faqs: [
      {
        question: "Does Civant cover public procurement in Belgium?",
        answer: `Yes. Belgium is live in Civant. ${liveFaqSuffix}`,
      },
      {
        question: "What does Civant track for Belgium?",
        answer:
          "Look for awards and notices from national and regional buyers. Check how often they buy and which suppliers won previous contracts.",
      },
      {
        question: "Can I plan cross-border work?",
        answer:
          "Yes. Review the locations and requirements listed in past notices. Compare them with your delivery capacity and identify where you may need local partners.",
      },
    ],
  },
  {
    slug: "germany",
    country: "Germany",
    adjective: "German",
    code: "DE",
    headline: "Public tenders in Germany",
    description:
      "Explore published German contracts and awards. See which federal, state and local buyers purchase what you sell.",
    metaDescription:
      "Explore published German contracts and awards. See which federal, state and local buyers purchase what you sell.",
    summary:
      "Use the available records to research individual buyers. The volume of notices and forecasts varies by source and category.",
    buyersLabel: "German public-sector buyers",
    procurementSpend: {
      period: "2024",
      value: "€135.2bn",
      label: "Recorded contract value",
      note: "Germany’s Federal Statistical Office recorded 199,334 public contracts awarded in 2024 across federal, state and local government.",
      sourceLabel: "Destatis, procurement statistics",
      sourceHref: "https://www.destatis.de/EN/Themes/Government/Public-Finance/Public-procurement/_node.html",
    },
    signalFocus: [
      "National and TED procurement records",
      "Buyer types and categories",
      "Contract terms and renewal dates",
      "Supplier activity and public budgets",
    ],
    useCases: [
      "Narrow your search to the buyer types you can serve.",
      "Check the term of the most recent contract.",
      "Bring in delivery partners before a new tender appears.",
    ],
    faqs: [
      {
        question: "Does Civant cover public procurement in Germany?",
        answer: `Yes. Germany is live in Civant. ${liveFaqSuffix}`,
      },
      {
        question: "How do I narrow down my search?",
        answer:
          "Start with a type of buyer and a specific category. Check which contracts appear in the published records and where buyers have purchased repeatedly.",
      },
      {
        question: "Can I use Civant to assess the German market?",
        answer:
          "Yes. Compare buyers, previous suppliers and contract scope across regions. Some contracts may lack enough history for a forecast.",
      },
    ],
  },
];

export const LIVE_MARKETS = MARKETS;

function formatCountryList(countries: string[]) {
  if (countries.length < 2) {
    return countries[0] || "";
  }

  if (countries.length === 2) {
    return `${countries[0]} and ${countries[1]}`;
  }

  return `${countries.slice(0, -1).join(", ")}, and ${countries.at(-1)}`;
}

export const LIVE_MARKET_COUNTRIES = LIVE_MARKETS.map((market) => market.country);
export const LIVE_MARKET_LIST = formatCountryList(
  LIVE_MARKET_COUNTRIES.map(country => country === "United Kingdom" ? "the United Kingdom" : country),
);

export function getMarketBySlug(slug: string) {
  return MARKETS.find((market) => market.slug === slug);
}
