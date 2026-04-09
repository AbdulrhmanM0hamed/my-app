import type { Metadata } from "next";

import { ComparePageClient } from "@/app/_components/store-actions";
import { Breadcrumbs, Container, PageHero } from "@/app/_components/storefront";
import { getProducts } from "@/app/_lib/catalog";

export const metadata: Metadata = {
  title: "المقارنة",
};

export default async function ComparePage() {
  const products = await getProducts();

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs items={[{ href: "/", label: "الرئيسية" }, { label: "المقارنة" }]} />
        <PageHero
          eyebrow="المقارنة"
          title="ضع المنتجات جنبًا إلى جنب قبل اتخاذ القرار."
          description="واجهة مقارنة مصممة لتوضيح الفروقات الأساسية من دون إرباك أو جداول معقدة."
          image="https://images.pexels.com/photos/29606737/pexels-photo-29606737.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>
      <Container className="mt-14">
        <ComparePageClient products={products} />
      </Container>
    </div>
  );
}
