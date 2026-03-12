import type { ShopPackagesResponse, CheckoutResponse } from "@/types/api";
import { createCachedFetch } from "@/lib/cached-fetch";

async function fetchPackages(): Promise<ShopPackagesResponse> {
  const res = await fetch("/api/shop/packages", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch packages: ${res.status}`);
  }
  return res.json();
}

export const getPackages = createCachedFetch(fetchPackages);

export async function checkout(packageId: number): Promise<CheckoutResponse> {
  const res = await fetch("/api/shop/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ packageId }),
  });
  return res.json();
}
