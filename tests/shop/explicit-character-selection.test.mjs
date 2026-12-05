import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

test("character-bound actions require an explicit selected character", async () => {
  const wheelPage = await readFile(new URL("../../src/app/(protected)/wheel/page.tsx", import.meta.url), "utf8");
  const shopPage = await readFile(new URL("../../src/features/shop/shop-page.tsx", import.meta.url), "utf8");
  const shopDialog = await readFile(new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url), "utf8");
  const dailyRewards = await readFile(new URL("../../src/features/daily-rewards/components/daily-rewards-page-content.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(wheelPage, /selectedCharacterId\s*\?\?\s*characters\[0\]\?\.id/);
  assert.match(wheelPage, /const effectiveCharacterId = selectedCharacterId;/);
  assert.match(wheelPage, /setCharacterWarningOpen\(true\)/);
  assert.match(wheelPage, /<CharacterSelectionWarningDialog\b/);
  assert.match(wheelPage, /selectedId=\{selectedCharacterId\}/);

  assert.doesNotMatch(shopPage, /defaultCharacterId/);
  assert.match(shopPage, /entry\) => !entry\.characterId/);
  assert.match(shopPage, /characterId: entry\.characterId/);
  assert.match(shopDialog, /setCharacterWarningOpen\(true\)/);
  assert.match(shopDialog, /<CharacterSelectionWarningDialog\b/);

  assert.doesNotMatch(dailyRewards, /selectedCharacterId\)\?\.id \?\? characters\[0\]\?\.id/);
  assert.match(dailyRewards, /const activeSelectedCharacterId = selectedCharacterId;/);
});

test("character selection warning messages exist in every locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wheel.characterRequired, "string", `${locale} wheel.characterRequired`);
    assert.equal(typeof messages.shop.characterRequired, "string", `${locale} shop.characterRequired`);
    assert.equal(typeof messages.dailyRewards.noCharacterSelected, "string", `${locale} dailyRewards.noCharacterSelected`);
  }
});
