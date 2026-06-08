import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("seal mechanics page uses the wiki layout and corrected server guide data", async () => {
  const pageSource = await readFile(new URL("../src/app/seal-mechanics/page.tsx", import.meta.url), "utf8");
  const dataSource = await readFile(new URL("../src/data/seal-mechanics.ts", import.meta.url), "utf8");
  const liveSearchSource = await readFile(new URL("../src/components/wiki/wiki-live-search-input.tsx", import.meta.url), "utf8");

  assert.match(pageSource, /requireServerAuth\("\/seal-mechanics"\)/);
  assert.match(pageSource, /getTranslations\("sealMechanicsGuide"\)/);
  assert.match(pageSource, /buildWikiSidebarSections\(wikiT, "sealMechanics"\)/);
  assert.match(pageSource, /imgWheelBg/);
  assert.match(pageSource, /<WikiSidebar/);
  assert.match(pageSource, /resolveSearchQuery/);
  assert.match(pageSource, /filterSealBossGroups/);
  assert.match(pageSource, /WikiLiveSearchInput/);
  assert.match(pageSource, /initialValue=\{searchQuery\}/);
  assert.match(pageSource, /t\("searchPlaceholder"\)/);
  assert.match(pageSource, /t\("noSearchResults"\)/);
  assert.match(pageSource, /visibleGroups\.map\(\(group\) =>/);
  assert.match(pageSource, /<TableOfContents\s+title=\{wikiT\("tocTitle"\)\}\s+groups=\{visibleGroups\}\s+labels=\{\{\s+groups: groupLabels,\s+\}\}/);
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
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /WikiSidebarActiveItem = "introduction" \| "quests" \| "passives" \| "raidBoxes" \| "sealMechanics"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.sealMechanics"\)/);
  assert.match(sidebarSectionsSource, /href: "\/seal-mechanics"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "sealMechanics"/);
});
