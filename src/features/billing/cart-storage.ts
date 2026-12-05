const CART_STORAGE_KEY = "arcane.buy-coins-cart";

/**
 * The buy-coins cart survives the round-trip to the payment provider so a player
 * bouncing off the checkout page (cancel, missing payment method, expired session)
 * can retry without rebuilding their selection. Storage is best-effort: private
 * browsing or corrupt data must never break the shop.
 */
export function readCartSnapshot(): string | null {
  try {
    return window.localStorage.getItem(CART_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function subscribeToCart(onChange: () => void): () => void {
  function onStorage(event: StorageEvent) {
    if (event.key === CART_STORAGE_KEY || event.key === null) onChange();
  }
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}

export function parseStoredCart(raw: string | null, maxQuantity: number): Record<number, number> | null {
  try {
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;

    const restored: Record<number, number> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const id = Number(key);
      if (typeof value !== "number" && typeof value !== "string") continue;
      const quantity = Number(value);
      if (Number.isInteger(id) && id > 0 && Number.isInteger(quantity) && quantity > 0) {
        restored[id] = Math.min(quantity, maxQuantity);
      }
    }

    return Object.keys(restored).length > 0 ? restored : null;
  } catch {
    return null;
  }
}

export function saveStoredCart(cart: Record<number, number>): void {
  try {
    if (Object.keys(cart).length === 0) {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    } else {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
  } catch {
    // Storage unavailable; persistence is a convenience, not a requirement.
  }
}

export function clearStoredCart(): void {
  try {
    window.localStorage.removeItem(CART_STORAGE_KEY);
  } catch {
    // Ignore: nothing to clean up if storage is unavailable.
  }
}
