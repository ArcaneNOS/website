import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

async function importDirectPurchaseModule() {
  const source = await readFile(new URL("../../src/features/shop/shop-direct-purchase.ts", import.meta.url), "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  return import(`data:text/javascript;base64,${Buffer.from(transpiled).toString("base64")}`);
}

test("direct shop purchase picks the smallest coin pack that covers the missing balance", async () => {
  const { findCoinPackageForBalance, getCoinPackageTotal } = await importDirectPurchaseModule();
  const packages = [
    { id: 1, coins: 100, priceCents: 100 },
    { id: 2, coins: 250, priceCents: 250 },
    { id: 3, baseCoins: 500, bonusCoins: 75, coins: 575, priceCents: 500 },
  ];

  assert.equal(getCoinPackageTotal(packages[2]), 575);
  assert.equal(findCoinPackageForBalance(packages, 120, 250)?.id, 2);
  assert.equal(findCoinPackageForBalance(packages, 0, 520)?.id, 3);
  assert.equal(findCoinPackageForBalance(packages, 300, 250), null);
});

test("pending direct shop purchases keep only the fields needed after coin checkout", async () => {
  const {
    createPendingShopDirectPurchase,
    normalizePendingShopDirectPurchase,
  } = await importDirectPurchaseModule();
  const pending = createPendingShopDirectPurchase({
    item: {
      id: 9283,
      vnum: 9283,
      name: "Premium Battle Pass",
      iconUrl: "/assets/img/items/9283.webp",
    },
    quantity: 1,
    characterId: 42,
    totalPrice: 250,
  });

  assert.deepEqual(
    {
      itemId: pending.itemId,
      vnum: pending.vnum,
      itemName: pending.itemName,
      iconUrl: pending.iconUrl,
      quantity: pending.quantity,
      characterId: pending.characterId,
      totalPrice: pending.totalPrice,
    },
    {
      itemId: 9283,
      vnum: 9283,
      itemName: "Premium Battle Pass",
      iconUrl: "/assets/img/items/9283.webp",
      quantity: 1,
      characterId: 42,
      totalPrice: 250,
    },
  );
  assert.equal(typeof pending.createdAt, "number");
  assert.equal(normalizePendingShopDirectPurchase(pending)?.vnum, 9283);
  assert.equal(normalizePendingShopDirectPurchase({ ...pending, quantity: 0 }), null);
});
