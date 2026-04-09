import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";

import { SiteHeader } from "@/app/_components/site-header";
import { StoreProvider } from "@/app/_components/store-provider";
import { SiteFooter } from "@/app/_components/storefront";
import { getCategories, getNavigation } from "@/app/_lib/catalog";
import { absoluteSiteUrl } from "@/app/_lib/utils";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  metadataBase: new URL(absoluteSiteUrl),
  title: {
    default: "الصقور | متجر الأجهزة المنزلية والإلكترونيات",
    template: "%s | الصقور",
  },
  description:
    "متجر عربي فاخر للأجهزة الكهربائية والإلكترونيات المنزلية مع تجربة يمين إلى يسار كاملة، عروض، باقات، صفحات منتجات غنية، وسلة ودفع ومقارنة جاهزة للتوسع.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [navigation, categories] = await Promise.all([
    getNavigation(),
    getCategories(),
  ]);

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${tajawal.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-[var(--surface-base)] text-slate-900 antialiased">
        <StoreProvider>
          <SiteHeader navigation={navigation} categories={categories} />
          <main>{children}</main>
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
