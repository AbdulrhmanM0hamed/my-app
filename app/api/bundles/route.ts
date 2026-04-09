import { getBundles } from "@/app/_lib/catalog";

export async function GET() {
  const data = await getBundles();
  return Response.json(data);
}
