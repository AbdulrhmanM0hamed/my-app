import type { Metadata } from "next";

import {
  Breadcrumbs,
  Container,
  PageHero,
  ProductCard,
  SectionHeading,
} from "@/app/_components/storefront";
import {
  categories,
  getProducts,
  requireCategory,
  requireSubcategory,
} from "@/app/_lib/catalog";

type SubcategoryPageProps = {
  params: Promise<{ categorySlug: string; subcategorySlug: string }>;
};

export async function generateStaticParams() {
  return categories.flatMap((category) =>
    category.subcategories.map((subcategory) => ({
      categorySlug: category.slug,
      subcategorySlug: subcategory.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: SubcategoryPageProps): Promise<Metadata> {
  const { categorySlug, subcategorySlug } = await params;
  const [category, subcategory] = await Promise.all([
    requireCategory(categorySlug),
    requireSubcategory(categorySlug, subcategorySlug),
  ]);

  return {
    title: `${subcategory.name} - ${category.name}`,
    description: subcategory.description,
  };
}

export default async function SubcategoryPage({ params }: SubcategoryPageProps) {
  const { categorySlug, subcategorySlug } = await params;
  const [category, subcategory, products] = await Promise.all([
    requireCategory(categorySlug),
    requireSubcategory(categorySlug, subcategorySlug),
    getProducts({ category: categorySlug, subcategory: subcategorySlug }),
  ]);

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs
          items={[
            { href: "/", label: "الرئيسية" },
            { href: "/shop", label: "المتجر" },
            { href: `/categories/${category.slug}`, label: category.name },
            { label: subcategory.name },
          ]}
        />
        <PageHero
          eyebrow={`${category.name} / ${subcategory.name}`}
          title={subcategory.name}
          description={subcategory.description}
          image={subcategory.image}
          primaryAction={{ href: "/shop", label: "تصفية داخل المتجر" }}
          secondaryAction={{ href: "/compare", label: "ابدأ المقارنة" }}
          chips={products.slice(0, 4).map((product) => product.brand.name)}
        />
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="منتجات القسم"
          title={`كل ما يخص ${subcategory.name}`}
          description="واجهة فرعية قابلة للتوسع وتدعم إضافة فلاتر أكثر دقة لاحقًا عبر طبقة بيانات مباشرة."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </div>
  );
}
