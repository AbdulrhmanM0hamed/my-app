import type { Metadata } from "next";

import {
  Container,
  OfferPanel,
  PageHero,
  ProductCard,
  SectionHeading,
} from "@/app/_components/storefront";
import { getOffersPayload } from "@/app/_lib/catalog";

export const metadata: Metadata = {
  title: "العروض",
  description:
    "خصومات متجددة، فلاش أوفر، وفرص شراء مجمعة على الأجهزة الكهربائية والإلكترونيات المنزلية.",
};

export default async function OffersPage() {
  const offers = await getOffersPayload();

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow="العروض والخصومات"
          title="حملات بيعية مبنية لزيادة التحويل مع وضوح كامل في التوفير."
          description="العروض هنا ليست مجرد شريط خصم، بل نظام متكامل يربط بين الفلاش أوفر، الباقات، وخيارات الدفع المرنة."
          image="https://images.pexels.com/photos/19059039/pexels-photo-19059039.jpeg?auto=compress&cs=tinysrgb&w=1400"
          primaryAction={{ href: "/shop", label: "تسوّق الآن" }}
          secondaryAction={{ href: "/bundles", label: "الباقات الموفرة" }}
          chips={["عروض سريعة", "منتجات مخفضة", "تقسيط مريح", "حملات موسمية"]}
        />
      </Container>

      <Container className="mt-14">
        <SectionHeading
          eyebrow="بطاقات عروض"
          title="لوحات ترويجية جاهزة للاستخدام داخل حملات المتجر."
          description="يمكن ربط هذه اللوحات لاحقًا ببيانات مباشرة أو نظام تسويقي خارجي بسهولة."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {offers.cards.map((card) => (
            <OfferPanel key={card.title} offer={card} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="فلاش أوفر"
          title="منتجات خصمها واضح وفرصتها سريعة."
          description="عروض محدودة الزمن تساعد على تحفيز القرار وتزيد شعور النشاط داخل الصفحة الرئيسية."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {offers.featuredOffers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="خصومات حديثة"
          title="أحدث المنتجات المخفضة"
          description="يمكن استخدام هذه القائمة كخدمة بيانات مستقلة للمحركات التسويقية أو صفحات الهبوط."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {offers.discountedProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </div>
  );
}
