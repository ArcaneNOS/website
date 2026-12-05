import { publicProxyGet } from "@/lib/http/proxy";

export async function GET() {
  return publicProxyGet("/api/shop/categories", "Failed to fetch categories", {
    cacheControl: "public, max-age=300, stale-while-revalidate=600",
  });
}
