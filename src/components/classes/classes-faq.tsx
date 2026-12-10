"use client";

import { Faq } from "@/components/home/faq";
import { classFaqs } from "@/lib/faqs";

/* The class questions use the homepage FAQ's design exactly (big heading, numbered rows, a chevron on the right); only the
   heading and the questions differ. The questions are in lib/faqs.ts. */

export function ClassesFaq() {
  return <Faq plain heading="Class questions" items={classFaqs} defaultOpenId="01" />;
}
