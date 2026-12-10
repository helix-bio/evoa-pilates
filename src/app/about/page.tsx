import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/about-intro";
import { AboutStory } from "@/components/about/about-story";
import { AboutPrinciples } from "@/components/about/about-principles";
import { AboutMethod } from "@/components/about/about-method";
import { AboutPractitioners } from "@/components/about/about-practitioners";
import { AboutRoom } from "@/components/about/about-room";
import { AboutVoices } from "@/components/about/about-voices";
import { AboutInvitation } from "@/components/about/about-invitation";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "About Our Houston Pilates Studio | EVOA",
  description: "EVOA is a Pilates studio in Houston rooted in body, mind and soul: mat and reformer classes, eight to a room, no mirrors.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs("About", "/about")]} />
      <AboutIntro />
      <AboutStory />
      <AboutPrinciples />
      <AboutMethod />
      <AboutPractitioners />
      <AboutRoom />
      <AboutVoices />
      <AboutInvitation />
    </>
  );
}
