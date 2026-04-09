"use client";

import { createContext, useContext, useEffect, useState } from "react";

import {
  CartIcon,
  CheckCircleIcon,
  CompareIcon,
  HeartIcon,
} from "@/app/_components/icons";

type CartItem = {
  slug: string;
  quantity: number;
};

type ToastTone = "success" | "accent" | "secondary";

type ToastState = {
  id: number;
  message: string;
  tone: ToastTone;
};

type StoreContextValue = {
  cart: CartItem[];
  wishlist: string[];
  compare: string[];
  isReady: boolean;
  cartCount: number;
  wishlistCount: number;
  compareCount: number;
  addToCart: (slug: string, quantity?: number, name?: string) => void;
  removeFromCart: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string, name?: string) => void;
  toggleCompare: (slug: string, name?: string) => void;
};

const STORAGE_KEY = "nebras-store-state";

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isReady, setIsReady] = useState(false);

  const pushToast = (message: string, tone: ToastTone) => {
    setToast({
      id: Date.now(),
      message,
      tone,
    });
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (raw) {
        const parsed = JSON.parse(raw) as {
          cart?: CartItem[];
          wishlist?: string[];
          compare?: string[];
        };

        setCart(parsed.cart ?? []);
        setWishlist(parsed.wishlist ?? []);
        setCompare(parsed.compare ?? []);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cart,
        wishlist,
        compare,
      }),
    );
  }, [cart, wishlist, compare, isReady]);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [toast]);

  const value: StoreContextValue = {
    cart,
    wishlist,
    compare,
    isReady,
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
    wishlistCount: wishlist.length,
    compareCount: compare.length,
    addToCart: (slug, quantity = 1, name) => {
      setCart((current) => {
        const existing = current.find((item) => item.slug === slug);

        if (existing) {
          return current.map((item) =>
            item.slug === slug
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }

        return [...current, { slug, quantity }];
      });
      pushToast(
        name ? `تمت إضافة "${name}" إلى السلة` : "تمت إضافة المنتج إلى السلة",
        "success",
      );
    },
    removeFromCart: (slug) => {
      setCart((current) => current.filter((item) => item.slug !== slug));
    },
    updateQuantity: (slug, quantity) => {
      setCart((current) =>
        current
          .map((item) => (item.slug === slug ? { ...item, quantity } : item))
          .filter((item) => item.quantity > 0),
      );
    },
    clearCart: () => setCart([]),
    toggleWishlist: (slug, name) => {
      const exists = wishlist.includes(slug);
      setWishlist((current) =>
        current.includes(slug)
          ? current.filter((item) => item !== slug)
          : [...current, slug],
      );
      pushToast(
        exists
          ? name
            ? `تمت إزالة "${name}" من المفضلة`
            : "تمت إزالة المنتج من المفضلة"
          : name
            ? `تم حفظ "${name}" في المفضلة`
            : "تم حفظ المنتج في المفضلة",
        "accent",
      );
    },
    toggleCompare: (slug, name) => {
      const exists = compare.includes(slug);
      setCompare((current) => {
        if (current.includes(slug)) {
          return current.filter((item) => item !== slug);
        }

        if (current.length >= 3) {
          return [...current.slice(1), slug];
        }

        return [...current, slug];
      });
      pushToast(
        exists
          ? name
            ? `تمت إزالة "${name}" من المقارنة`
            : "تمت إزالة المنتج من المقارنة"
          : name
            ? `تمت إضافة "${name}" إلى المقارنة`
            : "تمت إضافة المنتج إلى المقارنة",
        "secondary",
      );
    },
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      <ToastViewport toast={toast} />
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("يجب استخدام useStore داخل StoreProvider.");
  }

  return context;
};

function ToastViewport({ toast }: { toast: ToastState | null }) {
  if (!toast) {
    return null;
  }

  const toneClass =
    toast.tone === "accent"
      ? "border-[var(--brand-accent)]/20 bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]"
      : toast.tone === "secondary"
        ? "border-[var(--brand-secondary)]/20 bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)]"
        : "border-emerald-200 bg-emerald-50 text-emerald-700";

  const Icon =
    toast.tone === "accent"
      ? HeartIcon
      : toast.tone === "secondary"
        ? CompareIcon
        : CartIcon;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[90] max-w-sm animate-[toast-in_220ms_ease-out]">
      <div
        className={`flex items-center gap-3 rounded-[22px] border px-4 py-3 shadow-lg backdrop-blur ${toneClass}`}
      >
        <span className="inline-flex rounded-full bg-white/75 p-2">
          <Icon className="size-4" />
        </span>
        <div>
          <p className="text-sm font-bold leading-6 text-slate-900">تم تنفيذ الطلب</p>
          <p className="text-sm leading-6 text-slate-700">{toast.message}</p>
        </div>
        <CheckCircleIcon className="mr-auto size-5 opacity-70" />
      </div>
    </div>
  );
}
