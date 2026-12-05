import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("seal mechanics page uses the wiki layout and corrected server guide data", async () => {
  const pageSource = await readFile(new URL("../../src/app/(wiki)/seal-mechanics/page.tsx", import.meta.url), "utf8");
  const dataSource = await readFile(new URL("../../src/features/wiki/data/seal-mechanics.ts", import.meta.url), "utf8");
  const liveSearchSource = await readFile(new URL("../../src/features/wiki/components/wiki-live-search-input.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(pageSource, /requireServerAuth/);
  assert.match(pageSource, /getTranslations\("sealMechanicsGuide"\)/);
  assert.match(pageSource, /activeItem="sealMechanics"/);
  assert.match(pageSource, /<WikiPageShell\b/);
  assert.match(pageSource, /<WikiToc\b/);
  assert.match(pageSource, /resolveSearchQuery/);
  assert.match(pageSource, /filterSealBossGroups/);
  assert.match(pageSource, /WikiLiveSearchInput/);
  assert.match(pageSource, /initialValue=\{searchQuery\}/);
  assert.match(pageSource, /t\("searchPlaceholder"\)/);
  assert.match(pageSource, /t\("noSearchResults"\)/);
  assert.match(pageSource, /visibleGroups\.map\(\(group\) =>/);
  assert.match(pageSource, /<WikiToc title=\{wikiT\("tocTitle"\)\} items=\{tocItems\} \/>/);
  assert.doesNotMatch(pageSource, /t\("searchButton"\)/);
  assert.doesNotMatch(pageSource, /type="submit"/);
  assert.match(liveSearchSource, /"use client"/);
  assert.match(liveSearchSource, /useRouter/);
  assert.match(liveSearchSource, /useSearchParams/);
  assert.match(liveSearchSource, /router\.replace/);
  assert.match(liveSearchSource, /onChange=\{handleChange\}/);
  assert.match(liveSearchSource, /type="search"/);
  assert.match(liveSearchSource, /name=\{paramName\}/);
  assert.doesNotMatch(liveSearchSource, /<button/);
  assert.doesNotMatch(pageSource, /MechanicTile/);
  assert.doesNotMatch(pageSource, /overviewTitle/);
  assert.doesNotMatch(pageSource, /counterTitle/);
  assert.doesNotMatch(pageSource, /visibilityTitle/);
  assert.doesNotMatch(pageSource, /raidInsideTitle/);
  assert.doesNotMatch(pageSource, /oldDropsRemovedLabel/);
  assert.doesNotMatch(pageSource, /overrideDropLabel/);
  assert.doesNotMatch(pageSource, /id="overview"/);
  assert.doesNotMatch(pageSource, /id="raid-inside"/);

  assert.match(dataSource, /spawnAfterKills: 60/);
  assert.match(dataSource, /chancePercent: "100%"/);
  assert.match(dataSource, /Raid Seal of Mother Cuby/);
  assert.match(dataSource, /Raid Seal of Kertos/);
  assert.match(dataSource, /Raid Seal of Valakus/);
  assert.match(dataSource, /Raid Seal of Grenigas/);
  assert.match(dataSource, /mapName: "Kertos' Jaws"/);
  assert.match(dataSource, /mapName: "Eastern Path"/);
  assert.match(dataSource, /mapName: "Western Path"/);
  assert.match(dataSource, /mapName: "Katol's Street"/);
});

test("seal mechanics are linked from the wiki sidebar", async () => {
  const sidebarSectionsSource = await readFile(new URL("../../src/features/wiki/wiki-sidebar-sections.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /WikiSidebarActiveItem = "introduction" \| "quests" \| "passives" \| "arena" \| "raidBoxes" \| "sealMechanics"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.sealMechanics"\)/);
  assert.match(sidebarSectionsSource, /href: "\/seal-mechanics"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "sealMechanics"/);
});
