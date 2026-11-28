import type { MetadataRoute } from "next";
export const dynamic = "force-static";

import { SITE_URL, sitemapRoutes } from "@/components/sites/tuhotelaldia/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
