import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { ARTICLES, SERVICES } from "@/lib/site";

/** Change this date when the main pages change. */
const UPDATED = "2026-12-27";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", ...SERVICES.map((s) => s.href), "/pricing", "/plans", "/about", "/contact", "/insights", "/terms", "/privacy"];
  return [
    ...pages.map((path) => ({ url: SITE_URL + path, lastModified: UPDATED })),
    ...ARTICLES.map((a) => ({ url: `${SITE_URL}/insights/${a.slug}`, lastModified: a.date })),
  ];
}
