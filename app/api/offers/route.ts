import { getOffersPayload } from "@/app/_lib/catalog";

export async function GET() {
  const data = await getOffersPayload();
  return Response.json(data);
}
