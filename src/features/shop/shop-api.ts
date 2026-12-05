import { requestJson } from "@/lib/http/client";
import type { ShopCategoriesResponse, ShopItemsResponse, PurchaseResponse } from "@/features/shop/types";
import type { ItemInfoResponse } from "@/lib/item-info";

export type ShopAnalyticsEvent =
  | "shop_viewed"
  | "buy_coins_clicked";

export async function trackShopEvent({
  eventType,
  metadata,
}: {
  eventType: ShopAnalyticsEvent;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  try {
    await fetch("/api/shop/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventType, metadata }),
      keepalive: true,
    });
  } catch {
    // Analytics must never block shop or checkout flows.
  }
}

export async function fetchCategories(): Promise<ShopCategoriesResponse> {
  return requestJson("/api/shop/categories", { errorMessage: "Failed to fetch categories" });
}

export async function getItems(params: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
  lang?: string;
}): Promise<ShopItemsResponse> {
  const searchParams = new URLSearchParams();
  if (params.category) searchParams.set("category", params.category);
  if (params.search) searchParams.set("search", params.search);
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.lang) searchParams.set("lang", params.lang);

  const qs = searchParams.toString();
  return requestJson(`/api/shop/items${qs ? `?${qs}` : ""}`, { errorMessage: "Failed to fetch items" });
}

export async function fetchItemInfo(
  vnum: number,
  lang: string,
): Promise<ItemInfoResponse> {
  return requestJson(`/api/items/${vnum}?lang=${encodeURIComponent(lang)}`, { errorMessage: "Failed to fetch item info" });
}

export async function purchase(
  vnum: number,
  characterId: number,
  quantity: number,
  selectedFairies?: number[],
): Promise<PurchaseResponse> {
  return requestJson("/api/shop/purchase", { method: "POST", body: { vnum, characterId, quantity, selectedFairies } });
}
