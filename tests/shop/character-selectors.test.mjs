import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

test("character selectors disable empty dropdowns and show the empty label", async () => {
  const shopDialog = await readFile(
    new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url),
    "utf8",
  );
  const wheelSelector = await readFile(
    new URL("../../src/features/wheel/components/character-selector.tsx", import.meta.url),
    "utf8",
  );
  const dailyRewards = await readFile(
    new URL("../../src/features/daily-rewards/components/daily-rewards-page-content.tsx", import.meta.url),
    "utf8",
  );

  assert.match(shopDialog, /const hasCharacters = characters\.length > 0/);
  assert.match(shopDialog, /disabled=\{!hasCharacters\}/);
  assert.match(shopDialog, /t\("noCharactersAvailable"\)/);

  assert.match(wheelSelector, /const hasCharacters = safeCharacters\.length > 0/);
  assert.match(wheelSelector, /disabled=\{!hasCharacters\}/);
  assert.match(wheelSelector, /t\("noCharactersAvailable"\)/);
  assert.match(wheelSelector, /open && hasCharacters/);

  assert.match(dailyRewards, /disabled/);
  assert.match(dailyRewards, /emptyLabel=\{t\("noCharactersAvailable"\)\}/);
});

test("character selector empty labels exist for every supported locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(messages.shop.noCharactersAvailable, "No characters available", `${locale} shop`);
    assert.equal(messages.wheel.noCharactersAvailable, "No characters available", `${locale} wheel`);
    assert.equal(messages.dailyRewards.noCharactersAvailable, "No characters available", `${locale} dailyRewards`);
  }
});
