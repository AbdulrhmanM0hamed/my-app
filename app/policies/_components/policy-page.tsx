import { Container, PageHero } from "@/app/_components/storefront";

export function PolicyPage({
  eyebrow,
  title,
  description,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow={eyebrow}
          title={title}
          description={description}
          image="https://images.pexels.com/photos/7511699/pexels-photo-7511699.jpeg?auto=compress&cs=tinysrgb&w=1400"
        />
      </Container>

      <Container className="mt-14">
        <div className="space-y-5">
          {sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-[30px] border border-black/6 bg-white p-6 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-950">{section.heading}</h2>
              <div className="mt-4 space-y-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-8 text-slate-600">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
