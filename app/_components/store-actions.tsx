"use client";

import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import type { StoreBundle, StoreProduct } from "@/app/_lib/catalog";
import { formatCurrency } from "@/app/_lib/utils";
import {
  ApplePayIcon,
  BoltIcon,
  CartIcon,
  CompareIcon,
  CreditCardIcon,
  HeartIcon,
  MastercardIcon,
  MeezaIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  TrashIcon,
  TruckIcon,
  VisaIcon,
  WalletIcon,
} from "@/app/_components/icons";
import { useStore } from "@/app/_components/store-provider";

function ProductActionButton({
  children,
  className,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  className: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export function WishlistFloatingButton({
  product,
  className = "",
}: {
  product: StoreProduct;
  className?: string;
}) {
  const { toggleWishlist, wishlist } = useStore();
  const inWishlist = wishlist.includes(product.slug);

  return (
    <button
      type="button"
      aria-label={inWishlist ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
      className={`inline-flex size-10 items-center justify-center rounded-full border border-white/70 shadow-lg backdrop-blur transition ${
        inWishlist
          ? "bg-[var(--brand-accent)] text-white"
          : "bg-white/92 text-slate-700 hover:border-[var(--brand-accent)]/25 hover:text-[var(--brand-accent)]"
      } ${className}`}
      onClick={() => toggleWishlist(product.slug, product.name)}
    >
      <HeartIcon className="size-4" />
    </button>
  );
}

export function ProductActionBar({
  product,
  expanded = false,
}: {
  product: StoreProduct;
  expanded?: boolean;
}) {
  const { addToCart, toggleWishlist, toggleCompare, wishlist, compare } = useStore();

  const inWishlist = wishlist.includes(product.slug);
  const inCompare = compare.includes(product.slug);

  if (expanded) {
    return (
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ProductActionButton
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-strong)]"
          onClick={() => addToCart(product.slug, 1, product.name)}
        >
          <CartIcon className="size-4" />
          أضف إلى السلة
        </ProductActionButton>

        <ProductActionButton
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition ${
            inWishlist
              ? "border-[var(--brand-accent)] bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]"
              : "border-black/10 bg-white text-slate-700 hover:border-[var(--brand-accent)]/35 hover:text-[var(--brand-accent)]"
          }`}
          onClick={() => toggleWishlist(product.slug, product.name)}
        >
          <HeartIcon className="size-4" />
          {inWishlist ? "في المفضلة" : "أضف للمفضلة"}
        </ProductActionButton>

        <ProductActionButton
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition ${
            inCompare
              ? "border-[var(--brand-secondary)] bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)]"
              : "border-black/10 bg-white text-slate-700 hover:border-[var(--brand-secondary)]/35 hover:text-[var(--brand-secondary)]"
          }`}
          onClick={() => toggleCompare(product.slug, product.name)}
        >
          <CompareIcon className="size-4" />
          {inCompare ? "ضمن المقارنة" : "أضف للمقارنة"}
        </ProductActionButton>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <ProductActionButton
        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--brand-primary)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--brand-primary-strong)]"
        onClick={() => addToCart(product.slug, 1, product.name)}
      >
        <CartIcon className="size-4" />
        أضف للسلة
      </ProductActionButton>

      <ProductActionButton
        className={`inline-flex h-10 items-center justify-center gap-1 rounded-full border px-3 text-xs font-semibold transition ${
          inCompare
            ? "border-[var(--brand-secondary)] bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)]"
            : "border-black/10 bg-white text-slate-600 hover:border-[var(--brand-secondary)]/35 hover:text-[var(--brand-secondary)]"
        }`}
        onClick={() => toggleCompare(product.slug, product.name)}
      >
        <CompareIcon className="size-4" />
        <span className="hidden sm:inline">{inCompare ? "مقارن" : "قارن"}</span>
      </ProductActionButton>
    </div>
  );
}

