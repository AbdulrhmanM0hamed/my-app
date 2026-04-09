"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import type { Category, NavItem } from "@/app/_lib/catalog";
import { topNotice } from "@/app/_lib/content";
import {
  BoltIcon,
  BuiltInIcon,
  CartIcon,
  CleaningIcon,
  CloseIcon,
  ComfortIcon,
  CompareIcon,
  CoolingIcon,
  EntertainmentIcon,
  HeartIcon,
  KitchenIcon,
  LogoMarkIcon,
  MenuIcon,
  PersonalCareIcon,
  SearchIcon,
  SmallApplianceIcon,
  UserIcon,
} from "@/app/_components/icons";
import { useStore } from "@/app/_components/store-provider";

const CATEGORY_ICON_BY_SLUG: Record<string, typeof BoltIcon> = {
  "kitchen-appliances": KitchenIcon,
  "cleaning-appliances": CleaningIcon,
  "cooling-appliances": CoolingIcon,
  "home-comfort": ComfortIcon,
  entertainment: EntertainmentIcon,
  "personal-care": PersonalCareIcon,
  "small-appliances": SmallApplianceIcon,
  "built-in-appliances": BuiltInIcon,
};

export function SiteHeader({
  navigation,
  categories,
}: {
  navigation: NavItem[];
  categories: Category[];
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, wishlistCount, compareCount } = useStore();

  return (
    <header className="sticky top-0 z-50 border-b border-black/6 bg-white/92 backdrop-blur-xl">
      <div className="bg-[var(--brand-dark)] py-2 text-center text-xs font-medium text-white/80">
        {topNotice}
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-5 lg:px-7">
        <div className="flex items-center gap-3 py-3.5">
          <button
            type="button"
            className="inline-flex rounded-full border border-black/10 p-2.5 text-slate-700 lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
            aria-label="فتح القائمة"
          >
            {isOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>

          <BrandWordmark />

          <form
            action="/shop"
            className="hidden flex-1 items-center gap-3 rounded-full border border-black/8 bg-[var(--surface-soft)] px-4 py-2.5 lg:flex"
          >
            <SearchIcon className="size-5 text-slate-400" />
            <input
              name="search"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              placeholder="ابحث عن ثلاجة، مكيف، شاشة، مكنسة..."
            />
            <button
              type="submit"
              className="rounded-full bg-[var(--brand-primary)] px-4 py-2 text-sm font-semibold text-white"
            >
              بحث
            </button>
          </form>

          <nav className="hidden items-center gap-1 xl:flex">
            {navigation.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
                      : "text-slate-600 hover:bg-[var(--surface-soft)] hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mr-auto flex items-center gap-1.5 lg:mr-0">
            <HeaderIcon href="/compare" count={compareCount} label="المقارنة">
              <CompareIcon className="size-5" />
            </HeaderIcon>
            <HeaderIcon href="/wishlist" count={wishlistCount} label="المفضلة">
              <HeartIcon className="size-5" />
            </HeaderIcon>
            <HeaderIcon href="/cart" count={cartCount} label="السلة">
              <CartIcon className="size-5" />
            </HeaderIcon>
            <HeaderIcon href="/account" label="حسابي">
              <UserIcon className="size-5" />
            </HeaderIcon>
          </div>
        </div>

        <div className="hidden gap-2 overflow-x-auto pb-3 lg:flex">
          {categories.map((category) => (
            <CategoryShortcut key={category.slug} category={category} />
          ))}
        </div>

        {isOpen ? (
          <div className="space-y-3 border-t border-black/6 py-4 lg:hidden">
            <form
              action="/shop"
              className="flex items-center gap-3 rounded-full border border-black/8 bg-[var(--surface-soft)] px-4 py-3"
            >
              <SearchIcon className="size-5 text-slate-400" />
              <input
                name="search"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                placeholder="ابحث عن المنتج المناسب"
              />
            </form>

            <div className="grid gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-[20px] bg-[var(--surface-soft)] px-4 py-3 text-sm font-semibold text-slate-700"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="grid gap-2 pt-2 sm:grid-cols-2">
              {categories.map((category) => (
                <CategoryShortcut
                  key={category.slug}
                  category={category}
                  compact={false}
                  onClick={() => setIsOpen(false)}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}

function BrandWordmark() {
  return (
    <Link href="/" className="flex min-w-fit items-center gap-3">
      <span className="inline-flex size-11 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,var(--brand-primary),var(--brand-primary-strong))] text-white shadow-[0_12px_28px_rgba(15,118,110,0.22)]">
        <LogoMarkIcon className="size-5" />
      </span>
      <span className="leading-none">
        <span className="block text-[10px] font-extrabold tracking-[0.32em] text-[var(--brand-primary)]">
          كهربا
        </span>
        <span className="mt-1 block text-[1.32rem] font-black tracking-tight text-slate-950">
          الصقور
        </span>
      </span>
    </Link>
  );
}

function CategoryShortcut({
  category,
  compact = true,
  onClick,
}: {
  category: Category;
  compact?: boolean;
  onClick?: () => void;
}) {
  const Icon = CATEGORY_ICON_BY_SLUG[category.slug] ?? BoltIcon;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-black/8 bg-white text-slate-700 transition hover:border-[var(--brand-primary)]/25 hover:text-slate-950 ${
        compact ? "px-3.5 py-2 text-sm font-medium" : "px-4 py-3 text-sm font-semibold"
      }`}
      onClick={onClick}
    >
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
        <Icon className="size-4" />
      </span>
      <span>{compact ? category.shortName : category.name}</span>
    </Link>
  );
}

function HeaderIcon({
  href,
  count,
  label,
  children,
}: {
  href: string;
  count?: number;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="relative inline-flex rounded-full border border-black/8 bg-white p-2.5 text-slate-700 transition hover:border-[var(--brand-primary)]/20 hover:text-slate-950"
    >
      {children}
      {count ? (
        <span className="absolute -left-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-[var(--brand-primary)] px-1.5 py-0.5 text-[10px] font-bold text-white">
          {count}
        </span>
      ) : null}
    </Link>
  );
}
