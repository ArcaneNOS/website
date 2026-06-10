import { publicProxyGet } from "@/lib/api-proxy";

export async function GET() {
  return publicProxyGet("/api/shop/categories", "Failed to fetch categories");
}
