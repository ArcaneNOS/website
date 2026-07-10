import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("requested live wiki sections use authoritative typed data", async () => {
  const data = await readFile(new URL("../src/data/wiki-live-content.ts", import.meta.url), "utf8");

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
  const sidebar = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middleware = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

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
  const index = await readFile(new URL("../src/lib/wiki-search-index.ts", import.meta.url), "utf8");
  const route = await readFile(new URL("../src/app/api/wiki/search/route.ts", import.meta.url), "utf8");
  const search = await readFile(new URL("../src/components/wiki/wiki-global-search.tsx", import.meta.url), "utf8");

  assert.match(index, /Used for \$\{entry\.output\.name\}/);
  assert.match(index, /raid-reward-/);
  assert.match(index, /quest\.objective\.item\?\.name/);
  assert.match(index, /terms\.every/);
  assert.match(route, /searchWiki\(query\)/);
  assert.match(search, /result\.source/);
});
