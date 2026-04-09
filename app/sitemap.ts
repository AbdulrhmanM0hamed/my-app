import type { MetadataRoute } from "next";

import { brands, categories, enrichedProducts } from "@/app/_lib/catalog";
import { absoluteSiteUrl } from "@/app/_lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "/",
    "/shop",
    "/bundles",
    "/offers",
    "/brands",
    "/cart",
    "/checkout",
    "/wishlist",
    "/compare",
    "/account",
    "/track-order",
    "/about",
    "/contact",
    "/faq",
    "/policies/returns",
    "/policies/shipping",
    "/policies/privacy",
    "/policies/terms",
  ];

  const staticEntries = staticPages.map((path) => ({
    url: `${absoluteSiteUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));

  const categoryEntries = categories.flatMap((category) => [
    {
      url: `${absoluteSiteUrl}/categories/${category.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...category.subcategories.map((subcategory) => ({
      url: `${absoluteSiteUrl}/categories/${category.slug}/${subcategory.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ]);

  const brandEntries = brands.map((brand) => ({
    url: `${absoluteSiteUrl}/brands/${brand.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const productEntries = enrichedProducts.map((product) => ({
    url: `${absoluteSiteUrl}/product/${product.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...categoryEntries, ...brandEntries, ...productEntries];
}
