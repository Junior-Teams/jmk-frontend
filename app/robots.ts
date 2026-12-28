import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Auth pages stay crawlable so their `noindex` meta tag can be seen.
      disallow: ["/api/", "/dashboard"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
