import type { Metadata } from "next";

import { faqItems } from "@/app/_lib/content";
import { Container, PageHero, SectionHeading } from "@/app/_components/storefront";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة",
};

export default function FaqPage() {
  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow="الأسئلة الشائعة"
          title="إجابات واضحة تقلل التردد قبل الشراء."
          description="هذه الصفحة جزء من استراتيجية الثقة، حيث تشرح الشحن، الضمان، التقسيط، والباقات بلغة مباشرة وسهلة."
          image="https://images.pexels.com/photos/13675289/pexels-photo-13675289.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>
      <Container className="mt-14">
        <SectionHeading
          eyebrow="الأسئلة الشائعة"
          title="الأسئلة الأكثر تكرارًا"
          description="الهيكل يعتمد على تفاصيل قابلة للإدارة مستقبلًا من لوحة محتوى أو بيانات مساعدة مباشرة."
        />
        <div className="space-y-4">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="rounded-[28px] border border-black/6 bg-white p-6 shadow-sm"
            >
              <summary className="cursor-pointer text-lg font-semibold text-slate-950">
                {item.question}
              </summary>
              <p className="mt-4 text-sm leading-8 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </div>
  );
}
