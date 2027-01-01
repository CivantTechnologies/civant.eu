import { FOUNDER_LINKEDIN_URL } from "./brand";

export const CIVANT_OFFICE_ADDRESS = {
  streetLines: [
    "Unit 26, Regional Development Centre (RDC)",
    "Dundalk Institute of Technology (DkIT)",
    "Dublin Road",
  ],
  locality: "Dundalk",
  region: "Co. Louth",
  postalCode: "A91 K584",
  country: "Ireland",
  countryCode: "IE",
} as const;

export const CIVANT_OFFICE_ADDRESS_LINES = [
  ...CIVANT_OFFICE_ADDRESS.streetLines,
  `${CIVANT_OFFICE_ADDRESS.locality}, ${CIVANT_OFFICE_ADDRESS.region}`,
  `${CIVANT_OFFICE_ADDRESS.postalCode}, ${CIVANT_OFFICE_ADDRESS.country}`,
];

// RDC venue pin, verified in Google Maps on 2026-10-13.
const CIVANT_OFFICE_COORDINATES = "53.9854477,-6.3944895";
const officeMapDestination = encodeURIComponent(CIVANT_OFFICE_COORDINATES);

export const CIVANT_OFFICE_MAP_LINKS = [
  {
    name: "Google Maps",
    href: `https://www.google.com/maps/dir/?api=1&destination=${officeMapDestination}`,
  },
  {
    name: "Apple Maps",
    href: `https://maps.apple.com/directions?destination=${officeMapDestination}&mode=driving`,
  },
  {
    name: "Waze",
    href: `https://www.waze.com/ul?ll=${officeMapDestination}&navigate=yes`,
  },
] as const;

export const CIVANT_SHORT_DEFINITION =
  "Civant helps sales and bid teams spot public contracts that may come up for renewal.";

export const CIVANT_DEFINITION =
  `${CIVANT_SHORT_DEFINITION} See what buyers purchased, who won and when they might buy again.`;

export const founder = {
  name: "David Manrique",
  role: "Founder & CEO, Civant",
  profilePath: "/team/david-manrique",
  profileHref: FOUNDER_LINKEDIN_URL,
  experience:
    "David has worked in sales and partnerships across software, education technology and European public-sector markets.",
};

export const whatCivantIs = [
  CIVANT_SHORT_DEFINITION,
  "We bring together EU and national procurement notices, contract awards and other public records.",
  "Research past purchases, contract terms and suppliers in one place.",
  "AI helps you read the documents and check whether an opportunity fits your business.",
];

export const whatCivantIsNot = [
  "AI assists with research. The forecasting model calculates the scores.",
  "We use public information. Buyers keep control of unpublished plans.",
  "Public buyers issue tenders, set the rules and choose suppliers independently.",
  "Timing can change and a buyer may decide against a new tender.",
  "Your team decides where to invest time and whether to bid.",
];

export const companyWhyPoints = [
  {
    title: "Time to prepare",
    body: "Smaller suppliers can spot potential renewals and find partners before the deadline looms.",
  },
  {
    title: "A shared view",
    body: "Sales and bid teams can discuss the same contract history and likely timings.",
  },
  {
    title: "Past awards",
    body: "See who supplied a buyer and what the contract covered.",
  },
  {
    title: "A better fit",
    body: "Compare the buyer’s previous requirements with the work your team can deliver.",
  },
];

export const advisors = [
  {
    name: "Jean-Marie Cognet",
    role: "Co-founder & CEO, UbiCast",
    advice: "Company management and sales strategy",
    context:
      "VP Higher Education at EdTech France, with deep European EdTech and public-sector market experience.",
    profileHref: "https://www.linkedin.com/in/jmcognet/",
    profileLabel: "View Jean-Marie on LinkedIn",
    visible: true,
  },
  {
    name: "Florent Thiery",
    role: "Product, OVHcloud; former CTO, UbiCast",
    advice: "Technical scale and product infrastructure",
    context: "Technical and infrastructure guidance for European SaaS scale-up decisions.",
    profileHref: "https://www.linkedin.com/in/fthiery/",
    profileLabel: "View Florent on LinkedIn",
    visible: true,
  },
  {
    name: "Anita van der Laan",
    role: "CFO / Director, Hanzevast; former Tax Manager, Deloitte",
    advice: "Financial operations & regulation",
    context: "Scale-up, finance, and category-expansion perspective from regulated operating environments.",
    profileHref: "https://www.linkedin.com/in/anita-van-der-laan-40450218/",
    profileLabel: "View Anita on LinkedIn",
    visible: true,
  },
  {
    name: "Jukka Sormunen",
    role: "RDI Director, Mobie",
    advice: "GTM strategy & partnerships",
    context:
      "Education-market, Nordic expansion, and public-sector learning technology perspective.",
    profileHref: "https://www.linkedin.com/in/jukkasormunen/",
    profileLabel: "View Jukka on LinkedIn",
    visible: true,
  },
];
