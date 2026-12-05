import { publicProxyGet } from "@/lib/http/proxy";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const queryString = searchParams.toString();

  return publicProxyGet(
    `/api/shop/items${queryString ? `?${queryString}` : ""}`,
    "Failed to fetch items",
  );
}
