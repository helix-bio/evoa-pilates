import type { Metadata } from "next";
import { MembershipIntro } from "@/components/membership/membership-intro";
import { MembershipMonthly, MembershipUnlimited, MembershipPacks, MembershipValue } from "@/components/membership/membership-plans";
import { MembershipSteps } from "@/components/membership/membership-steps";
import { MembershipBuy } from "@/components/membership/membership-buy";
import { MembershipFaq } from "@/components/membership/membership-faq";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage } from "@/lib/structured-data";
import { membershipFaqs } from "@/lib/faqs";

export const metadata: Metadata = pageMetadata({
  title: "Pilates Class Prices & Membership in Houston | EVOA",
  description: "Pilates prices in Houston: drop-ins from $28, class packs, monthly reformer plans and unlimited access. Compare the options and buy online.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs("Membership", "/pricing"), faqPage(membershipFaqs)]} />
      <MembershipIntro />
      <MembershipMonthly />
      <MembershipUnlimited />
      <MembershipPacks />
      <MembershipValue />
      <MembershipSteps />
      <MembershipBuy />
      <MembershipFaq />
    </>
  );
}
