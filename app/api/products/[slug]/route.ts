import { getProductBySlug } from "@/app/_lib/catalog";

type ProductRouteProps = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: ProductRouteProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return Response.json({ message: "المنتج غير موجود" }, { status: 404 });
  }

  return Response.json(product);
}
