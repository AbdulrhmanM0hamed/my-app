import type { Metadata } from "next";

import { legalContent } from "@/app/_lib/content";
import { PolicyPage } from "@/app/policies/_components/policy-page";

export const metadata: Metadata = {
  title: legalContent.privacy.title,
};

export default function PrivacyPolicyPage() {
  const page = legalContent.privacy;

  return (
    <PolicyPage
      eyebrow="السياسات"
      title={page.title}
      description={page.description}
      sections={page.sections}
    />
  );
}
