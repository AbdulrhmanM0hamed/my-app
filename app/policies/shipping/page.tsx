import type { Metadata } from "next";

import { legalContent } from "@/app/_lib/content";
import { PolicyPage } from "@/app/policies/_components/policy-page";

export const metadata: Metadata = {
  title: legalContent.shipping.title,
};

export default function ShippingPolicyPage() {
  const page = legalContent.shipping;

  return (
    <PolicyPage
      eyebrow="السياسات"
      title={page.title}
      description={page.description}
      sections={page.sections}
    />
  );
}
