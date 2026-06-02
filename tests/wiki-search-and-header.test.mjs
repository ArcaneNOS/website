import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("wiki sidebar search is an interactive client input", async () => {
  const source = await readFile(new URL("../src/components/wiki/wiki-sidebar.tsx", import.meta.url), "utf8");

  assert.match(source, /^"use client";/);
  assert.match(source, /<input\b/);
  assert.match(source, /value=\{query\}/);
  assert.match(source, /onChange=\{\(event\) => setQuery\(event\.target\.value\)\}/);
  assert.match(source, /filteredSections/);
  assert.match(source, /window\.addEventListener\("keydown", handleKeyDown\)/);
  assert.match(source, /event\.key\.toLowerCase\(\) === "k"/);
  assert.match(source, /event\.ctrlKey \|\| event\.metaKey/);
});

test("wiki article no longer renders top breadcrumbs", async () => {
  const source = await readFile(new URL("../src/app/wiki/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<WikiSidebar\b/);
  assert.doesNotMatch(source, /function Breadcrumbs/);
  assert.doesNotMatch(source, /<Breadcrumbs\b/);
  assert.doesNotMatch(source, /breadcrumbLabel/);
});

test("wiki sidebar collapses into a compact mobile disclosure", async () => {
  const source = await readFile(new URL("../src/components/wiki/wiki-sidebar.tsx", import.meta.url), "utf8");

  assert.match(source, /const \[mobileMenuOpen, setMobileMenuOpen\] = useState\(false\)/);
  assert.match(source, /const showMobilePanel = mobileMenuOpen \|\| normalizedQuery\.length > 0/);
  assert.match(source, /type="button"/);
  assert.match(source, /aria-expanded=\{showMobilePanel\}/);
  assert.match(source, /onClick=\{\(\) => setMobileMenuOpen\(\(open\) => !open\)\}/);
  assert.match(source, /lg:hidden/);
  assert.match(source, /hidden lg:block/);
  assert.doesNotMatch(source, /overflow-x-auto/);
  assert.doesNotMatch(source, /\[scrollbar-width:none\]/);
});
