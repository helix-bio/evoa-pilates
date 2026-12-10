import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/* Every crawler, search and AI alike (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot and so on), may read
   every page. Only the form endpoint is off limits. Pages that must stay out of search say so themselves with `noindex`;
   blocking them here would stop a crawler from ever seeing that. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
