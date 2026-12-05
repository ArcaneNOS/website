import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

test("shop search bar exposes a clear button for typed search text", async () => {
  const source = await readFile(new URL("../../src/features/shop/components/shop-search-bar.tsx", import.meta.url), "utf8");

  assert.match(source, /clearLabel\?: string/);
  assert.match(source, /value\.length > 0/);
  assert.match(source, /aria-label=\{clearLabel\}/);
  assert.match(source, /onClick=\{\(\) => onChange\(""\)\}/);
  assert.match(source, /<X\b/);
});

test("shop page passes the localized clear search label", async () => {
  const source = await readFile(new URL("../../src/features/shop/shop-page.tsx", import.meta.url), "utf8");

  assert.match(source, /clearLabel=\{t\("clearSearch"\)\}/);
});

test("shop clear search label exists in every locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.shop.clearSearch, "string", `${locale} shop.clearSearch`);
    assert.notEqual(messages.shop.clearSearch.trim(), "", `${locale} shop.clearSearch`);
  }
});
