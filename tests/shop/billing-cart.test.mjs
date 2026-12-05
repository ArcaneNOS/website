import assert from "node:assert/strict";
import test from "node:test";
import { parseStoredCart } from "../../src/features/billing/cart-storage.ts";
import { isPopularPackage, isValidCheckoutItem, MAX_PACKAGE_QUANTITY } from "../../src/features/billing/packages.ts";

test("the cart restores valid selections from previous sessions up to the checkout limit", () => {
  const saved = JSON.stringify({ 1: 1, 2: "5", 3: 120, 4: 0, 5: -1, 6: true, 7: [4], invalid: 6 });
  assert.deepEqual(parseStoredCart(saved, 99), { 1: 1, 2: 5, 3: 99 });
});

test("the 24.99 package is the popular selection", () => {
  assert.equal(isPopularPackage({ priceCents: 2499 }), true);
  assert.equal(isPopularPackage({ priceCents: 2500 }), false);
});

test("checkout accepts positive integer package IDs and caps each quantity", () => {
  assert.equal(isValidCheckoutItem({ packageId: 1, quantity: MAX_PACKAGE_QUANTITY }), true);
  for (const item of [null, {}, { packageId: 0, quantity: 1 }, { packageId: 1, quantity: 0 },
    { packageId: 1, quantity: 1.5 }, { packageId: 1, quantity: MAX_PACKAGE_QUANTITY + 1 }]) {
    assert.equal(isValidCheckoutItem(item), false);
  }
});

test("empty or malformed storage falls back to the default package", () => {
  for (const raw of [null, "", "{}", "null", "[2,3]", "{", '{"bad":1}', '{"1":1.5}']) {
    assert.equal(parseStoredCart(raw, 99), null);
  }
});
