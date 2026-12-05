import { requestJson } from "@/lib/http/client";
import type { ShopPackagesResponse, CheckoutResponse, CheckoutItem, CheckoutProvider, InvoicesResponse } from "@/features/billing/types";

export async function fetchPackages(): Promise<ShopPackagesResponse> {
  return requestJson("/api/shop/packages", { errorMessage: "Failed to fetch packages" });
}

export async function checkout(
  items: CheckoutItem[],
  provider: CheckoutProvider,
): Promise<CheckoutResponse> {
  return requestJson("/api/shop/checkout", { method: "POST", body: { items, provider } });
}

export async function fetchInvoices(
  page: number,
  limit = 10,
): Promise<InvoicesResponse> {
  return requestJson(`/api/shop/invoices?page=${page}&limit=${limit}`, { errorMessage: "Failed to fetch invoices" });
}
