import type { Metadata } from "next";

import { Container, PageHero, SectionHeading } from "@/app/_components/storefront";

export const metadata: Metadata = {
  title: "تتبع الطلب",
};

export default function TrackOrderPage() {
  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow="تتبع الطلب"
          title="تتبع واضح للطلب من التأكيد حتى التسليم."
          description="واجهة مخصصة لتقليل أسئلة ما بعد الشراء، وتوضيح حالة الشحن والتركيب بشكل سهل وسريع."
          image="https://images.pexels.com/photos/28479466/pexels-photo-28479466.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>

      <Container className="mt-14">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-[32px] border border-black/6 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold text-slate-950">أدخل بيانات الطلب</p>
            <div className="mt-5 space-y-4">
              {["رقم الطلب", "رقم الهاتف", "البريد الإلكتروني"].map((field) => (
                <label key={field} className="block text-sm text-slate-600">
                  {field}
                  <input
                    className="mt-2 w-full rounded-[20px] border border-black/10 bg-[var(--surface-soft)] px-4 py-3 outline-none"
                    placeholder={field}
                  />
                </label>
              ))}
              <button
                type="button"
                className="inline-flex rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
              >
                تتبع الآن
              </button>
            </div>
          </section>

          <section className="rounded-[32px] border border-black/6 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="خط زمني تجريبي"
              title="NB-2026-1945"
              description="مثال لتسلسل تتبع جاهز للربط المباشر مع حالة الطلب الفعلية من بيانات الطلب."
            />
            <div className="space-y-5">
              {[
                "تم استلام الطلب والدفع بنجاح",
                "جاري تجهيز المنتج وفحص التوفر",
                "تم تنسيق الشحن مع فريق التوصيل",
                "بإنتظار التسليم النهائي",
              ].map((step, index) => (
                <div key={step} className="flex gap-4">
                  <div className="mt-1 h-3 w-3 rounded-full bg-[var(--brand-primary)]" />
                  <div>
                    <p className="font-semibold text-slate-900">{step}</p>
                    <p className="mt-1 text-sm text-slate-500">المرحلة {index + 1}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
