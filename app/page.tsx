import {
  BrandCard,
  BundleCard,
  CategoryCard,
  Container,
  OfferPanel,
  PageHero,
  ProductCard,
  RoomCollectionCard,
  SectionHeading,
  StatStrip,
  TestimonialCard,
  TrustGrid,
} from "@/app/_components/storefront";
import { getHomepagePayload } from "@/app/_lib/catalog";

export default async function Home() {
  const data = await getHomepagePayload();

  return (
    <div className="pb-20">
      <Container className="pt-8">
        <PageHero
          eyebrow={data.hero.eyebrow}
          title={data.hero.title}
          description={data.hero.description}
          image={data.hero.heroImage}
          primaryAction={data.hero.primaryCta}
          secondaryAction={data.hero.secondaryCta}
          chips={[
            "تجربة يمين إلى يسار كاملة",
            "بطاقات أسعار واضحة",
            "تقسيط إلكتروني",
            "باقات ترفع قيمة السلة",
          ]}
        >
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {data.hero.floatingCards.map((card) => (
              <div
                key={card.title}
                className="rounded-[24px] border border-white/70 bg-white/80 p-4 shadow-sm"
              >
                <p className="text-sm font-semibold text-slate-950">{card.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{card.description}</p>
              </div>
            ))}
          </div>
        </PageHero>
      </Container>

      <Container className="mt-8">
        <StatStrip items={data.stats} />
      </Container>

      <Container className="mt-14">
        <SectionHeading
          eyebrow="فلاش أوفر"
          title="عروض محدودة الوقت تقرّب قرار الشراء."
          description="منتجات عليها طلب مرتفع مع خصومات فعلية ورسائل واضحة حول التوفير والدفعات الشهرية."
          action={{ href: "/offers", label: "كل العروض" }}
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {data.flashDeals.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="الفئات الرئيسية"
          title="هندسة تصنيفات قابلة للتوسع وسهلة الفهم."
          description="كل فئة رئيسية تقود إلى أقسام فرعية واضحة، مع إمكانية النمو لاحقًا دون إعادة هيكلة المتجر."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {data.categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="باقات جاهزة"
          title="ارفع قيمة السلة بباقة مفهومة بدل قرارات شراء متفرقة."
          description="باقات مبنية على سيناريوهات استخدام حقيقية مثل تجهيز البيت الجديد، الصيف، أو ركن القهوة."
          action={{ href: "/bundles", label: "كل الباقات" }}
        />
        <div className="grid gap-6">
          {data.bundles.map((bundle) => (
            <BundleCard key={bundle.slug} bundle={bundle} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="فرص تسويقية"
          title="لوحات عروض جاهزة لزيادة التحويل والوضوح."
          description="رسائل تسويقية قصيرة، قوية، ومباشرة تساعد على دفع المستخدم للخطوة التالية."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {data.offerCards.map((offer) => (
            <OfferPanel key={offer.title} offer={offer} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="الأكثر مبيعًا"
          title="منتجات عليها ثقة مرتفعة وتقييمات قوية."
          description="التركيز هنا على المنتجات الأكثر جاهزية للتحويل بفضل الطلب المرتفع ووضوح عرض القيمة."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.bestSellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <div className="grid gap-6 xl:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="جديد في المتجر"
              title="وصل حديثًا"
              description="منتجات جديدة مع نسخ عرض واضحة ومهيأة للربط بواجهة بيانات حقيقية لاحقًا."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {data.newArrivals.slice(0, 4).map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="رائج الآن"
              title="الأقرب لاهتمامات المتسوقين"
              description="منتجات مناسبة للحملات الموسمية ورفع سرعة الاكتشاف داخل المتجر."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {data.trending.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="موصى به"
          title="اقتراحات مبنية على الاستخدام المنزلي الحقيقي."
          description="اكتشاف أسرع حسب الغرفة أو حسب سيناريو الاستخدام بدل التشتت بين منتجات متشابهة."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {data.recommended.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="تسوّق حسب الغرفة"
          title="مسارات شراء طبيعية للعائلات والبيت."
          description="بدل البحث العام فقط، يمكن للمستخدم التسوق وفق مساحة الاستخدام داخل المنزل."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {data.roomCollections.map((room) => (
            <RoomCollectionCard key={room.slug} room={room} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="الماركات المميزة"
          title="أسماء موثوقة مع صفحات عرض قابلة للتوسع."
          description="صفحات الماركات تساعد المستخدم على التجميع السريع للخيارات ضمن نفس الثقة التصنيعية."
          action={{ href: "/brands", label: "جميع الماركات" }}
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {data.brands.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="الثقة والخدمة"
          title="لغة تصميم تبني الأمان من أول نظرة."
          description="الهدف ليس فقط عرض المنتج، بل جعل العميل يشعر أن المتجر منظم واحترافي وآمن عند الشراء."
        />
        <TrustGrid items={data.trustPoints} />
      </Container>

      <Container className="mt-16">
        <SectionHeading
          eyebrow="آراء العملاء"
          title="انطباعات حقيقية تدعم الثقة قبل إتمام الطلب."
          description="المراجعات تظهر داخل الصفحة الرئيسية وصفحات المنتجات لتقليل التردد وتعزيز المصداقية."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {data.testimonials.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
      </Container>

      <Container className="mt-16">
        <section className="overflow-hidden rounded-[36px] border border-black/6 bg-[linear-gradient(135deg,_#0f172a,_#15304a)] p-8 text-white shadow-2xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-white/65">
                النشرة والعروض
              </p>
              <h2 className="mt-4 text-4xl font-bold">
                ابقَ قريبًا من التخفيضات، الباقات، ووصول المنتجات الجديدة.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-8 text-white/75">
                هذا القسم مصمم ليكون جاهزًا لاحقًا للربط مع خدمة بريدية أو نظام إدارة فعلي دون
                تغيير في الهيكل البصري.
              </p>
            </div>
            <form className="rounded-[30px] bg-white/8 p-5 backdrop-blur">
              <label className="block text-sm text-white/80">
                البريد الإلكتروني
                <input
                  className="mt-2 w-full rounded-[22px] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40"
                  placeholder="اكتب بريدك الإلكتروني"
                />
              </label>
              <button
                type="button"
                className="mt-4 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950"
              >
                اشترك الآن
              </button>
            </form>
          </div>
        </section>
      </Container>
    </div>
  );
}
