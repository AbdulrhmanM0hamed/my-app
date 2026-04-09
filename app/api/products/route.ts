import { getProducts } from "@/app/_lib/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const data = await getProducts({
    search: searchParams.get("search") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    subcategory: searchParams.get("subcategory") ?? undefined,
    brand: searchParams.get("brand") ?? undefined,
    sort: searchParams.get("sort") ?? undefined,
    offersOnly: searchParams.get("offersOnly") === "true",
    tag: searchParams.get("tag") ?? undefined,
  });

  return Response.json({ count: data.length, items: data });
}
