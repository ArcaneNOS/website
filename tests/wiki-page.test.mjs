import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("wiki route includes the reference documentation layout sections", async () => {
  const source = await readFile(new URL("../src/app/wiki/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /backgroundImage: `url\(\$\{imgWheelBg\}\)`/);
  assert.match(source, /requireServerAuth\("\/wiki"\)/);
  assert.match(source, /getTranslations\("wiki"\)/);
  assert.match(source, /buildWikiSidebarSections\(t, "introduction"\)/);
  assert.doesNotMatch(source, /function buildSidebarSections/);
  assert.match(source, /t\("title"\)/);
  assert.match(source, /t\("intro"\)/);
  assert.match(source, /t\("whatIsTitle"\)/);
  assert.match(source, /t\("keyFeaturesTitle"\)/);
  assert.doesNotMatch(source, />Introduction</);
  assert.doesNotMatch(source, /Welcome to the/);
  assert.doesNotMatch(source, /wiki-purple-glow/);
});

test("wiki content and sidebar link to quests", async () => {
  const pageSource = await readFile(new URL("../src/app/wiki/page.tsx", import.meta.url), "utf8");
  const sidebarSource = await readFile(new URL("../src/components/wiki/wiki-sidebar.tsx", import.meta.url), "utf8");
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");

  assert.match(pageSource, /href="\/quests"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.quests"\)/);
  assert.match(sidebarSectionsSource, /href: "\/quests"/);
  assert.match(pageSource, /t\("questsCard\.title"\)/);
  assert.match(pageSource, /t\("questsCard\.body"\)/);
  assert.match(pageSource, /t\("questsCard\.action"\)/);
  assert.match(sidebarSource, /href\?: string/);
  assert.match(sidebarSource, /href=\{item\.href \?\? "\/wiki"\}/);
});

test("wiki sidebar omits overview, placeholder docs, developer links, and changelog card", async () => {
  const sidebarSource = await readFile(new URL("../src/components/wiki/wiki-sidebar.tsx", import.meta.url), "utf8");
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const removedSidebarKeys = [
    "overview",
    "basicUsage",
    "configuration",
    "faq",
    "modules",
    "commands",
    "permissions",
    "webDashboard",
    "apiReference",
    "events",
    "hooks",
    "scripting",
    "database",
  ];

  for (const key of removedSidebarKeys) {
    assert.doesNotMatch(sidebarSectionsSource, new RegExp(`sidebar\\.${key}`));
  }

  assert.doesNotMatch(sidebarSectionsSource, /sections\.developers/);
  assert.doesNotMatch(sidebarSource, /changelogTitle/);
  assert.doesNotMatch(sidebarSource, /changelogSubtitle/);
});
