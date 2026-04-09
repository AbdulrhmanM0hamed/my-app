import type { Metadata } from "next";

import { Breadcrumbs, Container, PageHero, ProductCard, SectionHeading } from "@/app/_components/storefront";
import { brands, getProducts, requireBrand } from "@/app/_lib/catalog";

type BrandPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({
  params,
}: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = await requireBrand(slug);

  return {
    title: brand.name,
    description: brand.description,
  };
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = await requireBrand(slug);
  const products = await getProducts({ brand: brand.slug });

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs
          items={[
            { href: "/", label: "الرئيسية" },
            { href: "/brands", label: "الماركات" },
            { label: brand.name },
          ]}
        />
        <PageHero
          eyebrow={brand.tagline}
          title={brand.name}
          description={brand.description}
          image={brand.heroImage}
          primaryAction={{ href: "/shop", label: "كل المنتجات" }}
          secondaryAction={{ href: "/compare", label: "ابدأ المقارنة" }}
          chips={[brand.promise, `${products.length} منتج متاح`]}
        />
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="منتجات الماركة"
          title={`كل ما يخص ${brand.name}`}
          description="صفحة ماركة مخصصة تساعد على تجميع القرارات داخل نفس مستوى الثقة والجودة."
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
