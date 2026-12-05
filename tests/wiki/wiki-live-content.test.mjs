import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

test("requested live wiki sections use authoritative typed data", async () => {
  const data = await readFile(new URL("../../src/features/wiki/data/wiki-live-content.ts", import.meta.url), "utf8");

  for (const expected of [
    "export const WIKI_EVENTS",
    "Eclipse Event",
    "Sunrise Event",
    "boostedClears: 3",
    "Small Eclipse Chest",
    "Large Sunrise Chest",
    "export const A61_DAILY_QUESTS",
    "Time-Space Researcher (3)",
    "export const A61_CRAFTING_GROUPS",
    "Ancelloan's Weapon Production Scroll",
    "export const MASK_RECIPES",
    "Antique Fire Mask",
    "export const COMPANION_CHANGES",
    "capped at 80x",
    "Arena Booster",
    "export const ARENA_TALENTS",
    "Master's Gold Coin x100",
  ]) assert.match(data, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));

  assert.doesNotMatch(data, /Lingering Soul/);
});

test("new activity and system routes are navigable and public", async () => {
  const sidebar = await readFile(new URL("../../src/features/wiki/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middleware = await readFile(new URL("../../src/middleware.ts", import.meta.url), "utf8");

  for (const [active, route] of [["eclipse", "/eclipse"], ["sunrise", "/sunrise"], ["act61", "/act-6-1"], ["companions", "/companions"]]) {
    assert.match(sidebar, new RegExp(`activeItem === "${active}"`));
    assert.match(sidebar, new RegExp(`href: "${route}"`));
    assert.doesNotMatch(middleware, new RegExp(`"${route}"`));
    assert.doesNotMatch(middleware, new RegExp(`"${route}/:path\\*"`));
  }

  const activities = sidebar.slice(sidebar.indexOf('title: t("sections.activities")'), sidebar.indexOf('title: t("sections.systems")'));
  assert.match(activities, /sidebar\.instantCombat/);
  assert.match(activities, /sidebar\.eclipse/);
  assert.match(activities, /sidebar\.sunrise/);
});

test("wiki item search indexes where items come from", async () => {
  const index = await readFile(new URL("../../src/features/wiki/wiki-search-index.ts", import.meta.url), "utf8");
  const route = await readFile(new URL("../../src/app/api/wiki/search/route.ts", import.meta.url), "utf8");
  const search = await readFile(new URL("../../src/features/wiki/components/wiki-global-search.tsx", import.meta.url), "utf8");

  assert.match(index, /Used for \$\{entry\.output\.name\}/);
  assert.match(index, /raid-reward-/);
  assert.match(index, /quest\.objective\.item\?\.name/);
  assert.match(index, /terms\.every/);
  assert.match(route, /searchWiki\(query\)/);
  assert.match(search, /result\.source/);
});

test("Eclipse and Sunrise use the custom client item icons", async () => {
  const data = await readFile(new URL("../../src/features/wiki/data/wiki-live-content.ts", import.meta.url), "utf8");
  const table = await readFile(new URL("../../src/features/wiki/components/wiki-data-table.tsx", import.meta.url), "utf8");
  const eventGuide = await readFile(new URL("../../src/features/wiki/components/wiki-event-guide.tsx", import.meta.url), "utf8");

  for (const itemId of [31005, 31006, 31007, 31008, 31009, 31016, 31017, 31018]) {
    assert.match(data, new RegExp(`vnum: ${itemId},[^\\n]+iconId: ${itemId}`));
    await access(new URL(`../../public/assets/img/items/${itemId}.webp`, import.meta.url));
  }

  assert.match(data, /cellonEraser: \{ vnum: 9581, name: "Cellon Eraser", iconId: 4738 \}/);
  assert.doesNotMatch(data, /cellonEraser: \{ vnum: 1429/);
  await access(new URL("../../public/assets/img/items/4738.webp", import.meta.url));

  assert.match(table, /<WikiItemLine item=\{ingredient\.item\} amount=\{ingredient\.amount\} \/>/);
  assert.match(table, /Produces x\{entry\.amount\}/);
  assert.doesNotMatch(table, /item \{entry\.output\.vnum\}/);
  assert.match(eventGuide, /<WikiItemIcon item=\{event\.sigil\} size="lg" \/>/);
  assert.match(eventGuide, /box\.guaranteed\.map/);
});
