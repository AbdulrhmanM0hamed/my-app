import type { Metadata } from "next";

import { contactChannels } from "@/app/_lib/content";
import { Container, PageHero, SectionHeading } from "@/app/_components/storefront";

export const metadata: Metadata = {
  title: "تواصل معنا",
};

export default function ContactPage() {
  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow="تواصل معنا"
          title="قنوات تواصل مبنية لدعم قرار الشراء وخدمة ما بعد البيع."
          description="هذه الصفحة جاهزة لربطها لاحقًا بنظام تذاكر أو إدارة علاقات أو تكامل واتساب رسمي."
          image="https://images.pexels.com/photos/29606737/pexels-photo-29606737.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>

      <Container className="mt-14">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <section className="rounded-[32px] border border-black/6 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="قنوات الدعم"
              title="كيف نساعدك؟"
              description="تم ترتيب القنوات بحسب أكثر السيناريوهات شيوعًا داخل تجارة الأجهزة المنزلية."
            />
            <div className="space-y-4">
              {contactChannels.map((channel) => (
                <div
                  key={channel.title}
                  className="rounded-[24px] bg-[var(--surface-soft)] p-4"
                >
                  <p className="font-semibold text-slate-900">{channel.title}</p>
                  <p className="mt-2 text-sm text-slate-600">{channel.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[32px] border border-black/6 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold text-slate-950">أرسل استفسارك</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {["الاسم", "البريد الإلكتروني", "الهاتف", "موضوع الرسالة"].map((field) => (
                <label key={field} className="text-sm text-slate-600">
                  {field}
                  <input
                    className="mt-2 w-full rounded-[20px] border border-black/10 bg-[var(--surface-soft)] px-4 py-3 outline-none"
                    placeholder={field}
                  />
                </label>
              ))}
            </div>
            <label className="mt-4 block text-sm text-slate-600">
              الرسالة
              <textarea
                className="mt-2 min-h-40 w-full rounded-[20px] border border-black/10 bg-[var(--surface-soft)] px-4 py-3 outline-none"
                placeholder="اكتب سؤالك أو احتياجك الشرائي"
              />
            </label>
            <button
              type="button"
              className="mt-5 rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
            >
              إرسال الرسالة
            </button>
          </section>
        </div>
      </Container>
    </div>
  );
}
