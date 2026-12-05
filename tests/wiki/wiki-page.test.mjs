import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const pageUrl = new URL("../../src/app/(wiki)/wiki/page.tsx", import.meta.url);
const shellUrl = new URL("../../src/features/wiki/components/wiki-page-shell.tsx", import.meta.url);

test("wiki route composes the shared wiki page shell", async () => {
  const source = await readFile(pageUrl, "utf8");

  assert.doesNotMatch(source, /requireServerAuth/);
  assert.match(source, /getTranslations\("wiki"\)/);
  assert.match(source, /<WikiPageShell\b/);
  assert.match(source, /activeItem="introduction"/);
  assert.match(source, /<WikiToc\b/);
  assert.match(source, /<WikiGuideGrid\b/);
  assert.match(source, /LIVE_VALUES/);
  assert.match(source, /WIKI_EVENTS\.map/);
  assert.match(source, /id="current-events"/);
  assert.match(source, /t\("title"\)/);
  assert.match(source, /t\("intro"\)/);
  assert.match(source, /t\("guidesTitle"\)/);
  assert.match(source, /t\("whatIsTitle"\)/);
  assert.match(source, /t\("feedbackPrefix"\)/);
  assert.match(source, /t\("feedbackLink"\)/);
  assert.match(source, /href=\{SUPPORT_URL\}/);
  assert.ok(
    source.indexOf('id="guides"') < source.indexOf('id="what-is-arcane"'),
    "the guide directory should render before the wiki explanation",
  );
  assert.doesNotMatch(source, /function buildSidebarSections/);
  assert.doesNotMatch(source, /keyFeaturesTitle/);
  assert.doesNotMatch(source, /FeatureGrid/);
  assert.doesNotMatch(source, /GettingStartedList/);
  assert.doesNotMatch(source, /WikiQuestCard/);
  assert.doesNotMatch(source, /t\("questsCard/);
  assert.doesNotMatch(source, /href="\/quests"/);
  assert.doesNotMatch(source, />Introduction</);
  assert.doesNotMatch(source, /Welcome to the/);
  assert.doesNotMatch(source, /powerful, modular server experience/i);
});

test("wiki page shell provides the shared frame in the home and shop style", async () => {
  const source = await readFile(shellUrl, "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /wiki-theme/);
  assert.match(source, /bg-\[color:var\(--wiki-bg\)\]/);
  assert.match(source, /buildWikiSidebarSections\(t, activeItem\)/);
  assert.match(source, /<WikiSidebar\b/);
  assert.match(source, /xl:grid-cols-\[260px_minmax\(0,1fr\)_220px\]/);
  assert.match(source, /id="wiki-content"/);
  assert.match(source, /Skip to wiki content/);
});

test("wiki sidebar still links to quests without promoting quests in the introduction", async () => {
  const pageSource = await readFile(pageUrl, "utf8");
  const sidebarSource = await readFile(new URL("../../src/features/wiki/components/wiki-sidebar.tsx", import.meta.url), "utf8");
  const sidebarSectionsSource = await readFile(new URL("../../src/features/wiki/wiki-sidebar-sections.ts", import.meta.url), "utf8");

  assert.doesNotMatch(pageSource, /href="\/quests"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.quests"\)/);
  assert.match(sidebarSectionsSource, /href: "\/quests"/);
  assert.doesNotMatch(pageSource, /questsCard/);
  assert.match(sidebarSource, /href\?: string/);
  assert.match(sidebarSource, /href=\{item\.href \?\? "\/wiki"\}/);
});

test("wiki sidebar omits overview, placeholder docs, developer links, and changelog card", async () => {
  const sidebarSource = await readFile(new URL("../../src/features/wiki/components/wiki-sidebar.tsx", import.meta.url), "utf8");
  const sidebarSectionsSource = await readFile(new URL("../../src/features/wiki/wiki-sidebar-sections.ts", import.meta.url), "utf8");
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
