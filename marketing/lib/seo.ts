import { standardPlans } from "../app/pricing/cost";
import type { Metadata } from "next";
import {
  CIVANT_LEGAL_NAME,
  FOUNDER_LINKEDIN_URL,
  FOUNDER_NAME,
} from "./brand";
import { CIVANT_DEFINITION, CIVANT_OFFICE_ADDRESS, founder } from "./company";
import { getResourceSeoOverride } from "./resourceSeo";

export const SITE_NAME = "Civant";
export const SITE_URL = "https://civant.eu";
export const DEFAULT_OG_IMAGE = "/og-civant.png";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const featureCovers = new Map([
  ["/january-head-start", "/images/social/january.png"],
  ["/team", "/images/social/team.png"],
  ["/team/david-manrique", "/images/social/founder.png"],
  ["/press", "/images/social/press.png"],
  ["/press/seedcorn-regional-finalist-2026", "/images/social/seedcorn.png"],
  ["/contact", "/images/social/contact.png"],
  ["/walkthrough", "/images/social/walkthrough.png"],
  ["/validation", "/images/social/validation.png"],
  ["/understanding-civant", "/images/social/understanding.png"],
  ["/markets/ireland", "/images/social/ireland.png"],
  ["/markets/belgium", "/images/social/belgium.png"],
  ["/markets/united-kingdom", "/images/social/united-kingdom.png"],
  ["/markets/france", "/images/social/france.png"],
  ["/markets/finland", "/images/social/finland.png"],
  ["/markets/germany", "/images/social/germany.png"],
  ["/markets/italy", "/images/social/italy.png"],
  ["/markets/spain", "/images/social/spain.png"],
  ["/solutions/public-procurement-intelligence", "/images/social/public-procurement-intelligence.png"],
  ["/solutions/eu-tender-monitoring", "/images/social/eu-tender-monitoring.png"],
  ["/solutions/procurement-intelligence-software", "/images/social/procurement-intelligence-software.png"],
  ["/solutions/tender-prediction-software", "/images/social/tender-prediction-software.png"],
]);
function editorialCover(path: string) {
  const cleanPath = path.replace(/\/$/, "");
  if (featureCovers.has(cleanPath)) return featureCovers.get(cleanPath);
  if (cleanPath === "/resources") return "/images/resources/share/index.png";
  if (/^\/resources\/[a-z0-9-]+$/.test(cleanPath)) {
    return `/images/resources/share/${cleanPath.slice("/resources/".length)}.png`;
  }
}

function shareDimensions(image: string) {
  return image === DEFAULT_OG_IMAGE || image.startsWith("/images/resources/share/") || image.startsWith("/images/social/")
    ? { width: 1200, height: 630 }
    : {};
}

const BRAND_TITLE_SUFFIX = "| Civant";

type MetadataArgs = {
  title: string;
  description: string;
  path: string;
  image?: string;
  index?: boolean;
};

type ArticleMetadataArgs = MetadataArgs & {
  datePublished: string;
  dateModified?: string;
};

type ArticleSchemaArgs = {
  byline?: "Civant";
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  citations?: Array<{
    label: string;
    href: string;
  }>;
};

type FaqItem = {
  question: string;
  answer: string;
};

type BreadcrumbItem = {
  name: string;
  item: string;
};

type CollectionSchemaItem = {
  name: string;
  path: string;
  description?: string;
};

type CollectionPageSchemaArgs = {
  name: string;
  description: string;
  path: string;
  items: CollectionSchemaItem[];
};

type ServiceSchemaArgs = {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string | string[];
  audience?: string;
};

function normalizeTitle(title: string) {
  return title
    .replace(/\s*\|\s*Civant(?:\s*\|\s*Civant)+$/i, BRAND_TITLE_SUFFIX)
    .trim();
}

function titleIncludesBrand(title: string) {
  return /\bCivant\b/i.test(title);
}

