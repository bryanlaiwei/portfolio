import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";

// The site is one page; the old /about, /experience and /projects addresses only redirect to it.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
