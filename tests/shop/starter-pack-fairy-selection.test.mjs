import { readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";

test("starter pack purchases require and forward a two-fairy selection", async () => {
  const dialog = await readFile(
    new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url),
    "utf8",
  );
  const shopPage = await readFile(
    new URL("../../src/features/shop/shop-page.tsx", import.meta.url),
    "utf8",
  );
  const service = await readFile(
    new URL("../../src/features/shop/shop-api.ts", import.meta.url),
    "utf8",
  );
  const proxyRoute = await readFile(
    new URL("../../src/app/api/shop/purchase/route.ts", import.meta.url),
    "utf8",
  );
  const cart = await readFile(
    new URL("../../src/features/shop/use-session-cart.ts", import.meta.url),
    "utf8",
  );
  const pending = await readFile(
    new URL("../../src/features/shop/shop-direct-purchase.ts", import.meta.url),
    "utf8",
  );

  assert.match(dialog, /STARTER_PACK_FAIRIES\.map/);
  assert.match(dialog, /selectedFairies\.length === STARTER_PACK_FAIRY_SELECTION_COUNT/);
  assert.match(shopPage, /selectedFairies: starterPackSelectedFairies/);
  assert.match(shopPage, /selectedFairies: pendingPurchase\.selectedFairies/);
  assert.match(shopPage, /selectedFairies: entry\.selectedFairies/);
  assert.match(service, /body: \{ vnum, characterId, quantity, selectedFairies \}/);
  assert.match(proxyRoute, /selectedFairies\?: number\[\]/);
  assert.match(cart, /normalizeStarterPackFairies\(entry\.selectedFairies\)/);
  assert.match(pending, /selectedFairies: normalizedSelectedFairies\.length > 0/);
});

test("starter pack fairy selector reuses the terms checkbox control", async () => {
  const dialog = await readFile(
    new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url),
    "utf8",
  );
  const terms = await readFile(
    new URL("../../src/features/billing/components/terms-section.tsx", import.meta.url),
    "utf8",
  );

  assert.match(dialog, /ArcaneCheckbox/);
  assert.match(terms, /ArcaneCheckbox/);
  assert.match(dialog, /onCheckedChange=\{\(\) => toggleFairySelection\(fairy\.vnum\)\}/);
  assert.doesNotMatch(dialog, /accent-\[#2f6fd8\]/);
});
