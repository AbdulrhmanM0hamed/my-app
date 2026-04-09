import type { Metadata } from "next";

import { BrandCard, Container, PageHero, SectionHeading } from "@/app/_components/storefront";
import { getBrands } from "@/app/_lib/catalog";

export const metadata: Metadata = {
  title: "الماركات",
  description:
    "تصفح الماركات الموثوقة داخل متجر الصقور، مع صفحات عرض قابلة للتوسع لكل علامة.",
};

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow="الماركات"
          title="صفحات ماركات تمنح القرار اختصارًا وثقة."
          description="إذا كان العميل يعرف العلامة التي يفضّلها، فهذه المساحة تصله مباشرة بالمنتجات ذات الصلة دون تشتت."
          image="https://images.pexels.com/photos/13675289/pexels-photo-13675289.jpeg?auto=compress&cs=tinysrgb&w=1400"
          primaryAction={{ href: "/shop", label: "كل المنتجات" }}
          secondaryAction={{ href: "/offers", label: "أفضل العروض" }}
          chips={brands.map((brand) => brand.name)}
        />
      </Container>

      <Container className="mt-14">
        <SectionHeading
          eyebrow="العلامات المتاحة"
          title="اختر الماركة ثم ادخل إلى مجموعة منتجاتها مباشرة."
          description="هذه البنية مناسبة أيضًا لصفحات الهبوط الممولة وحملات إعادة الاستهداف حسب العلامة."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {brands.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </Container>
    </div>
  );
}
