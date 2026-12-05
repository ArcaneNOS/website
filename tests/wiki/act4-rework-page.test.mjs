import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];

test("Act 4 wiki uses Fairy Powder drops and current crafting", async () => {
  const source = await readFile(new URL("../../src/app/(wiki)/act4-rework/page.tsx", import.meta.url), "utf8");
  const data = await readFile(new URL("../../src/features/wiki/data/wiki-live-content.ts", import.meta.url), "utf8");

  assert.match(source, /<WikiPageShell\b/);
  assert.match(source, /<WikiToc\b/);
  assert.doesNotMatch(source, /requireServerAuth/);
  assert.match(source, /activeItem="act4Rework"/);
  assert.match(source, /FAIRY_POWDER_RECIPES/);
  assert.match(source, /Every Act 4 monster/);
  assert.match(source, /5% per monster/);
  assert.match(source, /Amelia Glacia/);
  assert.match(data, /export const FAIRY_POWDER_RECIPES/);
  assert.match(data, /Lower SP Protection Scroll/);
  assert.match(data, /Champion Amulet/);
  assert.match(data, /Rumial/);
  assert.equal((data.match(/material\(items\.fairyPowder/g) ?? []).length, 17);
});

test("Act 4 recipes use their verified client images", async () => {
  const data = await readFile(new URL("../../src/features/wiki/data/wiki-live-content.ts", import.meta.url), "utf8");
  const essenceImages = new Map([
    [4262, 2805],
    [278, 274],
    [279, 275],
    [280, 276],
    [281, 277],
    [2436, 2842],
    [2437, 2843],
    [2438, 2844],
    [2439, 2845],
    [2440, 2846],
    [2441, 2847],
    [2442, 2848],
    [2443, 2849],
  ]);

  for (const [vnum, imageId] of essenceImages) {
    assert.match(data, new RegExp(`vnum: ${vnum},[^\\n]+iconId: ${imageId}`));
    await access(new URL(`../../public/assets/img/items/${imageId}.webp`, import.meta.url));
  }
});

test("Act 4 crafting is linked publicly and free of removed copy", async () => {
  const sidebar = await readFile(new URL("../../src/features/wiki/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middleware = await readFile(new URL("../../src/middleware.ts", import.meta.url), "utf8");

  assert.match(sidebar, /label: t\("sidebar\.act4Rework"\)/);
  assert.match(sidebar, /href: "\/act4-rework"/);
  assert.doesNotMatch(middleware, /"\/act4-rework"/);
  assert.doesNotMatch(middleware, /"\/act4-rework\/:path\*"/);

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));
    assert.equal(typeof messages.wiki.sidebar.act4Rework, "string");
    assert.match(messages.act4ReworkGuide.subtitle, /Fairy Powder/);
  }
});
