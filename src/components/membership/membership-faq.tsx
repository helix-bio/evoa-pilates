"use client";

import { Faq } from "@/components/home/faq";
import { membershipFaqs } from "@/lib/faqs";

/* Same design as the homepage FAQ. The questions are in lib/faqs.ts. */

export function MembershipFaq() {
  return <Faq plain heading="Membership questions" items={membershipFaqs} defaultOpenId="01" />;
}
