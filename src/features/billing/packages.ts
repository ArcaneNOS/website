import type { CheckoutItem, CoinPackage } from "./types";

export const MAX_PACKAGE_QUANTITY = 99;

export function isPopularPackage(pkg: CoinPackage): boolean {
  return pkg.priceCents === 2499;
}

export function isValidCheckoutItem(value: unknown): value is CheckoutItem {
  if (typeof value !== "object" || value === null) return false;
  const { packageId, quantity } = value as Partial<CheckoutItem>;
  return typeof packageId === "number" && Number.isSafeInteger(packageId) && packageId > 0
    && typeof quantity === "number" && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_PACKAGE_QUANTITY;
}
