import type { Metadata } from "next";
import { ClassesExplorer } from "@/components/classes/classes-explorer";
import { ClassesPath } from "@/components/classes/classes-path";
// Disabled for now (component kept): import { ClassesReformer } from "@/components/classes/classes-reformer";
import { ClassesTeachers } from "@/components/classes/classes-teachers";
import { ClassesPrepare } from "@/components/classes/classes-extras";
// Disabled for now (component kept): the client's classes and pricing have no private or duet sessions. import { ClassesPrivate } from "@/components/classes/classes-extras";
import { ClassesFaq } from "@/components/classes/classes-faq";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage } from "@/lib/structured-data";
import { classFaqs } from "@/lib/faqs";

export const metadata: Metadata = pageMetadata({
  title: "Mat & Reformer Pilates Classes in Houston | EVOA",
  description: "Eight Pilates classes in Houston: Sculpt, Flow, Ignite and Restore on the mat; Form, Define, Power and Lengthen on the reformer. Eight to a class.",
  path: "/classes",
});

export default function ClassesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs("Classes", "/classes"), faqPage(classFaqs)]} />
      <ClassesExplorer />
      <ClassesPath />
      {/* <ClassesReformer /> disabled: the "Meet the reformer" diagram is not needed on the page for now */}
      <ClassesTeachers />
      <ClassesPrepare />
      <ClassesFaq />
      {/* <ClassesPrivate /> disabled: private and duet sessions are not part of the client's classes or pricing for now */}
    </>
  );
}
