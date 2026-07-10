import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];

test("Act 4 wiki uses Fairy Powder drops and current crafting", async () => {
  const source = await readFile(new URL("../src/app/act4-rework/page.tsx", import.meta.url), "utf8");
  const data = await readFile(new URL("../src/data/wiki-live-content.ts", import.meta.url), "utf8");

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

test("Act 4 crafting is linked publicly and free of removed copy", async () => {
  const sidebar = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middleware = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebar, /label: t\("sidebar\.act4Rework"\)/);
  assert.match(sidebar, /href: "\/act4-rework"/);
  assert.doesNotMatch(middleware, /"\/act4-rework"/);
  assert.doesNotMatch(middleware, /"\/act4-rework\/:path\*"/);

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));
    assert.equal(typeof messages.wiki.sidebar.act4Rework, "string");
    assert.match(messages.act4ReworkGuide.subtitle, /Fairy Powder/);
  }
});
