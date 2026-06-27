import type {
  ShopPackagesResponse,
  CheckoutResponse,
  ShopCategoriesResponse,
  ShopItemsResponse,
  InvoicesResponse,
  ItemInfoResponse,
  PurchaseResponse,
  CheckoutItem,
  CheckoutProvider,
} from "@/types/api";

export type ShopAnalyticsEvent =
  | "shop_viewed"
  | "buy_coins_clicked";

// --- Buy Coins ---

export async function fetchPackages(): Promise<ShopPackagesResponse> {
  const res = await fetch("/api/shop/packages", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch packages: ${res.status}`);
  }
  return res.json();
}

export async function checkout(
  items: CheckoutItem[],
  provider: CheckoutProvider,
): Promise<CheckoutResponse> {
  const res = await fetch("/api/shop/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items, provider }),
  });
  return res.json();
}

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

// --- Invoices ---

export async function fetchInvoices(
  page: number,
  limit = 10,
): Promise<InvoicesResponse> {
  const res = await fetch(`/api/shop/invoices?page=${page}&limit=${limit}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch invoices: ${res.status}`);
  }
  return res.json();
}

// --- Shop (items) ---

export async function fetchCategories(): Promise<ShopCategoriesResponse> {
  const res = await fetch("/api/shop/categories", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch categories: ${res.status}`);
  }
  return res.json();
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
  const res = await fetch(`/api/shop/items${qs ? `?${qs}` : ""}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch items: ${res.status}`);
  }
  return res.json();
}

export async function fetchItemInfo(
  vnum: number,
  lang: string,
): Promise<ItemInfoResponse> {
  const res = await fetch(`/api/items/${vnum}?lang=${lang}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch item info: ${res.status}`);
  }
  return res.json();
}

export async function purchase(
  vnum: number,
  characterId: number,
  quantity: number,
  selectedFairies?: number[],
): Promise<PurchaseResponse> {
  const res = await fetch("/api/shop/purchase", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ vnum, characterId, quantity, selectedFairies }),
  });
  return res.json();
}
