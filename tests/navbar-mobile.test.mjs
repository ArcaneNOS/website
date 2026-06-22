import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("mobile navbar sheet scrolls and preserves bottom safe-area padding", async () => {
  const source = await readFile(new URL("../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(source, /overflow-y-auto/);
  assert.match(source, /overscroll-contain/);
  assert.match(source, /pb-\[calc\(1\.5rem\+env\(safe-area-inset-bottom\)\)\]/);
});

test("navbar exposes wiki navigation in source and locales", async () => {
  const source = await readFile(new URL("../src/components/layout/navbar.tsx", import.meta.url), "utf8");
  const messages = JSON.parse(await readFile(new URL("../messages/en.json", import.meta.url), "utf8"));

  assert.match(source, /key: "wiki" as const, href: "\/wiki"/);
  assert.equal(messages.nav.wiki, "Wiki");
});

test("navbar download controls point to the public setup installer", async () => {
  const source = await readFile(new URL("../src/components/layout/navbar.tsx", import.meta.url), "utf8");
  const downloads = await readFile(new URL("../src/lib/downloads.ts", import.meta.url), "utf8");

  assert.match(downloads, /https:\/\/cdn\.arcanegn\.com\/client\/ArcaneSetup\.exe/);
  assert.match(source, /href=\{ARCANE_INSTALLER_DOWNLOAD_URL\}/);
  assert.match(source, /download=\{ARCANE_INSTALLER_FILE_NAME\}/);
});

test("navbar coin balance uses a contrast-safe badge on light backgrounds", async () => {
  const source = await readFile(new URL("../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(source, /function NavbarCoinBalance/);
  assert.match(source, /bg-\[#071a3f\]/);
  assert.match(source, /text-\[#ffda45\]/);
  assert.match(source, /<NavbarCoinBalance coins=\{user\.coins\} size="compact" \/>/);
  assert.match(source, /<NavbarCoinBalance coins=\{user\.coins\} \/>/);
  assert.doesNotMatch(source, /text-\[#fecc08\]\">\{user\.coins\}/);
});
