import Image from "next/image";
import Link from "next/link";

import type {
  Brand,
  Category,
  OfferCard,
  RoomCollection,
  StoreBundle,
  StoreProduct,
  Testimonial,
  TrustPoint,
} from "@/app/_lib/catalog";
import { footerNavigation } from "@/app/_lib/catalog";
import { formatCurrency } from "@/app/_lib/utils";
import {
  BoltIcon,
  CheckIcon,
  ClockIcon,
  CreditCardIcon,
  LocationIcon,
  LogoMarkIcon,
  PhoneIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
} from "@/app/_components/icons";
import {
  AddBundleToCartButton,
  ProductActionBar,
  WishlistFloatingButton,
} from "@/app/_components/store-actions";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-4 sm:px-5 lg:px-7 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold tracking-[0.24em] text-[var(--brand-primary)]">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 md:text-[2rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-[var(--brand-primary)]/30"
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
      {items.map((item, index) => (
        <div key={`${item.label}-${index}`} className="flex items-center gap-2">
          {item.href ? (
            <Link href={item.href} className="transition hover:text-slate-900">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-slate-900">{item.label}</span>
          )}
          {index < items.length - 1 ? <span>/</span> : null}
        </div>
      ))}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  primaryAction,
  secondaryAction,
  chips,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  primaryAction?: { href: string; label: string };
  secondaryAction?: { href: string; label: string };
  chips?: string[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden rounded-[34px] border border-black/6 bg-[radial-gradient(circle_at_top_right,_rgba(13,148,136,0.18),_transparent_36%),linear-gradient(135deg,_#ffffff,_#f4f8fb)] px-5 py-7 shadow-[0_18px_72px_rgba(15,23,42,0.06)] sm:px-7 lg:px-8 lg:py-8">
      <div className="grid gap-7 lg:grid-cols-[1fr_0.92fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--brand-primary)]">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-slate-950 md:text-[3.2rem]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-[15px]">
            {description}
          </p>

          {chips?.length ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[var(--brand-primary)]/15 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-slate-700"
                >
                  {chip}
                </span>
              ))}
            </div>
          ) : null}

          {(primaryAction || secondaryAction) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {primaryAction ? (
                <Link
                  href={primaryAction.href}
                  className="rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-strong)]"
                >
                  {primaryAction.label}
                </Link>
              ) : null}
              {secondaryAction ? (
                <Link
                  href={secondaryAction.href}
                  className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-slate-800"
                >
                  {secondaryAction.label}
                </Link>
              ) : null}
            </div>
          )}

          {children}
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[36px] bg-[radial-gradient(circle,_rgba(245,158,11,0.18),_transparent_60%)] blur-3xl" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/60 bg-white/60 p-2 shadow-2xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[26px]">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PriceBlock({ product }: { product: StoreProduct }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2.5">
      <span className="text-xl font-bold text-[var(--brand-dark)]">
        {formatCurrency(product.price)}
      </span>
      {product.oldPrice ? (
        <span className="text-sm text-slate-400 line-through">
          {formatCurrency(product.oldPrice)}
        </span>
      ) : null}
    </div>
  );
}

export function ProductCard({ product }: { product: StoreProduct }) {
  return (
    <article className="group overflow-hidden rounded-[26px] border border-black/6 bg-white shadow-[0_14px_48px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-[0_22px_72px_rgba(15,23,42,0.1)]">
      <div className="relative aspect-[1.18/0.9] overflow-hidden bg-[var(--surface-soft)]">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {product.badge ? (
              <span className="rounded-full bg-slate-950/88 px-3 py-1 text-[11px] font-semibold text-white">
                {product.badge}
              </span>
            ) : null}
            {product.discountPercentage > 0 ? (
              <span className="rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold text-rose-600">
                خصم {product.discountPercentage}%
              </span>
            ) : null}
          </div>
          <WishlistFloatingButton product={product} />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-primary)]">
            {product.brand.name}
          </p>
          {product.flags.newArrival ? (
            <span className="rounded-full bg-[var(--brand-secondary-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--brand-secondary)]">
              جديد
            </span>
          ) : null}
        </div>
        <Link
          href={`/product/${product.slug}`}
          className="mt-2 block line-clamp-2 text-lg font-semibold leading-7 text-slate-950"
        >
          {product.name}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <StarIcon className="size-3.5 text-amber-500" />
            {product.rating}
          </span>
          <span>{product.reviewCount} تقييم</span>
          <span>{product.stockLabel}</span>
        </div>

        <PriceBlock product={product} />

        {product.monthlyInstallment ? (
          <p className="mt-2 text-xs font-medium text-slate-500">
            يبدأ من {formatCurrency(product.monthlyInstallment)} شهريًا
          </p>
        ) : null}

        <div className="mt-4">
          <ProductActionBar product={product} />
        </div>
      </div>
    </article>
  );
}

