import { publicProxyGet } from "@/lib/api-proxy";

export async function GET() {
  return publicProxyGet("/api/shop/packages", "Failed to fetch packages");
}
