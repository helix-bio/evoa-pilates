import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactSection } from "@/components/contact/contact-form";
import { ContactVisit } from "@/components/contact/contact-visit";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, studio } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Contact EVOA Pilates | 4743 Banning, Houston",
  description: "Find EVOA Pilates at 4743 Banning, Houston, TX 77027, with studio hours and directions. Ask us about classes, pricing or packages.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[studio, breadcrumbs("Contact", "/contact")]} />
      <ContactHero />
      <ContactSection />
      <ContactVisit />
    </>
  );
}
