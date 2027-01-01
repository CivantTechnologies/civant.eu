import { sectorPhotos } from "./sectorPhotography";

export type ReportSection = {
  title: string;
  body: string[];
};

export type ReportDefinition = {
  slug: string;
  title: string;
  eyebrow: string;
  datePublished: string;
  snapshotDate: string;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  landingPath: string;
  fileName: string;
  subtitle: string;
  summary: string;
  landingIntro: string;
  audience: string[];
  visibleSignals: string[];
  visibleActions: string[];
  reportIncludes: string[];
  supportItems: string[];
  sections: ReportSection[];
};

export const REPORTS: ReportDefinition[] = [
  {
    slug: "education-procurement-outlook-q4-2026",
    title: "Education Procurement Outlook Q4 2026",
    eyebrow: "Forecast Report",
    datePublished: "2026-04-23T00:00:00+00:00",
    snapshotDate: "23 April 2026",
    image: sectorPhotos.education.src,
    imageAlt: sectorPhotos.education.alt,
    metaTitle: "Education Procurement Outlook Q4 2026 | Civant",
    metaDescription:
      "See how 41 education forecasts in Civant’s 23 April 2026 archive were distributed across four countries, with a follow-up on one UK buyer.",
    landingPath: "/resources/education-procurement-outlook-q4-2026",
    fileName: "civant-education-procurement-outlook-q4-2026.html",
    subtitle:
      "Where did Civant expect education tenders in Q4 2026?",
    summary:
      "Compare 41 forecasts from April 2026 across four countries. Follow one UK buyer from the original forecast to a published notice.",
    landingIntro:
      "Italy accounted for 25 of the 41 education forecasts in this archive. See the country breakdown and what happened when one UK buyer later published a tender.",
    audience: [
      "Sales teams researching public education buyers",
      "Bid teams reviewing how to use a forecast",
    ],
    visibleSignals: [
      "The 23 April 2026 archive recorded 41 education forecasts rated high confidence for Q4 2026.",
      "Italy accounted for 25 forecasts, France for 8, the United Kingdom for 7 and Ireland for 1.",
      "The counts describe the forecasts in this archive. They do not measure market size, awards or accuracy.",
    ],
    visibleActions: [
      "Look for a buyer whose past purchases match the service you sell.",
      "Check the scope, term and extension options in the original award.",
      "Agree what evidence would justify setting aside time for a bid.",
    ],
    reportIncludes: [
      "The country breakdown of 41 archived forecasts",
      "An excerpt from the original UK forecast",
      "What the November notice confirmed",
      "Questions for your next bid review",
    ],
    supportItems: [
      "For sales and bid teams in education",
      "Forecast snapshot dated 23 April 2026",
      "Updated with a UK notice published in November",
    ],
    sections: [{
      title: "From the original UK forecast",
      body: [
        "The United Kingdom adds a smaller set of university opportunities, including the University of the West of England, Birmingham City University, the University of Essex, the University of Sussex, and the University of Salford.",
      ],
    }],
  },
  {
    slug: "healthcare-procurement-outlook-q4-2026",
    title: "Healthcare Procurement Outlook Q4 2026",
    eyebrow: "Sector planning guide",
    datePublished: "2026-04-23T00:00:00+00:00",
    snapshotDate: "23 April 2026",
    image: sectorPhotos.healthcare.src,
    imageAlt: sectorPhotos.healthcare.alt,
    metaTitle: "Healthcare Procurement Outlook Q4 2026 | Civant",
    metaDescription:
      "Review the Q4 2026 healthcare planning guide on framework access, past award values and repeat suppliers.",
    landingPath: "/resources/healthcare-procurement-outlook-q4-2026",
    fileName: "civant-healthcare-procurement-outlook-q4-2026.html",
    subtitle:
      "Where should a healthcare supplier start?",
    summary:
      "Separate equipment, digital health, estates and support contracts. Learn which award records to look up and how to assess the role of a framework.",
    landingIntro:
      "Separate equipment, digital health, estates and support contracts. Learn which award records to look up and how to assess the role of a framework. This guide explains the process. It contains no country forecasts or lists of awards.",
    audience: [
      "Bid teams preparing for healthcare-sector opportunities",
      "Commercial leaders deciding where to focus near-term healthcare effort",
      "B2G sales teams planning earlier engagement with hospitals, health systems, and procurement bodies",
    ],
    visibleSignals: [
      "Frameworks that may limit access to a contract",
      "Previous awards for similar equipment or services",
      "A gap between typical contract values and the largest awards",
      "Suppliers that keep winning similar work",
    ],
    visibleActions: [
      "Separate medtech, digital health, facilities, and support-service demand before deciding which accounts deserve attention",
      "Use historic benchmark context to frame realistic deal sizes and resourcing assumptions early",
      "Treat incumbent-heavy healthcare categories as sharper qualification decisions, not automatic pursuits",
    ],
    reportIncludes: [
      "How to distinguish equipment purchases from service contracts",
      "When median award values help you plan",
      "What repeat suppliers tell you about competition",
      "Questions to ask before committing to a bid",
    ],
    supportItems: [
      "For sales and bid teams in healthcare",
      "Guide dated 23 April 2026",
      "See individual buyer records in Civant",
    ],
    sections: [],
  },
  {
    slug: "public-construction-procurement-outlook-q4-2026",
    title: "Public Construction Procurement Outlook Q4 2026",
    eyebrow: "Sector planning guide",
    datePublished: "2026-04-23T00:00:00+00:00",
    snapshotDate: "23 April 2026",
    image: sectorPhotos.construction.src,
    imageAlt: sectorPhotos.construction.alt,
    metaTitle: "Public Construction Procurement Outlook Q4 2026 | Civant",
    metaDescription:
      "Review the Q4 2026 public construction planning guide on early project signals, contract size and partner selection.",
    landingPath: "/resources/public-construction-procurement-outlook-q4-2026",
    fileName: "civant-public-construction-procurement-outlook-q4-2026.html",
    subtitle:
      "What makes a public works project worth tracking?",
    summary:
      "Look for early planning signals, compare similar projects and decide when to involve a delivery partner.",
    landingIntro:
      "Look for early planning signals, compare similar projects and decide when to involve a delivery partner. This guide explains the process. It contains no country forecasts or lists of awards.",
    audience: [
      "Construction bid teams and commercial leaders planning Q4 public-sector effort",
      "B2G sales teams working around capital programmes and infrastructure demand",
      "Partners assessing where qualification and consortium strategy matter most",
    ],
    visibleSignals: [
      "Early planning activity tied to a specific project",
      "Recurring works or maintenance contracts",
      "Frameworks that govern access to the project",
      "A history of contracts awarded to the same firms",
    ],
    visibleActions: [
      "Split civils, estates, specialist works, and project services before deciding where to commit bid effort",
      "Use value context to separate flagship pursuits from repeatable mid-market opportunities",
      "Treat incumbent pressure and partner requirements as early qualification questions, not late-stage surprises",
    ],
    reportIncludes: [
      "Where to look for signs of planned work",
      "How to compare large projects with routine works",
      "How framework access affects your options",
      "What to check before you bid or choose a partner",
    ],
    supportItems: [
      "For sales and bid teams in construction",
      "Guide dated 23 April 2026",
      "See individual buyer records in Civant",
    ],
    sections: [],
  },
];

export function getReportBySlug(slug: string) {
  return REPORTS.find((report) => report.slug === slug);
}

export function getAllReports() {
  return REPORTS;
}
