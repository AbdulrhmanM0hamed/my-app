import { getCategories, getProducts } from "@/app/_lib/catalog";

export async function GET() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  const data = categories.map((category) => ({
    ...category,
    productCount: products.filter((product) => product.categorySlug === category.slug).length,
  }));

  return Response.json(data);
}
