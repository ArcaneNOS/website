import type {
  ShopPackagesResponse,
  CheckoutResponse,
  ShopCategoriesResponse,
  ShopItemsResponse,
  ItemInfoResponse,
  PurchaseResponse,
} from "@/types/api";
import { createCachedFetch } from "@/lib/cached-fetch";

// --- Buy Coins (existing) ---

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

// --- Shop (items) ---

async function fetchCategories(): Promise<ShopCategoriesResponse> {
  const res = await fetch("/api/shop/categories", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch categories: ${res.status}`);
  }
  return res.json();
}

export const getCategories = createCachedFetch(fetchCategories);

export async function getItems(params: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<ShopItemsResponse> {
  const searchParams = new URLSearchParams();
  if (params.category) searchParams.set("category", params.category);
  if (params.search) searchParams.set("search", params.search);
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));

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

const itemInfoCache = new Map<string, { data: ItemInfoResponse; ts: number }>();
const ITEM_INFO_TTL = 60_000;
const ITEM_INFO_CACHE_MAX = 200;

export async function getItemInfo(
  vnum: number,
  lang: string,
): Promise<ItemInfoResponse> {
  const key = `${vnum}-${lang}`;
  const cached = itemInfoCache.get(key);
  if (cached && Date.now() - cached.ts < ITEM_INFO_TTL) {
    return cached.data;
  }

  const res = await fetch(`/api/items/${vnum}?lang=${lang}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch item info: ${res.status}`);
  }
  const data: ItemInfoResponse = await res.json();
  if (itemInfoCache.size >= ITEM_INFO_CACHE_MAX) {
    const oldest = itemInfoCache.keys().next().value!;
    itemInfoCache.delete(oldest);
  }
  itemInfoCache.set(key, { data, ts: Date.now() });
  return data;
}

export async function purchase(
  vnum: number,
  characterId: number,
  quantity: number,
): Promise<PurchaseResponse> {
  const res = await fetch("/api/shop/purchase", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ vnum, characterId, quantity }),
  });
  return res.json();
}
