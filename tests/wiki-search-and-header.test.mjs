import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const rightSidebarPages = [
  "passives",
  "arena",
  "raid-boxes",
  "seal-mechanics",
  "community-quests",
  "akamur-coupons",
  "gold-eater",
  "level-boxes",
  "act4-rework",
  "accessories",
  "jewels",
];

test("wiki sidebar search is an interactive client input", async () => {
  const source = await readFile(new URL("../src/components/wiki/wiki-global-search.tsx", import.meta.url), "utf8");
  const index = await readFile(new URL("../src/lib/wiki-search-index.ts", import.meta.url), "utf8");

  assert.match(source, /^"use client";/);
  assert.match(source, /<input\b/);
  assert.match(source, /value=\{query\}/);
  assert.match(source, /\/api\/wiki\/search\?q=/);
  assert.match(source, /role="combobox"/);
  assert.match(source, /role="listbox"/);
  assert.match(source, /ArrowDown/);
  assert.match(source, /router\.push/);
  assert.match(source, /event\.key\.toLowerCase\(\) === "k"/);
  assert.match(source, /event\.ctrlKey \|\| event\.metaKey/);
  assert.match(index, /raidBoxData/);
  assert.match(index, /ALL_LIVE_RECIPE_GROUPS/);
  assert.match(index, /mainQuestData/);
});

test("wiki article no longer renders top breadcrumbs", async () => {
  const pageSource = await readFile(new URL("../src/app/wiki/page.tsx", import.meta.url), "utf8");
  const shellSource = await readFile(new URL("../src/components/wiki/wiki-page-shell.tsx", import.meta.url), "utf8");

  assert.match(shellSource, /<WikiSidebar\b/);
  assert.doesNotMatch(pageSource, /function Breadcrumbs/);
  assert.doesNotMatch(pageSource, /<Breadcrumbs\b/);
  assert.doesNotMatch(pageSource, /breadcrumbLabel/);
});

test("wiki sidebar collapses into a compact mobile disclosure", async () => {
  const source = await readFile(new URL("../src/components/wiki/wiki-sidebar.tsx", import.meta.url), "utf8");

  assert.match(source, /const \[mobileMenuOpen, setMobileMenuOpen\] = useState\(false\)/);
  assert.match(source, /const showMobilePanel = mobileMenuOpen/);
  assert.match(source, /type="button"/);
  assert.match(source, /aria-expanded=\{showMobilePanel\}/);
  assert.match(source, /onClick=\{\(\) => setMobileMenuOpen\(\(open\) => !open\)\}/);
  assert.match(source, /lg:hidden/);
  assert.match(source, /hidden lg:block/);
  assert.doesNotMatch(source, /overflow-x-auto/);
  assert.doesNotMatch(source, /\[scrollbar-width:none\]/);
});

test("desktop wiki sidebars stay sticky while scrolling", async () => {
  const sidebarSource = await readFile(new URL("../src/components/wiki/wiki-sidebar.tsx", import.meta.url), "utf8");

  assert.match(
    sidebarSource,
    /<aside className="min-w-0 lg:sticky lg:top-\[98px\] lg:max-h-\[calc\(100dvh-122px\)\] lg:self-start lg:overflow-y-auto lg:border-r/,
  );
  assert.doesNotMatch(sidebarSource, /<div className="lg:sticky lg:top-\[98px\]"/);

  const tocSource = await readFile(new URL("../src/components/wiki/wiki-toc.tsx", import.meta.url), "utf8");

  assert.match(
    tocSource,
    /<aside className="hidden xl:sticky xl:top-\[102px\] xl:block xl:max-h-\[calc\(100dvh-130px\)\] xl:self-start xl:overflow-y-auto xl:border-l/,
    "shared wiki table of contents should stay sticky on desktop",
  );

  for (const page of rightSidebarPages) {
    const source = await readFile(new URL(`../src/app/${page}/page.tsx`, import.meta.url), "utf8");

    assert.match(source, /<WikiToc\b/, `${page} should render its right sidebar through the shared WikiToc`);
    assert.doesNotMatch(source, /function TableOfContents/, `${page} should not keep a local table of contents`);
  }
});
