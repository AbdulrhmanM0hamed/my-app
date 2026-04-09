import type { Metadata } from "next";

import { legalContent } from "@/app/_lib/content";
import { PolicyPage } from "@/app/policies/_components/policy-page";

export const metadata: Metadata = {
  title: legalContent.terms.title,
};

export default function TermsPolicyPage() {
  const page = legalContent.terms;

  return (
    <PolicyPage
      eyebrow="السياسات"
      title={page.title}
      description={page.description}
      sections={page.sections}
    />
  );
}
