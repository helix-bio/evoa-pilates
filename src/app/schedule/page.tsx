import type { Metadata } from "next";
import Link from "next/link";
import { ScheduleHero } from "@/components/schedule/schedule-hero";
import { MarianaPanel } from "@/components/mariana/mariana-panel";
import { mariana } from "@/lib/mariana";
import { siteConfig } from "@/lib/site";
import { ScheduleFaq } from "@/components/schedule/schedule-faq";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage } from "@/lib/structured-data";
import { scheduleFaqs } from "@/lib/faqs";

export const metadata: Metadata = pageMetadata({
  title: "Pilates Class Schedule in Houston | EVOA",
  description: "The weekly Pilates timetable at EVOA in Houston: mat and reformer classes, eight to a room. Choose a day and book your place online.",
  path: "/schedule",
});

export default function SchedulePage() {
  return (
    <>
      <JsonLd data={[breadcrumbs("Schedule", "/schedule"), faqPage(scheduleFaqs)]} />
      <ScheduleHero />
      {/* the live timetable and booking, from Mariana Tek (one integration per page) */}
      <MarianaPanel id="timetable" route={mariana.routes.schedule} label="the timetable">
        <p className="font-sans text-[13px] font-light text-ink/65">
          Times are {siteConfig.timeZoneLabel}, {siteConfig.city.split(",")[0]}. Need a package first? See{" "}
          <Link href="/pricing" className="text-rust underline underline-offset-4 transition-colors hover:text-spark">
            Membership
          </Link>
          .
        </p>
      </MarianaPanel>
      <ScheduleFaq />
    </>
  );
}
