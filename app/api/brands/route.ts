import { getBrands, getProducts } from "@/app/_lib/catalog";

export async function GET() {
  const [brands, products] = await Promise.all([getBrands(), getProducts()]);

  const data = brands.map((brand) => ({
    ...brand,
    productCount: products.filter((product) => product.brandSlug === brand.slug).length,
  }));

  return Response.json(data);
}
