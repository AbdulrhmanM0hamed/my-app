import type { Metadata } from "next";

import { Container, PageHero, SectionHeading, StatStrip } from "@/app/_components/storefront";
import { aboutSections } from "@/app/_lib/content";

export const metadata: Metadata = {
  title: "من نحن",
};

export default function AboutPage() {
  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow="عن الصقور"
          title="علامة عربية تبيع الأجهزة المنزلية بمنطق رقمي احترافي."
          description="الهدف من الصقور هو بناء متجر يقدّم الثقة والوضوح والسرعة في نفس الوقت، بدل واجهات متخمة ومربكة."
          image="https://images.pexels.com/photos/7511699/pexels-photo-7511699.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>

      <Container className="mt-8">
        <StatStrip
          items={[
            { label: "فئة رئيسية قابلة للتوسع", value: "8" },
            { label: "منتج في الكتالوج الأولي", value: "20" },
            { label: "صفحة رئيسية غنية بالأقسام", value: "12+" },
            { label: "صفحات تشغيلية جاهزة", value: "15+" },
          ]}
        />
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="الهوية"
          title="كيف فكرنا في الموقع كمنتج تجاري حقيقي؟"
          description="ليس مجرد قالب متجر، بل مفهوم كامل لعلامة متخصصة في الأجهزة المنزلية والإلكترونيات."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {aboutSections.map((section) => (
            <div
              key={section.title}
              className="rounded-[28px] border border-black/6 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-950">{section.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{section.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
