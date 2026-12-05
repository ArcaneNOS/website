import type { CoinPackage } from "@/features/billing/types";
import type { ShopItemWithInfo } from "@/features/shop/components/shop-item-grid";

export const PENDING_DIRECT_SHOP_PURCHASE_KEY = "arcane:pending-direct-shop-purchase";

const starterPackFairyVnums = new Set([4129, 4130, 4131, 4132]);

export interface PendingShopDirectPurchase {
  itemId: number;
  vnum: number;
  itemName: string;
  iconUrl: string;
  quantity: number;
  characterId: number;
  selectedFairies?: number[];
  totalPrice: number;
  createdAt: number;
}

export function getCoinPackageTotal(pkg: CoinPackage): number {
  if (typeof pkg.baseCoins === "number" || typeof pkg.bonusCoins === "number") {
    return Math.max(0, pkg.baseCoins ?? 0) + Math.max(0, pkg.bonusCoins ?? 0);
  }

  return Math.max(0, pkg.coins);
}

export function findCoinPackageForBalance(
  packages: CoinPackage[],
  currentCoins: number,
  requiredCoins: number,
): CoinPackage | null {
  const missingCoins = Math.max(0, Math.ceil(requiredCoins - currentCoins));
  if (missingCoins <= 0) return null;

  return [...packages]
    .filter((pkg) => getCoinPackageTotal(pkg) >= missingCoins)
    .sort((left, right) => {
      if (left.priceCents !== right.priceCents) return left.priceCents - right.priceCents;
      return getCoinPackageTotal(left) - getCoinPackageTotal(right);
    })[0] ?? null;
}

function normalizeStarterPackFairies(value: unknown): number[] {
  if (!Array.isArray(value)) return [];

  const selected = value
    .filter((vnum): vnum is number => typeof vnum === "number")
    .filter((vnum) => starterPackFairyVnums.has(vnum));

  return [...new Set(selected)];
}

export function createPendingShopDirectPurchase({
  item,
  quantity,
  characterId,
  selectedFairies,
  totalPrice,
}: {
  item: Pick<ShopItemWithInfo, "id" | "vnum" | "name" | "iconUrl">;
  quantity: number;
  characterId: number;
  selectedFairies?: number[];
  totalPrice: number;
}): PendingShopDirectPurchase {
  const normalizedSelectedFairies = normalizeStarterPackFairies(selectedFairies);

  return {
    itemId: item.id,
    vnum: item.vnum,
    itemName: item.name,
    iconUrl: item.iconUrl,
    quantity,
    characterId,
    selectedFairies: normalizedSelectedFairies.length > 0 ? normalizedSelectedFairies : undefined,
    totalPrice,
    createdAt: Date.now(),
  };
}

export function normalizePendingShopDirectPurchase(value: unknown): PendingShopDirectPurchase | null {
  const pending = value as Partial<PendingShopDirectPurchase> | null;

  if (
    !pending ||
    typeof pending.itemId !== "number" ||
    typeof pending.vnum !== "number" ||
    typeof pending.itemName !== "string" ||
    typeof pending.iconUrl !== "string" ||
    typeof pending.quantity !== "number" ||
    !Number.isInteger(pending.quantity) ||
    pending.quantity <= 0 ||
    typeof pending.characterId !== "number" ||
    typeof pending.totalPrice !== "number" ||
    pending.totalPrice <= 0 ||
    typeof pending.createdAt !== "number"
  ) {
    return null;
  }

  const selectedFairies = normalizeStarterPackFairies(pending.selectedFairies);

  return {
    itemId: pending.itemId,
    vnum: pending.vnum,
    itemName: pending.itemName,
    iconUrl: pending.iconUrl,
    quantity: pending.quantity,
    characterId: pending.characterId,
    selectedFairies: selectedFairies.length > 0 ? selectedFairies : undefined,
    totalPrice: pending.totalPrice,
    createdAt: pending.createdAt,
  };
}

export function readPendingShopDirectPurchase(): PendingShopDirectPurchase | null {
  try {
    const raw = sessionStorage.getItem(PENDING_DIRECT_SHOP_PURCHASE_KEY);
    if (!raw) return null;
    return normalizePendingShopDirectPurchase(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function writePendingShopDirectPurchase(pending: PendingShopDirectPurchase): void {
  try {
    sessionStorage.setItem(PENDING_DIRECT_SHOP_PURCHASE_KEY, JSON.stringify(pending));
  } catch {
  }
}

export function clearPendingShopDirectPurchase(): void {
  try {
    sessionStorage.removeItem(PENDING_DIRECT_SHOP_PURCHASE_KEY);
  } catch {
  }
}
