import type { Metadata } from "next";

import { WishlistPageClient } from "@/app/_components/store-actions";
import { Breadcrumbs, Container, PageHero } from "@/app/_components/storefront";
import { getProducts } from "@/app/_lib/catalog";

export const metadata: Metadata = {
  title: "المفضلة",
};

export default async function WishlistPage() {
  const products = await getProducts();

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs items={[{ href: "/", label: "الرئيسية" }, { label: "المفضلة" }]} />
        <PageHero
          eyebrow="المفضلة"
          title="منتجات حفظتها للرجوع إليها بسرعة."
          description="هذه الصفحة تساعد على إعادة الزيارة واتخاذ القرار بهدوء قبل الإضافة إلى السلة."
          image="https://images.pexels.com/photos/973406/pexels-photo-973406.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>
      <Container className="mt-14">
        <WishlistPageClient products={products} />
      </Container>
    </div>
  );
}
