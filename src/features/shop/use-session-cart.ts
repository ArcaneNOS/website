"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { ShopCartEntry } from "@/features/shop/components/shop-cart-dialog";
import {
  isStarterPackVnum,
  normalizeStarterPackFairies,
  STARTER_PACK_FAIRY_SELECTION_COUNT,
} from "@/features/shop/starter-pack-fairies";

type Cart = Record<number, ShopCartEntry>;

const STORAGE_PREFIX = "arcane:shop-cart:";
const EMPTY_CART: Cart = {};

// One set of subscribers per storage key, so a write notifies every hook
// instance reading that cart.
const listeners = new Map<string, Set<() => void>>();
// Parsed snapshot cache per key. getSnapshot must return a referentially
// stable value between changes, or useSyncExternalStore loops forever — so we
// only re-parse when the underlying raw string actually changed.
const snapshotCache = new Map<string, { raw: string | null; value: Cart }>();

function normalizeEntry(value: unknown): ShopCartEntry | null {
  const entry = value as Partial<ShopCartEntry> | null;
  const item = entry?.item;

  if (
    !item ||
    typeof item.id !== "number" ||
    typeof item.vnum !== "number" ||
    typeof item.price !== "number" ||
    typeof item.name !== "string" ||
    typeof item.iconUrl !== "string" ||
    typeof entry.quantity !== "number" ||
    !Number.isInteger(entry.quantity) ||
    entry.quantity <= 0
  ) {
    return null;
  }

  const selectedFairies = normalizeStarterPackFairies(entry.selectedFairies);
  if (
    isStarterPackVnum(item.vnum) &&
    selectedFairies.length !== STARTER_PACK_FAIRY_SELECTION_COUNT
  ) {
    return null;
  }

  return {
    item: item as ShopCartEntry["item"],
    quantity: entry.quantity,
    characterId: typeof entry.characterId === "number" ? entry.characterId : null,
    selectedFairies: selectedFairies.length > 0 ? selectedFairies : undefined,
  };
}

function parseCart(raw: string | null): Cart {
  if (!raw) return EMPTY_CART;

  try {
    const entries = Object.values(JSON.parse(raw) as Record<string, unknown>)
      .map(normalizeEntry)
      .filter((entry): entry is ShopCartEntry => entry !== null);

    if (entries.length === 0) return EMPTY_CART;
    return Object.fromEntries(entries.map((entry) => [entry.item.id, entry]));
  } catch {
    return EMPTY_CART;
  }
}

function readRaw(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function getSnapshot(key: string): Cart {
  const raw = readRaw(key);
  const cached = snapshotCache.get(key);
  if (cached && cached.raw === raw) return cached.value;

  const value = parseCart(raw);
  snapshotCache.set(key, { raw, value });
  return value;
}

function subscribe(key: string, callback: () => void): () => void {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(callback);

  return () => {
    set.delete(callback);
  };
}

function writeCart(key: string, cart: Cart): void {
  try {
    if (Object.keys(cart).length === 0) {
      sessionStorage.removeItem(key);
    } else {
      sessionStorage.setItem(key, JSON.stringify(cart));
    }
  } catch {
  }


  snapshotCache.delete(key);
  listeners.get(key)?.forEach((callback) => callback());
}

type CartSetter = (update: Cart | ((current: Cart) => Cart)) => void;

export function useSessionCart(accountId: number | null): readonly [Cart, CartSetter] {
  const key = accountId === null ? null : STORAGE_PREFIX + accountId;

  const cart = useSyncExternalStore(
    useCallback((callback) => (key ? subscribe(key, callback) : () => {}), [key]),
    useCallback(() => (key ? getSnapshot(key) : EMPTY_CART), [key]),
    () => EMPTY_CART,
  );

  const setCart = useCallback<CartSetter>(
    (update) => {
      if (!key) return;
      const current = getSnapshot(key);
      const next = typeof update === "function" ? update(current) : update;
      writeCart(key, next);
    },
    [key],
  );

  return [cart, setCart] as const;
}
