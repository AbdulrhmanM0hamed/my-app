import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs, Container, PageHero, ProductCard } from "@/app/_components/storefront";
import { getBrands, getCategories, getProducts } from "@/app/_lib/catalog";
import { pickFirstValue } from "@/app/_lib/utils";

export const metadata: Metadata = {
  title: "المتجر",
  description:
    "تصفح كل الأجهزة المنزلية والإلكترونيات مع البحث، الفلاتر، الترتيب، والعروض.",
};

type ShopPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    category?: string | string[];
    subcategory?: string | string[];
    brand?: string | string[];
    sort?: string | string[];
  }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const search = pickFirstValue(params.search);
  const category = pickFirstValue(params.category);
  const subcategory = pickFirstValue(params.subcategory);
  const brand = pickFirstValue(params.brand);
  const sort = pickFirstValue(params.sort);

  const [products, categories, brands] = await Promise.all([
    getProducts({
      search,
      category,
      subcategory,
      brand,
      sort,
    }),
    getCategories(),
    getBrands(),
  ]);

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <Breadcrumbs items={[{ href: "/", label: "الرئيسية" }, { label: "المتجر" }]} />
        <PageHero
          eyebrow="المتجر"
          title="كل المنتجات في مكان واحد مع تجربة تصفية واضحة."
          description="ابحث حسب الماركة أو الفئة أو القسم الفرعي، ثم فرز النتائج حسب السعر أو الخصم أو التقييم."
          image="https://images.pexels.com/photos/7027762/pexels-photo-7027762.jpeg?auto=compress&cs=tinysrgb&w=1400"
          chips={[
            `${products.length} نتيجة`,
            category ? "تصفية حسب فئة" : "كل الفئات",
            brand ? "تصفية حسب الماركة" : "كل الماركات",
          ]}
        />
      </Container>

      <Container className="mt-10">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="h-fit rounded-[32px] border border-black/6 bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold text-slate-950">تصفية وترتيب</p>

            <form className="mt-5 space-y-5">
              <label className="block text-sm text-slate-600">
                ابحث عن منتج
                <input
                  name="search"
                  defaultValue={search}
                  placeholder="مثل: شاشة 65 بوصة"
                  className="mt-2 w-full rounded-[20px] border border-black/10 bg-[var(--surface-soft)] px-4 py-3 outline-none"
                />
              </label>

              <label className="block text-sm text-slate-600">
                الفئة الرئيسية
                <select
                  name="category"
                  defaultValue={category ?? ""}
                  className="mt-2 w-full rounded-[20px] border border-black/10 bg-[var(--surface-soft)] px-4 py-3 outline-none"
                >
                  <option value="">كل الفئات</option>
                  {categories.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm text-slate-600">
                الماركة
                <select
                  name="brand"
                  defaultValue={brand ?? ""}
                  className="mt-2 w-full rounded-[20px] border border-black/10 bg-[var(--surface-soft)] px-4 py-3 outline-none"
                >
                  <option value="">كل الماركات</option>
                  {brands.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm text-slate-600">
                الترتيب
                <select
                  name="sort"
                  defaultValue={sort ?? ""}
                  className="mt-2 w-full rounded-[20px] border border-black/10 bg-[var(--surface-soft)] px-4 py-3 outline-none"
                >
                  <option value="">الأكثر مناسبة</option>
                  <option value="price-asc">السعر: من الأقل إلى الأعلى</option>
                  <option value="price-desc">السعر: من الأعلى إلى الأقل</option>
                  <option value="rating">الأعلى تقييمًا</option>
                  <option value="discount">الأكثر خصمًا</option>
                  <option value="newest">الأحدث وصولًا</option>
                </select>
              </label>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
                >
                  تطبيق
                </button>
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-slate-700"
                >
                  إعادة ضبط
                </Link>
              </div>
            </form>

            <div className="mt-6 rounded-[26px] bg-[var(--surface-soft)] p-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">المقارنة السريعة</p>
              <p className="mt-2">
                أضف أي منتج للمقارنة من البطاقات، ثم اذهب إلى صفحة{" "}
                <Link href="/compare" className="font-bold text-[var(--brand-primary)]">
                  المقارنة
                </Link>{" "}
                لرؤية المواصفات جنبًا إلى جنب.
              </p>
            </div>
          </aside>

          <section>
            <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-black/6 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-950">نتائج المتجر</p>
                <p className="mt-2 text-sm text-slate-600">
                  {products.length} منتج متاح وفق الفلاتر الحالية.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {search ? (
                  <span className="rounded-full bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold text-slate-700">
                    بحث: {search}
                  </span>
                ) : null}
                {category ? (
                  <span className="rounded-full bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold text-slate-700">
                    فئة محددة
                  </span>
                ) : null}
                {brand ? (
                  <span className="rounded-full bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold text-slate-700">
                    ماركة محددة
                  </span>
                ) : null}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