export function CategoryCard({ category }: { category: Category }) {
  const footerLabel =
    category.subcategories.length > 0
      ? `${category.subcategories.length} أقسام فرعية`
      : "ادخل القسم";

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group overflow-hidden rounded-[26px] border border-black/6 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[1.35/0.9] overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 30vw"
        />
      </div>
      <div className="p-4">
        <p className="text-base font-semibold text-slate-950">{category.name}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
          {category.description}
        </p>
        <p className="mt-3 text-[11px] font-semibold tracking-[0.18em] text-[var(--brand-primary)]">
          {footerLabel}
        </p>
      </div>
    </Link>
  );
}

export function BundleCard({ bundle }: { bundle: StoreBundle }) {
  return (
    <article
      id={bundle.slug}
      className="overflow-hidden rounded-[32px] border border-black/6 bg-white shadow-sm"
    >
      <div className="grid gap-0 lg:grid-cols-[0.8fr_1fr]">
        <div className="relative min-h-[260px]">
          <Image
            src={bundle.image}
            alt={bundle.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 35vw"
          />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[var(--brand-secondary-soft)] px-4 py-2 text-xs font-bold text-[var(--brand-secondary)]">
              {bundle.badge}
            </span>
            <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
              وفر {formatCurrency(bundle.savings)}
            </span>
          </div>
          <h3 className="mt-4 text-2xl font-bold text-slate-950">{bundle.name}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">{bundle.description}</p>
          <p className="mt-4 text-sm font-semibold text-slate-800">{bundle.idealFor}</p>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {bundle.products.map((product) => (
              <div
                key={product.slug}
                className="rounded-[22px] bg-[var(--surface-soft)] px-4 py-3 text-sm text-slate-700"
              >
                {product.name}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-[var(--brand-dark)]">
              {formatCurrency(bundle.price)}
            </span>
            <span className="text-sm text-slate-400 line-through">
              {formatCurrency(bundle.oldPrice)}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <AddBundleToCartButton bundle={bundle} />
            <Link
              href={`/offers`}
              className="rounded-full border border-black/10 px-4 py-3 text-sm font-semibold text-slate-700"
            >
              اعرف تفاصيل التوفير
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group overflow-hidden rounded-[26px] border border-black/6 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[1.4/0.72] overflow-hidden bg-[var(--surface-soft)]">
        <Image
          src={brand.heroImage}
          alt={brand.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>
      <div className="p-4">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--brand-primary)]">
          {brand.tagline}
        </p>
        <h3 className="mt-2 text-xl font-bold text-slate-950">{brand.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{brand.description}</p>
        <p className="mt-3 text-sm font-semibold leading-6 text-slate-800">{brand.promise}</p>
      </div>
    </Link>
  );
}

export function OfferPanel({ offer }: { offer: OfferCard }) {
  return (
    <Link
      href={offer.href}
      className="rounded-[28px] border border-black/6 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-secondary)]">
        {offer.accent}
      </p>
      <h3 className="mt-3 text-2xl font-bold text-slate-950">{offer.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{offer.description}</p>
      <p className="mt-6 text-sm font-semibold text-[var(--brand-primary)]">{offer.cta}</p>
    </Link>
  );
}

export function RoomCollectionCard({ room }: { room: RoomCollection }) {
  return (
    <Link
      href={room.href}
      className="group overflow-hidden rounded-[26px] border border-black/6 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[1.35/0.9] overflow-hidden">
        <Image
          src={room.image}
          alt={room.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-slate-950">{room.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{room.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {room.highlights.map((item) => (
            <span
              key={item}
              className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-[11px] font-semibold text-slate-700"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="rounded-[30px] border border-black/6 bg-white p-6 shadow-sm">
      <div className="flex gap-1 text-amber-500">
        {Array.from({ length: item.rating }).map((_, index) => (
          <StarIcon key={index} className="size-4 fill-current" />
        ))}
      </div>
      <h3 className="mt-4 text-xl font-bold text-slate-950">{item.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{item.quote}</p>
      <p className="mt-5 text-sm font-semibold text-slate-900">{item.name}</p>
      <p className="text-sm text-slate-500">{item.city}</p>
    </article>
  );
}

export function TrustGrid({ items }: { items: TrustPoint[] }) {
  const icons = [ShieldIcon, TruckIcon, CreditCardIcon, BoltIcon];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => {
        const Icon = icons[index % icons.length];

        return (
          <div
            key={item.title}
            className="rounded-[28px] border border-black/6 bg-white p-6 shadow-sm"
          >
            <div className="inline-flex rounded-2xl bg-[var(--surface-soft)] p-3 text-[var(--brand-primary)]">
              <Icon className="size-5" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-950">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}

export function ProductSpecsTable({ product }: { product: StoreProduct }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/6 bg-white shadow-sm">
      <div className="grid gap-px bg-black/6 md:grid-cols-2">
        {product.specs.map((spec) => (
          <div key={spec.label} className="flex items-center justify-between bg-white p-4 text-sm">
            <span className="font-medium text-slate-500">{spec.label}</span>
            <span className="font-semibold text-slate-900">{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewList({
  items,
}: {
  items: {
    id: string;
    name: string;
    role: string;
    title: string;
    content: string;
    rating: number;
    verified: boolean;
    dateLabel: string;
  }[];
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-[28px] border border-black/6 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-slate-950">{item.name}</p>
              <p className="text-sm text-slate-500">
                {item.role} {item.verified ? "• شراء موثق" : ""}
              </p>
            </div>
            <div className="flex gap-1 text-amber-500">
              {Array.from({ length: item.rating }).map((_, index) => (
                <StarIcon key={index} className="size-4 fill-current" />
              ))}
            </div>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-950">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">{item.content}</p>
          <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-slate-400">
            {item.dateLabel}
          </p>
        </article>
      ))}
    </div>
  );
}

export function StatStrip({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <div className="grid gap-4 rounded-[30px] border border-black/6 bg-white p-5 shadow-sm sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-[22px] bg-[var(--surface-soft)] p-4">
          <p className="text-2xl font-bold text-slate-950">{item.value}</p>
          <p className="mt-2 text-sm text-slate-500">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/6 bg-[var(--brand-dark)] py-14 text-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_repeat(3,0.8fr)]">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-[18px] bg-white/10 text-white">
                <LogoMarkIcon className="size-5" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.32em] text-white/55">
                  كهربا
                </p>
                <p className="mt-1 text-xl font-black tracking-tight text-white">الصقور</p>
              </div>
            </div>
            <h2 className="mt-4 text-3xl font-bold">أجهزة منزلية بثقة الشراء الواضح.</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
              متجر عربي يمين إلى يسار مصمم لتجربة شراء نظيفة وراقية، مع طبقة بيانات
              منظمة، واجهات واضحة، وصفحات منتجات تبني الثقة قبل الدفع.
            </p>

            <div className="mt-6 space-y-3 text-sm text-white/75">
              <p className="flex items-center gap-2">
                <PhoneIcon className="size-4" />
                19555
              </p>
              <p className="flex items-center gap-2">
                <LocationIcon className="size-4" />
                خدمة تغطي المدن الرئيسية والشحن الكبير حسب المنطقة
              </p>
              <p className="flex items-center gap-2">
                <ClockIcon className="size-4" />
                يوميًا من 10 صباحًا حتى 10 مساءً
              </p>
            </div>
          </div>

          <FooterColumn title="التصفح" items={footerNavigation.browse} />
          <FooterColumn title="الدعم" items={footerNavigation.support} />
          <FooterColumn title="السياسات" items={footerNavigation.policies} />
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>جميع الحقوق محفوظة © الصقور 2026</p>
          <p>تجربة عربية كاملة مع دعم يمين إلى يسار ومهيأة للربط المباشر بواجهات بيانات حقيقية.</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block text-sm text-white/70 transition hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function InfoChecklist({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex items-start gap-3 rounded-[22px] bg-white px-4 py-4 text-sm text-slate-700 shadow-sm"
        >
          <span className="mt-0.5 inline-flex rounded-full bg-emerald-50 p-1 text-emerald-600">
            <CheckIcon className="size-4" />
          </span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
