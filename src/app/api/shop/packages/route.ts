import { publicProxyGet } from "@/lib/api-proxy";

export async function GET() {
  return publicProxyGet("/api/shop/packages", "Failed to fetch packages", {
    cacheControl: "public, max-age=300, stale-while-revalidate=600",
  });
}
