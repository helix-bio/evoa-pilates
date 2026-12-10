import type { Metadata } from "next";

/* One place for what every public page tells search engines and link previews. Next replaces (does not merge) a parent's
   openGraph object, so each page gets the whole set here: canonical address, title, description and the share image.
   Keep titles to 60 characters and descriptions to 155. */

export const SITE_NAME = "EVOA Pilates";

/* The picture a link preview shows: 1200 x 630 JPEGs in public/og, one cover style for all (studio photo with the logo, then a
   cream band with the headline and the address). Pages not listed here use the home page's. */
const SHARE_IMAGES: Record<string, [file: string, alt: string]> = {
  "/": ["evoa-pilates-houston", "EVOA, a mat and reformer Pilates studio in Houston, Texas"],
  "/classes": ["evoa-pilates-classes", "EVOA mat and reformer Pilates classes in Houston, Texas"],
  "/pricing": ["evoa-pilates-membership", "EVOA Pilates membership and class prices, Houston"],
  "/schedule": ["evoa-pilates-schedule", "EVOA Pilates class schedule, Houston"],
  "/about": ["evoa-pilates-about", "EVOA, a Pilates studio in Houston for body, mind and soul"],
  "/contact": ["evoa-pilates-contact", "Visit EVOA Pilates at 4743 Banning, Houston, Texas"],
};

export function shareImage(path = "/") {
  const [file, alt] = SHARE_IMAGES[path] ?? SHARE_IMAGES["/"];
  return { url: `/og/${file}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt };
}

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const image = shareImage(path);
  return {
    // `absolute`: the title is written in full, so the layout's "%s | EVOA" template does not add to it
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: SITE_NAME, locale: "en_US", title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
