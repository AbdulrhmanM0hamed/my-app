import type { Metadata } from "next";

import {
  Breadcrumbs,
  CategoryCard,
  Container,
  PageHero,
  ProductCard,
  SectionHeading,
} from "@/app/_components/storefront";
import {
  categories,
  getBundles,
  getProducts,
  requireCategory,
} from "@/app/_lib/catalog";

type CategoryPageProps = {
  params: Promise<{ categorySlug: string }>;
};

export async function generateStaticParams() {
  return categories.map((category) => ({ categorySlug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = await requireCategory(categorySlug);

  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = await requireCategory(categorySlug);
  const [products, bundles] = await Promise.all([
    getProducts({ category: category.slug }),
    getBundles(),
  ]);

  const relevantBundles = bundles.filter((bundle) =>
    bundle.products.some((product) => product.categorySlug === category.slug),
  );

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs
          items={[
            { href: "/", label: "الرئيسية" },
            { href: "/shop", label: "المتجر" },
            { label: category.name },
          ]}
        />
        <PageHero
          eyebrow={category.name}
          title={category.highlight}
          description={category.description}
          image={category.image}
          primaryAction={{ href: "/shop", label: "عرض كل المنتجات" }}
          secondaryAction={{ href: "/offers", label: "اكتشف العروض" }}
          chips={category.subcategories.map((item) => item.name)}
        />
      </Container>

      <Container className="mt-14">
        <SectionHeading
          eyebrow="الأقسام الفرعية"
          title="ادخل مباشرة إلى القسم الأقرب لاحتياجك."
          description="كل قسم فرعي تم بناؤه ليكون قابلًا للتوسع لاحقًا دون تغيير مسار التصفح."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {category.subcategories.map((subcategory) => (
            <CategoryCard
              key={subcategory.slug}
              category={{
                ...category,
                slug: `${category.slug}/${subcategory.slug}`,
                name: subcategory.name,
                shortName: subcategory.name,
                description: subcategory.description,
                highlight: subcategory.description,
                image: subcategory.image,
                subcategories: [],
              }}
            />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="منتجات الفئة"
          title={`أفضل ما في ${category.name}`}
          description="بطاقات عرض قوية بمواصفات مختصرة، أسعار واضحة، وأزرار تحويل مباشرة."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>

      {relevantBundles.length ? (
        <Container className="mt-16">
          <SectionHeading
            eyebrow="باقات ذات صلة"
            title="فرص شراء مجمعة مرتبطة بهذه الفئة."
            description="الباقات موجهة لزيادة قيمة السلة مع الحفاظ على وضوح الفكرة والاحتياج."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {relevantBundles.map((bundle) => (
              <div
                key={bundle.slug}
                className="rounded-[30px] border border-black/6 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-secondary)]">
                  {bundle.badge}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-slate-950">{bundle.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{bundle.description}</p>
              </div>
            ))}
          </div>
        </Container>
      ) : null}
    </div>
  );
}
