import type { Metadata } from "next";

import { BundleCard, Container, PageHero, SectionHeading } from "@/app/_components/storefront";
import { getBundles } from "@/app/_lib/catalog";

export const metadata: Metadata = {
  title: "الباقات",
  description:
    "باقات تجهيز البيت والمطبخ والصيف والعناية الشخصية لرفع قيمة الطلب بشكل احترافي وواضح.",
};

export default async function BundlesPage() {
  const bundles = await getBundles();

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow="الباقات والعروض المجمعة"
          title="باقات مصممة لزيادة القيمة، لا لزيادة التشتيت."
          description="كل باقة مبنية على سيناريو استخدام حقيقي: مطبخ جديد، بيت جديد، صيف، أو ركن قهوة وعناية."
          image="https://images.pexels.com/photos/7511699/pexels-photo-7511699.jpeg?auto=compress&cs=tinysrgb&w=1400"
          primaryAction={{ href: "/shop", label: "ارجع إلى المتجر" }}
          secondaryAction={{ href: "/offers", label: "عرض الخصومات" }}
          chips={["باقات المطبخ", "باقات التبريد", "تجهيز البيت", "العناية اليومية"]}
        />
      </Container>

      <Container className="mt-14">
        <SectionHeading
          eyebrow="كل الباقات"
          title="اختيارات مجمعة تشرح الفائدة قبل السعر."
          description="هيكل الباقات هنا يدعم إضافة أنواع جديدة مستقبلًا مثل باقات العرسان، باقات الصيف، أو باقات المكاتب المنزلية."
        />
        <div className="grid gap-6">
          {bundles.map((bundle) => (
            <BundleCard key={bundle.slug} bundle={bundle} />
          ))}
        </div>
      </Container>
    </div>
  );
}
