import type { MetadataRoute } from "next";
export const dynamic = "force-static";

import { SITE_URL } from "@/components/sites/tuhotelaldia/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
