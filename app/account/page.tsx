import type { Metadata } from "next";
import Link from "next/link";

import { Container, PageHero, SectionHeading } from "@/app/_components/storefront";

export const metadata: Metadata = {
  title: "حسابي",
};

export default function AccountPage() {
  const cards = [
    {
      title: "الطلبات الأخيرة",
      body: "مراجعة حالة الطلبات، التوصيل، وإعادة الطلبات المتكررة بسهولة.",
    },
    {
      title: "العناوين المحفوظة",
      body: "إدارة عناوين الشحن وتفضيلات التسليم للأجهزة الكبيرة والصغيرة.",
    },
    {
      title: "طرق الدفع",
      body: "إظهار طرق الدفع الإلكترونية المحفوظة وخطط التقسيط المؤهلة.",
    },
    {
      title: "المفضلة والمقارنة",
      body: "الوصول السريع للمنتجات التي تعود إليها باستمرار قبل قرار الشراء.",
    },
  ];

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow="منطقة العميل"
          title="لوحة حساب مرتبة تدعم المتسوق قبل وبعد الشراء."
          description="الحساب مصمم ليضم الطلبات، العناوين، وسائل الدفع، والمفضلة ضمن مسار بسيط وواضح قابل للتوسع."
          image="https://images.pexels.com/photos/13675289/pexels-photo-13675289.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>

      <Container className="mt-14">
        <SectionHeading
          eyebrow="محتوى الحساب"
          title="عناصر الحساب الأساسية"
          description="بنية سهلة الربط مع نظام عضويات أو بيانات طلبات حقيقية لاحقًا."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-[28px] border border-black/6 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-950">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[30px] border border-black/6 bg-white p-6 shadow-sm">
          <p className="text-lg font-semibold text-slate-950">مثال حالة الطلب</p>
          <p className="mt-2 text-sm text-slate-600">
            الطلب <span className="font-bold">NB-2026-1945</span> قيد التجهيز وسيتم
            التواصل لتأكيد نافذة التسليم والتركيب.
          </p>
          <div className="mt-5">
            <Link
              href="/track-order"
              className="rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
            >
              تتبع الطلب الآن
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
