import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/* The pages search engines should know about. /account is left out on purpose (a login screen, marked noindex).
   While coming-soon mode is on, only the coming-soon page is listed, as every other address redirects to it.
   Add new public pages here. */
const paths = ["/", "/classes", "/pricing", "/schedule", "/about", "/contact", "/privacy-policy", "/terms-of-services"];

export default function sitemap(): MetadataRoute.Sitemap {
  const listed = process.env.COMING_SOON === "1" ? ["/coming-soon"] : paths;
  return listed.map((path) => ({ url: path === "/" ? `${siteUrl}/` : `${siteUrl}${path}` }));
}