export function AddBundleToCartButton({ bundle }: { bundle: StoreBundle }) {
  const { addToCart } = useStore();

  return (
    <button
      type="button"
      className="inline-flex items-center justify-center rounded-full bg-[var(--brand-dark)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900"
      onClick={() => {
        bundle.products.forEach((product) => addToCart(product.slug, 1, product.name));
      }}
    >
      أضف مكونات الباقة إلى السلة
    </button>
  );
}

export function CartPageClient({ products }: { products: StoreProduct[] }) {
  const { cart, updateQuantity, removeFromCart } = useStore();

  const items = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.slug === item.slug),
    }))
    .filter(
      (item): item is typeof item & { product: StoreProduct } => Boolean(item.product),
    );

  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const savings = items.reduce((total, item) => {
    if (!item.product.oldPrice) {
      return total;
    }

    return total + (item.product.oldPrice - item.product.price) * item.quantity;
  }, 0);
  const shipping = subtotal > 10000 || items.length === 0 ? 0 : 250;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="rounded-[30px] border border-dashed border-black/10 bg-white p-10 text-center shadow-sm">
        <p className="text-xl font-semibold text-slate-900">السلة فارغة حاليًا</p>
        <p className="mt-3 text-sm text-slate-600">
          ابدأ من العروض أو الباقات أو صفحة المتجر لإضافة المنتجات التي تناسب بيتك.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/shop"
            className="rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
          >
            اذهب إلى المتجر
          </Link>
          <Link
            href="/bundles"
            className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-slate-700"
          >
            تصفح الباقات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.38fr_0.62fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.slug}
            className="rounded-[26px] border border-black/6 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={`/product/${item.slug}`}
                className="relative block aspect-square w-full max-w-[112px] overflow-hidden rounded-[22px] bg-[var(--surface-soft)]"
              >
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-primary)]">
                      {item.product.brand.name}
                    </p>
                    <Link
                      href={`/product/${item.slug}`}
                      className="mt-1 block text-base font-semibold leading-7 text-slate-900"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.product.category.name} • {item.product.stockLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="حذف المنتج"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
                    onClick={() => removeFromCart(item.slug)}
                  >
                    <TrashIcon className="size-4" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[var(--surface-soft)] p-1">
                    <button
                      type="button"
                      aria-label="زيادة الكمية"
                      className="inline-flex size-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition hover:text-[var(--brand-primary)]"
                      onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                    >
                      <PlusIcon className="size-4" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="تقليل الكمية"
                      className="inline-flex size-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition hover:text-[var(--brand-primary)]"
                      onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                    >
                      <MinusIcon className="size-4" />
                    </button>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-slate-500">
                      {formatCurrency(item.product.price)} للقطعة
                    </p>
                    <p className="mt-1 text-lg font-bold text-[var(--brand-dark)]">
                      {formatCurrency(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[30px] border border-black/6 bg-white p-5 shadow-sm">
        <p className="text-lg font-semibold text-slate-900">ملخص الطلب</p>
        <div className="mt-5 space-y-3 text-sm text-slate-600">
          <div className="flex items-center justify-between">
            <span>إجمالي المنتجات</span>
            <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>التوفير الحالي</span>
            <span className="font-semibold text-emerald-600">{formatCurrency(savings)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>الشحن</span>
            <span className="font-semibold text-slate-900">
              {shipping === 0 ? "مجاني" : formatCurrency(shipping)}
            </span>
          </div>
          <div className="h-px bg-black/6" />
          <div className="flex items-center justify-between text-base">
            <span className="font-semibold text-slate-900">الإجمالي النهائي</span>
            <span className="font-bold text-[var(--brand-dark)]">{formatCurrency(total)}</span>
          </div>
        </div>

        <div className="mt-5 rounded-[22px] bg-[var(--surface-soft)] p-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">كوبون تجريبي</p>
          <p className="mt-2">
            استخدم الرمز <span className="font-bold">SAQOUR10</span> للحصول على عرض خاص
            عند الربط الفعلي مع بوابة الدفع ونظام الكوبونات.
          </p>
        </div>

        <div className="mt-5 rounded-[22px] border border-black/6 bg-white p-4">
          <p className="text-sm font-semibold text-slate-900">وسائل الدفع المتاحة</p>
          <div className="mt-3 flex flex-wrap gap-2 text-slate-700">
            <PaymentLogo icon={<VisaIcon className="h-5 w-11" />} label="Visa" />
            <PaymentLogo icon={<MastercardIcon className="h-5 w-11" />} label="Mastercard" />
            <PaymentLogo icon={<MeezaIcon className="h-5 w-11" />} label="Meeza" />
            <PaymentLogo icon={<ApplePayIcon className="size-5" />} label="Apple Pay" />
          </div>
        </div>

        <div className="mt-5 grid gap-2">
          <div className="flex items-center gap-2 rounded-[18px] bg-[var(--surface-soft)] px-3 py-3 text-sm text-slate-700">
            <ShieldIcon className="size-4 text-[var(--brand-primary)]" />
            دفع إلكتروني آمن وتشفير للبيانات الحساسة.
          </div>
          <div className="flex items-center gap-2 rounded-[18px] bg-[var(--surface-soft)] px-3 py-3 text-sm text-slate-700">
            <TruckIcon className="size-4 text-[var(--brand-primary)]" />
            تنسيق شحن وتركيب للأجهزة الكبيرة عند الحاجة.
          </div>
        </div>

        <Link
          href="/checkout"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
        >
          متابعة إلى الدفع
        </Link>
      </div>
    </div>
  );
}

export function WishlistPageClient({ products }: { products: StoreProduct[] }) {
  const { wishlist, toggleWishlist } = useStore();
  const items = products.filter((product) => wishlist.includes(product.slug));

  if (items.length === 0) {
    return (
      <div className="rounded-[30px] border border-dashed border-black/10 bg-white p-10 text-center shadow-sm">
        <p className="text-xl font-semibold text-slate-900">لا توجد عناصر في المفضلة</p>
        <p className="mt-3 text-sm text-slate-600">
          أضف المنتجات التي تريد الرجوع إليها سريعًا أثناء المقارنة أو قبل قرار الشراء.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((product) => (
        <div
          key={product.slug}
          className="overflow-hidden rounded-[26px] border border-black/6 bg-white shadow-sm"
        >
          <div className="relative aspect-[1.35/1] bg-[var(--surface-soft)]">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 35vw"
            />
          </div>
          <div className="p-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-accent)]">
              {product.brand.name}
            </p>
            <Link
              href={`/product/${product.slug}`}
              className="mt-2 block text-lg font-semibold leading-7 text-slate-900"
            >
              {product.name}
            </Link>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
              {product.shortDescription}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-base font-bold text-[var(--brand-dark)]">
                {formatCurrency(product.price)}
              </span>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[var(--brand-accent)]/35 hover:text-[var(--brand-accent)]"
                onClick={() => toggleWishlist(product.slug, product.name)}
              >
                <TrashIcon className="size-4" />
                إزالة
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ComparePageClient({ products }: { products: StoreProduct[] }) {
  const { compare, toggleCompare } = useStore();
  const items = products.filter((product) => compare.includes(product.slug));

  if (items.length === 0) {
    return (
      <div className="rounded-[30px] border border-dashed border-black/10 bg-white p-10 text-center shadow-sm">
        <p className="text-xl font-semibold text-slate-900">ابدأ المقارنة بين المنتجات</p>
        <p className="mt-3 text-sm text-slate-600">
          يمكنك إضافة حتى 3 منتجات من صفحات العرض أو بطاقات المتجر ثم مراجعتها هنا.
        </p>
      </div>
    );
  }

  const specLabels = Array.from(
    new Set(items.flatMap((product) => product.specs.map((spec) => spec.label))),
  );

  return (
    <div className="overflow-hidden rounded-[30px] border border-black/6 bg-white shadow-sm">
      <div className="grid gap-px bg-black/6 lg:grid-cols-[220px_repeat(3,minmax(0,1fr))]">
        <div className="bg-[var(--surface-soft)] p-5 text-sm font-semibold text-slate-900">
          المواصفة
        </div>
        {items.map((product) => (
          <div key={product.slug} className="bg-white p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="relative size-16 overflow-hidden rounded-[18px] bg-[var(--surface-soft)]">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <button
                type="button"
                className="inline-flex size-9 items-center justify-center rounded-full border border-black/10 text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                onClick={() => toggleCompare(product.slug, product.name)}
              >
                <TrashIcon className="size-4" />
              </button>
            </div>
            <p className="text-sm font-semibold text-[var(--brand-secondary)]">
              {product.brand.name}
            </p>
            <p className="mt-2 text-lg font-semibold leading-7 text-slate-900">
              {product.name}
            </p>
            <p className="mt-2 text-base font-bold text-[var(--brand-dark)]">
              {formatCurrency(product.price)}
            </p>
          </div>
        ))}

        <div className="bg-[var(--surface-soft)] p-5 text-sm font-semibold text-slate-900">
          التقييم
        </div>
        {items.map((product) => (
          <div key={`${product.slug}-rating`} className="bg-white p-5 text-sm text-slate-600">
            {product.rating} / 5
          </div>
        ))}

        <div className="bg-[var(--surface-soft)] p-5 text-sm font-semibold text-slate-900">
          الضمان
        </div>
        {items.map((product) => (
          <div key={`${product.slug}-warranty`} className="bg-white p-5 text-sm text-slate-600">
            {product.warranty}
          </div>
        ))}

        <div className="bg-[var(--surface-soft)] p-5 text-sm font-semibold text-slate-900">
          التوفر
        </div>
        {items.map((product) => (
          <div
            key={`${product.slug}-availability`}
            className="bg-white p-5 text-sm text-slate-600"
          >
            {product.stockLabel}
          </div>
        ))}

        {specLabels.map((label) => (
          <Fragment key={label}>
            <div className="bg-[var(--surface-soft)] p-5 text-sm font-semibold text-slate-900">
              {label}
            </div>
            {items.map((product) => (
              <div
                key={`${product.slug}-${label}`}
                className="bg-white p-5 text-sm text-slate-600"
              >
                {product.specs.find((spec) => spec.label === label)?.value ?? "—"}
              </div>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function CheckoutPageClient({ products }: { products: StoreProduct[] }) {
  const { cart, cartCount } = useStore();

  const items = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.slug === item.slug),
    }))
    .filter(
      (item): item is typeof item & { product: StoreProduct } => Boolean(item.product),
    );

  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const shipping = subtotal > 10000 || items.length === 0 ? 0 : 250;
  const total = subtotal + shipping;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <section className="rounded-[30px] border border-black/6 bg-white p-5 shadow-sm">
          <p className="text-lg font-semibold text-slate-900">بيانات الاستلام</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              "الاسم الكامل",
              "رقم الهاتف",
              "المحافظة",
              "المدينة",
              "العنوان التفصيلي",
              "ملاحظات التوصيل",
            ].map((field) => (
              <label key={field} className="text-sm text-slate-600">
                {field}
                <input
                  className="mt-2 w-full rounded-[18px] border border-black/10 bg-[var(--surface-soft)] px-4 py-3 outline-none"
                  placeholder={field}
                />
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-[30px] border border-black/6 bg-white p-5 shadow-sm">
          <p className="text-lg font-semibold text-slate-900">الشحن والتركيب</p>
          <div className="mt-4 space-y-3">
            {[
              { icon: TruckIcon, label: "شحن قياسي خلال 2 - 4 أيام" },
              { icon: BoltIcon, label: "شحن سريع خلال 24 - 48 ساعة" },
              { icon: ShieldIcon, label: "شحن مع تنسيق تركيب للأجهزة الكبيرة" },
            ].map((option, index) => {
              const Icon = option.icon;

              return (
                <label
                  key={option.label}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-[22px] border border-black/10 px-4 py-4 text-sm text-slate-700"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex rounded-2xl bg-[var(--surface-soft)] p-2 text-[var(--brand-primary)]">
                      <Icon className="size-4" />
                    </span>
                    {option.label}
                  </span>
                  <input
                    defaultChecked={index === 0}
                    type="radio"
                    name="shipping"
                    className="size-4 accent-[var(--brand-primary)]"
                  />
                </label>
              );
            })}
          </div>
        </section>

        <section className="rounded-[30px] border border-black/6 bg-white p-5 shadow-sm">
          <p className="text-lg font-semibold text-slate-900">الدفع الإلكتروني</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              {
                label: "بطاقة بنكية",
                icon: <CreditCardIcon className="size-5" />,
              },
              {
                label: "فيزا / ماستركارد",
                icon: <VisaIcon className="h-5 w-11" />,
              },
              {
                label: "ميزة",
                icon: <MeezaIcon className="h-5 w-11" />,
              },
              {
                label: "Apple Pay",
                icon: <ApplePayIcon className="size-5" />,
              },
              {
                label: "محفظة إلكترونية",
                icon: <WalletIcon className="size-5" />,
              },
              {
                label: "Mastercard",
                icon: <MastercardIcon className="h-5 w-11" />,
              },
            ].map((method, index) => (
              <label
                key={method.label}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-[22px] border border-black/10 px-4 py-4 text-sm text-slate-700"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex min-w-11 items-center justify-center rounded-2xl bg-[var(--surface-soft)] p-2 text-slate-700">
                    {method.icon}
                  </span>
                  {method.label}
                </span>
                <input
                  type="radio"
                  name="payment"
                  defaultChecked={index === 0}
                  className="size-4 accent-[var(--brand-primary)]"
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="rounded-[30px] border border-black/6 bg-white p-5 shadow-sm">
          <p className="text-lg font-semibold text-slate-900">مراجعة السلة</p>
          <div className="mt-4 space-y-3">
            {items.length === 0 ? (
              <p className="text-sm text-slate-600">
                لا توجد منتجات داخل السلة حاليًا، لكن صفحة الدفع جاهزة لربط البوابة
                الإلكترونية.
              </p>
            ) : (
              items.map((item) => (
                <div
                  key={item.slug}
                  className="flex items-center gap-3 rounded-[20px] bg-[var(--surface-soft)] p-3"
                >
                  <div className="relative size-16 overflow-hidden rounded-[16px] bg-white">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 font-semibold text-slate-900">
                      {item.product.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      الكمية: {item.quantity} • {item.product.brand.name}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {formatCurrency(item.product.price * item.quantity)}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-[30px] border border-black/6 bg-white p-5 shadow-sm">
          <div className="space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>عدد القطع</span>
              <span className="font-semibold text-slate-900">{cartCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>إجمالي المنتجات</span>
              <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>الشحن</span>
              <span className="font-semibold text-slate-900">
                {shipping === 0 ? "مجاني" : formatCurrency(shipping)}
              </span>
            </div>
            <div className="h-px bg-black/6" />
            <div className="flex items-center justify-between text-base">
              <span className="font-semibold text-slate-900">المبلغ النهائي</span>
              <span className="font-bold text-[var(--brand-dark)]">{formatCurrency(total)}</span>
            </div>
          </div>

          <div className="mt-5 rounded-[22px] bg-[var(--surface-soft)] p-4 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">أمان الدفع</p>
            <p className="mt-2">
              جميع مدخلات الدفع محمية، ويتم عرض ملخص الطلب وخيارات الشحن قبل التأكيد
              النهائي.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 text-slate-700">
            <PaymentLogo icon={<VisaIcon className="h-5 w-11" />} label="Visa" />
            <PaymentLogo icon={<MastercardIcon className="h-5 w-11" />} label="Mastercard" />
            <PaymentLogo icon={<MeezaIcon className="h-5 w-11" />} label="Meeza" />
            <PaymentLogo icon={<WalletIcon className="size-5" />} label="Wallet" />
          </div>

          <Link
            href="/checkout/confirmation"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
          >
            تأكيد الطلب التجريبي
          </Link>
        </section>
      </div>
    </div>
  );
}

function PaymentLogo({
  icon,
  label,
}: {
  icon: ReactNode;
  label: string;
}) {
  return (
    <span className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-2xl border border-black/8 bg-white px-3 py-2">
      <span className="sr-only">{label}</span>
      {icon}
    </span>
  );
}
