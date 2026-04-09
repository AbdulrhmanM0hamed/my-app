import type { Metadata } from "next";

import { legalContent } from "@/app/_lib/content";
import { PolicyPage } from "@/app/policies/_components/policy-page";

export const metadata: Metadata = {
  title: legalContent.returns.title,
};

export default function ReturnsPolicyPage() {
  const page = legalContent.returns;

  return (
    <PolicyPage
      eyebrow="السياسات"
      title={page.title}
      description={page.description}
      sections={page.sections}
    />
  );
}
