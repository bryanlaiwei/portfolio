import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";

// Lets every crawler in and points it at the sitemap, so search results pick up changes sooner.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteConfig.url}/sitemap.xml` };
}
