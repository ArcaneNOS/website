import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const routes = [
  ["server-differences", "SERVER_DIFFERENCES_GUIDE"],
  ["progression", "PROGRESSION_GUIDE"],
  ["starter-packs", "STARTER_PACKS_GUIDE"],
  ["gold-and-drops", "GOLD_AND_DROPS_GUIDE"],
  ["specialists", "SPECIALISTS_GUIDE"],
  ["instant-combat", "INSTANT_COMBAT_GUIDE"],
  ["land-of-death", "LAND_OF_DEATH_GUIDE"],
  ["battle-pass", "BATTLE_PASS_GUIDE"],
  ["raids", "RAIDS_GUIDE"],
  ["shops-and-crafting", "SHOPS_AND_CRAFTING_GUIDE"],
];

test("rewritten player guides have protected routes and shared rendering", async () => {
  const middleware = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  for (const [slug, definition] of routes) {
    const route = `/${slug}`;
    const page = await readFile(new URL(`../src/app/${slug}/page.tsx`, import.meta.url), "utf8");

    assert.match(page, new RegExp(`requireServerAuth\\(\"${route}\"\\)`));
    assert.match(page, /<WikiPlayerGuide\b/);
    assert.match(page, new RegExp(definition));
    assert.match(middleware, new RegExp(`\"${route}\"`));
    assert.match(middleware, new RegExp(`\"${route}/:path\\*\"`));
  }
});

test("guide data contains the live progression and activity values", async () => {
  const source = await readFile(new URL("../src/data/player-guide-pages.ts", import.meta.url), "utf8");

  for (const expected of [
    "×5",
    "×7.2",
    "51%",
    "100,000 gold",
    "24/7",
    "Level ×1,500",
    "Level ×400",
    "40,000 HP",
    "320 coins",
    "850 coins",
    "Volcano and Tide Lord",
    "seven-day timer",
  ]) {
    assert.match(source, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("wiki home and sidebar prioritize player goals", async () => {
  const home = await readFile(new URL("../src/app/wiki/page.tsx", import.meta.url), "utf8");
  const sidebar = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");

  assert.match(home, /id="start-route"/);
  assert.match(home, /START_LINKS/);
  assert.match(home, /guideSections\.map/);
  assert.match(sidebar, /sidebar\.serverDifferences/);
  assert.match(sidebar, /sidebar\.progression/);
  assert.match(sidebar, /sidebar\.goldAndDrops/);
  assert.match(sidebar, /sidebar\.landOfDeath/);
  assert.doesNotMatch(sidebar, /sidebar\.installation/);
});

test("shared guide renderer provides responsive tables, callouts, and table of contents", async () => {
  const source = await readFile(new URL("../src/components/wiki/wiki-player-guide.tsx", import.meta.url), "utf8");

  assert.match(source, /overflow-x-auto/);
  assert.match(source, /<WikiToc\b/);
  assert.match(source, /<WikiPageHeader\b/);
  assert.match(source, /GuideCallout/);
  assert.match(source, /StepList/);
  assert.match(source, /Live values checked/);
});
