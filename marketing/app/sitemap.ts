import type { MetadataRoute } from "next";
import {
  MARKET_ROUTES,
  PRESS_RELEASE_ROUTES,
  REPORT_ROUTES,
  RESOURCE_ARTICLE_ROUTES,
  SOLUTION_ROUTES,
  TOP_LEVEL_ROUTES,
} from "../lib/routes";
import { SITE_URL } from "../lib/seo";

import { januaryStatus } from "../lib/campaign";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const topLevelEntries: MetadataRoute.Sitemap = TOP_LEVEL_ROUTES.map((route) => {
    const changeFrequency: NonNullable<
      MetadataRoute.Sitemap[number]["changeFrequency"]
    > = route.href === "/" ? "weekly" : "monthly";

    return {
      url: `${SITE_URL}${route.href}`,
      changeFrequency,
      priority: route.href === "/" ? 1 : 0.8,
    };
  });
  if (januaryStatus() === "open") topLevelEntries.push({
    url: `${SITE_URL}/january-head-start`,
    changeFrequency: "weekly",
    priority: 0.8,
  });
  const resourceEntries: MetadataRoute.Sitemap = RESOURCE_ARTICLE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.href}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  const reportEntries: MetadataRoute.Sitemap = REPORT_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.href}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  const pressEntries: MetadataRoute.Sitemap = PRESS_RELEASE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.href}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  const marketEntries: MetadataRoute.Sitemap = MARKET_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.href}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  const solutionEntries: MetadataRoute.Sitemap = SOLUTION_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.href}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const legalEntries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/legal/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/legal/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/legal/fair-use`, changeFrequency: "yearly", priority: 0.3 },
  ];

  return [
    ...topLevelEntries,
    ...solutionEntries,
    ...marketEntries,
    ...reportEntries,
    ...pressEntries,
    ...resourceEntries,
    ...legalEntries,
  ];
}
