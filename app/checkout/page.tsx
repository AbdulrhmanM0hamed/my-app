import type { Metadata } from "next";

import { CheckoutPageClient } from "@/app/_components/store-actions";
import { Breadcrumbs, Container, PageHero } from "@/app/_components/storefront";
import { getProducts } from "@/app/_lib/catalog";

export const metadata: Metadata = {
  title: "الدفع",
};

export default async function CheckoutPage() {
  const products = await getProducts();

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs items={[{ href: "/", label: "الرئيسية" }, { href: "/cart", label: "السلة" }, { label: "الدفع" }]} />
        <PageHero
          eyebrow="إتمام الطلب"
          title="تجربة دفع إلكتروني مطمئنة وواضحة الخطوات."
          description="مراجعة السلة، العنوان، الشحن، الدفع، ثم صفحة تأكيد منظمة تعطي شعور متجر احترافي حقيقي."
          image="https://images.pexels.com/photos/17679555/pexels-photo-17679555.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>
      <Container className="mt-14">
        <CheckoutPageClient products={products} />
      </Container>
    </div>
  );
}
