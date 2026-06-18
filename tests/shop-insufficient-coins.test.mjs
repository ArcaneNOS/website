import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

test("shop cart insufficient coins error links to buy coins", async () => {
  const page = await readFile(new URL("../src/app/(protected)/shop/page.tsx", import.meta.url), "utf8");
  const dialog = await readFile(new URL("../src/components/shop/shop-cart-dialog.tsx", import.meta.url), "utf8");

  assert.match(page, /cartErrorAction/);
  assert.match(page, /href:\s*"\/buy-coins"/);
  assert.match(page, /t\("insufficientCoinsBuyCoins"\)/);
  assert.match(dialog, /import Link from "next\/link"/);
  assert.match(dialog, /errorAction\?:/);
  assert.match(dialog, /href=\{errorAction\.href\}/);
});

test("shop insufficient coins action label exists in every locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.shop.insufficientCoinsBuyCoins, "string", `${locale} shop.insufficientCoinsBuyCoins`);
  }
});
