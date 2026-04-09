import type { Metadata } from "next";
import Image from "next/image";

import {
  Breadcrumbs,
  Container,
  InfoChecklist,
  ProductCard,
  ProductSpecsTable,
  ReviewList,
  SectionHeading,
} from "@/app/_components/storefront";
import { ProductActionBar } from "@/app/_components/store-actions";
import {
  buildProductReviews,
  enrichedProducts,
  getBundles,
  getFrequentlyBoughtTogether,
  getRelatedProducts,
  requireProduct,
} from "@/app/_lib/catalog";
import { formatCurrency } from "@/app/_lib/utils";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return enrichedProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await requireProduct(slug);

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await requireProduct(slug);
  const [relatedProducts, frequentlyBought, bundles] = await Promise.all([
    getRelatedProducts(product.slug),
    getFrequentlyBoughtTogether(product.slug),
    getBundles(),
  ]);

  const reviews = buildProductReviews(product);
  const relevantBundles = bundles.filter((bundle) =>
    bundle.products.some((item) => item.slug === product.slug),
  );

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs
          items={[
            { href: "/", label: "الرئيسية" },
            { href: "/shop", label: "المتجر" },
            { href: `/categories/${product.category.slug}`, label: product.category.name },
            {
              href: `/categories/${product.category.slug}/${product.subcategory.slug}`,
              label: product.subcategory.name,
            },
            { label: product.name },
          ]}
        />

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <div className="relative aspect-[1/0.86] overflow-hidden rounded-[36px] border border-black/6 bg-white shadow-sm">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {product.images.slice(1).map((image, index) => (
                <div
                  key={image}
                  className="relative aspect-[1.1/1] overflow-hidden rounded-[28px] border border-black/6 bg-white shadow-sm"
                >
                  <Image
                    src={image}
                    alt={`${product.name} - صورة ${index + 2}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[36px] border border-black/6 bg-white p-6 shadow-sm lg:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[var(--brand-primary-soft)] px-4 py-2 text-xs font-bold text-[var(--brand-primary)]">
                {product.brand.name}
              </span>
              <span className="rounded-full bg-[var(--brand-secondary-soft)] px-4 py-2 text-xs font-bold text-[var(--brand-secondary)]">
                {product.energyLabel}
              </span>
              <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
                {product.stockLabel}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-[1.2] text-slate-950">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-600">
              {product.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-[var(--brand-dark)]">
                {formatCurrency(product.price)}
              </span>
              {product.oldPrice ? (
                <>
                  <span className="text-lg text-slate-400 line-through">
                    {formatCurrency(product.oldPrice)}
                  </span>
                  <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600">
                    وفر {product.discountPercentage}%
                  </span>
                </>
              ) : null}
            </div>

            {product.monthlyInstallment ? (
              <div className="mt-4 rounded-[24px] bg-[var(--surface-soft)] p-4 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">خيار التقسيط</p>
                <p className="mt-2">
                  يبدأ من {formatCurrency(product.monthlyInstallment)} شهريًا.{" "}
                  {product.installmentNote}
                </p>
              </div>
            ) : null}

            <div className="mt-6">
              <ProductActionBar product={product} expanded />
            </div>

            <div className="mt-6 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
              <div className="rounded-[22px] bg-[var(--surface-soft)] p-4">
                <p className="font-semibold text-slate-900">التوفر والتسليم</p>
                <p className="mt-2">{product.availability}</p>
              </div>
              <div className="rounded-[22px] bg-[var(--surface-soft)] p-4">
                <p className="font-semibold text-slate-900">الضمان</p>
                <p className="mt-2">{product.warranty}</p>
              </div>
              <div className="rounded-[22px] bg-[var(--surface-soft)] p-4">
                <p className="font-semibold text-slate-900">الشحن</p>
                <p className="mt-2">{product.delivery}</p>
              </div>
              <div className="rounded-[22px] bg-[var(--surface-soft)] p-4">
                <p className="font-semibold text-slate-900">رمز المنتج</p>
                <p className="mt-2">{product.sku}</p>
              </div>
            </div>
          </div>
        </section>
      </Container>

      <Container className="mt-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="الوصف الكامل"
              title="لماذا هذا المنتج مناسب؟"
              description={product.description}
            />
            <InfoChecklist items={product.highlights} />
          </div>
          <div>
            <SectionHeading
              eyebrow="المواصفات"
              title="مواصفات واضحة وسهلة المسح"
              description="الهيكل مصمم ليُعرض لاحقًا كما هو من طبقة البيانات أو لوحة الإدارة."
            />
            <ProductSpecsTable product={product} />
          </div>
        </div>
      </Container>

      {frequentlyBought.length ? (
        <Container className="mt-16">
          <SectionHeading
            eyebrow="يُشترى معه كثيرًا"
            title="اقتراحات تزيد اكتمال الطلب."
            description="تجميعات منطقية مبنية على الباقات أو تشابه الاستخدام داخل نفس المساحة."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {frequentlyBought.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </Container>
      ) : null}

      {relevantBundles.length ? (
        <Container className="mt-16">
          <SectionHeading
            eyebrow="باقات مرتبطة"
            title="يمكنك ضم هذا المنتج إلى باقة جاهزة."
            description="مثالي لرفع قيمة السلة دون إرهاق المستخدم بقرارات كثيرة."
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
                <p className="mt-5 text-sm font-semibold text-slate-900">
                  سعر الباقة: {formatCurrency(bundle.price)}
                </p>
              </div>
            ))}
          </div>
        </Container>
      ) : null}

      <Container className="mt-16">
        <SectionHeading
          eyebrow="مراجعات وتقييمات"
          title="مراجعات تعزز الثقة قبل الدفع."
          description="يتم عرض آراء المستخدمين بصياغة واضحة داخل صفحة المنتج نفسها."
        />
        <ReviewList items={reviews} />
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="منتجات مشابهة"
          title="بدائل من نفس الفئة أو نفس الاستخدام."
          description="لمساعدة المستخدم على اتخاذ قرار أذكى دون مغادرة المسار."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </Container>
    </div>
  );
}
