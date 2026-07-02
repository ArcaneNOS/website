"use client";

import { useEffect } from "react";
import { clearStoredCart } from "@/lib/cart-storage";

/**
 * Drops the persisted buy-coins cart once a payment succeeds, so the next visit to
 * the shop starts clean instead of re-offering the packages that were just bought.
 */
export function ClearStoredCart() {
  useEffect(() => {
    clearStoredCart();
  }, []);

  return null;
}
