import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

test("shop cart insufficient coins opens the direct top-up dialog", async () => {
  const page = await readFile(new URL("../../src/features/shop/shop-page.tsx", import.meta.url), "utf8");
  const dialog = await readFile(new URL("../../src/features/shop/components/shop-cart-dialog.tsx", import.meta.url), "utf8");

  assert.match(page, /source:\s*"cart"/);
  assert.match(page, /findCoinPackageForBalance\(packages,\s*userCoins,\s*cartTotal\)/);
  assert.match(page, /setTopUpRequest\(\{[\s\S]*source:\s*"cart"[\s\S]*packageToBuy/);
  assert.match(page, /source: topUpRequest\.source === "cart" \? "cart_top_up" : "shop_top_up"/);
  assert.doesNotMatch(page, /cartErrorAction/);
  assert.doesNotMatch(page, /href:\s*"\/buy-coins"/);
  assert.doesNotMatch(dialog, /import Link from "next\/link"/);
  assert.doesNotMatch(dialog, /errorAction\?:/);
});

test("shop insufficient coins action label exists in every locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.shop.insufficientCoinsBuyCoins, "string", `${locale} shop.insufficientCoinsBuyCoins`);
  }
});
