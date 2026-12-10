"use client";

import { Faq } from "@/components/home/faq";
import { scheduleFaqs } from "@/lib/faqs";

/* Booking questions, in the same design as the homepage FAQ. Placeholder answers in the brand voice until the studio confirms
   its policies; the prices follow the Membership page and the cancellation line matches Classes. */

export function ScheduleFaq() {
  return <Faq plain heading="Booking questions" items={scheduleFaqs} defaultOpenId="01" />;
}