function buildMetadataTitle(title: string) {
  const normalizedTitle = normalizeTitle(title);

  if (titleIncludesBrand(normalizedTitle)) {
    return normalizedTitle;
  }

  return `${normalizedTitle} ${BRAND_TITLE_SUFFIX}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = editorialCover(path) ?? DEFAULT_OG_IMAGE,
  index = true,
}: MetadataArgs): Metadata {
  const metadataTitle = buildMetadataTitle(title);

  return {
    title: {
      absolute: metadataTitle,
    },
    description,
    alternates: {
      canonical: path,
    },
    robots: {
      index,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
    openGraph: {
      title: metadataTitle,
      description,
      type: "website",
      url: path,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          alt: `${metadataTitle} preview`,
          ...shareDimensions(image),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metadataTitle,
      description,
      images: [{ url: image, alt: `${metadataTitle} preview` }],
    },
  };
}

export function buildArticleMetadata({
  title,
  description,
  path,
  datePublished,
  dateModified,
  image = editorialCover(path) ?? DEFAULT_OG_IMAGE,
  index = true,
}: ArticleMetadataArgs): Metadata {
  const override = getResourceSeoOverride(path);
  const metadataDescription = override?.description ?? description;
  const metadataTitle = buildMetadataTitle(override?.title ?? title);

  return {
    title: {
      absolute: metadataTitle,
    },
    description: metadataDescription,
    alternates: {
      canonical: path,
    },
    robots: {
      index,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
    openGraph: {
      title: metadataTitle,
      description: metadataDescription,
      type: "article",
      url: path,
      siteName: SITE_NAME,
      publishedTime: datePublished,
      modifiedTime: dateModified || datePublished,
      images: [
        {
          url: image,
          alt: `${metadataTitle} preview`,
          ...shareDimensions(image),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metadataTitle,
      description: metadataDescription,
      images: [{ url: image, alt: `${metadataTitle} preview` }],
    },
  };
}

export function buildArticleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
  image = editorialCover(path) ?? DEFAULT_OG_IMAGE,
  citations = [],
  byline,
}: ArticleSchemaArgs) {
  const articleUrl = `${SITE_URL}${path}`;
  const updatedAt = dateModified || datePublished;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      url: articleUrl,
      mainEntityOfPage: articleUrl,
      datePublished,
      dateModified: updatedAt,
      inLanguage: "en",
      author: byline ? {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: byline,
        url: SITE_URL,
      } : {
        "@type": "Person",
        name: FOUNDER_NAME,
        url: `${SITE_URL}${founder.profilePath}`,
        sameAs: [FOUNDER_LINKEDIN_URL],
        worksFor: {
          "@id": ORGANIZATION_ID,
        },
      },
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}${image}`,
        ...shareDimensions(image),
      },
      ...(citations.length > 0
        ? {
            citation: citations.map((citation) => ({
              "@type": "CreativeWork",
              name: citation.label,
              url: citation.href,
            })),
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Resources",
          item: `${SITE_URL}/resources`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: title,
          item: articleUrl,
        },
      ],
    },
  ];
}

// These are published prices. Availability requires a verified checkout
// channel. Annual figures are the full upfront amount, not a monthly rate.
function subscriptionPrices() {
  return Object.values(standardPlans).flatMap(plan =>
    (["monthly","annual"] as const).map(period => {
      const price=String(plan[period]);
      return {
        "@type":"Offer",
        name:plan.name+" "+period,
        url:SITE_URL+"/pricing",
        priceCurrency:"EUR",
        price,
        priceSpecification:{
          "@type":"UnitPriceSpecification",
          price, priceCurrency:"EUR", valueAddedTaxIncluded:false,
          billingDuration:period==="monthly"?"P1M":"P1Y",
        },
      };
    }),
  );
}

export function buildSoftwareApplicationSchema({ includeOffer = false } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Civant",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}/platform`,
    description: CIVANT_DEFINITION,
    offers: includeOffer ? subscriptionPrices() : undefined,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function buildPricingProductSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Civant Procurement Intelligence Platform",
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    description:
      "Procurement forecasting intelligence software for European public-sector market monitoring, tender forecasting, competitor intelligence, and external signal analysis.",
    image: [`${SITE_URL}/images/social/platform.png`],
    url: `${SITE_URL}/pricing`,
    offers: subscriptionPrices(),
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

export function buildCollectionPageSchema({
  name,
  description,
  path,
  items,
}: CollectionPageSchemaArgs) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: `${SITE_URL}${path}`,
    description,
    ...(editorialCover(path) ? { image: `${SITE_URL}${editorialCover(path)}` } : {}),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: `${SITE_URL}${item.path}`,
        ...(item.description ? { description: item.description } : {}),
      })),
    },
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  serviceType,
  areaServed = "Europe",
  audience,
}: ServiceSchemaArgs) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    areaServed,
    ...(audience ? { audience } : {}),
    provider: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function buildOfficeAddressSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: CIVANT_OFFICE_ADDRESS.streetLines.join(", "),
    addressLocality: CIVANT_OFFICE_ADDRESS.locality,
    addressRegion: CIVANT_OFFICE_ADDRESS.region,
    postalCode: CIVANT_OFFICE_ADDRESS.postalCode,
    addressCountry: CIVANT_OFFICE_ADDRESS.countryCode,
  };
}

export function buildContactPointSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: CIVANT_LEGAL_NAME,
    url: SITE_URL,
    email: "hello@civant.eu",
    address: buildOfficeAddressSchema(),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "hello@civant.eu",
      availableLanguage: ["en"],
      areaServed: "Europe",
    },
  };
}

export function buildFounderPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: FOUNDER_NAME,
    jobTitle: "Founder",
    url: `${SITE_URL}${founder.profilePath}`,
    sameAs: [FOUNDER_LINKEDIN_URL],
    worksFor: {
      "@id": ORGANIZATION_ID,
    },
  };
}
