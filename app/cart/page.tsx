import type { Metadata } from "next";

import { CartPageClient } from "@/app/_components/store-actions";
import { Breadcrumbs, Container, PageHero } from "@/app/_components/storefront";
import { getProducts } from "@/app/_lib/catalog";

export const metadata: Metadata = {
  title: "السلة",
};

export default async function CartPage() {
  const products = await getProducts();

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs items={[{ href: "/", label: "الرئيسية" }, { label: "السلة" }]} />
        <PageHero
          eyebrow="سلة الشراء"
          title="مراجعة الطلب قبل الانتقال إلى الدفع."
          description="تجربة واضحة لتعديل الكميات، رؤية التوفير، ومتابعة الطلب إلى خطوة الدفع الآمن."
          image="https://images.pexels.com/photos/31897998/pexels-photo-31897998.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>

      <Container className="mt-14">
        <CartPageClient products={products} />
      </Container>
    </div>
  );
}
