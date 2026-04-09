import { getHomepagePayload } from "@/app/_lib/catalog";

export async function GET() {
  const data = await getHomepagePayload();
  return Response.json(data);
}
