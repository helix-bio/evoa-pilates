import { classes } from "@/components/classes/classes-data";
import { siteConfig } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import type { FaqItem } from "@/lib/faqs";

/* schema.org descriptions of the business and its pages. Only facts the site itself states go in here: no phone, opening hours,
   prices, map coordinates, ratings or people until they are confirmed and real. */

const studioId = `${siteUrl}/#studio`;

export const studio = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "@id": studioId,
  name: "EVOA Pilates",
  alternateName: ["EVOA", "EVOA: Evolution of Awareness"],
  url: `${siteUrl}/`,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  email: siteConfig.email,
  logo: `${siteUrl}/icons/icon-512.png`,
  image: [
    `${siteUrl}/og/evoa-pilates-houston.jpg`,
    `${siteUrl}/assets/serene-pilates-studio-with-arched-doorway.webp`,
    `${siteUrl}/assets/sunlit-sage-pilates-studio.webp`,
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77027",
    addressCountry: "US",
  },
  hasMap: siteConfig.mapsUrl,
  areaServed: { "@type": "City", name: "Houston" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Pilates classes",
    itemListElement: classes.map((c) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: c.name,
        serviceType: c.kind === "mat" ? "Mat Pilates class" : "Reformer Pilates class",
        description: c.line,
        url: `${siteUrl}/classes#${c.id}`,
      },
    })),
  },
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "EVOA Pilates",
  alternateName: "EVOA",
  url: `${siteUrl}/`,
  inLanguage: "en-US",
  publisher: { "@id": studioId },
};

export function breadcrumbs(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name, item: `${siteUrl}${path}` },
    ],
  };
}

export function faqPage(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}
