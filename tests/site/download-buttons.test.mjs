import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const installerUrl = "https://cdn.arcanegn.com/ArcaneSetup.exe";

test("download buttons point to the CDN installer", async () => {
  const downloadsSource = await readFile(new URL("../../src/lib/downloads.ts", import.meta.url), "utf8");
  const navbarSource = await readFile(new URL("../../src/components/layout/navbar.tsx", import.meta.url), "utf8");
  const heroSource = await readFile(new URL("../../src/features/home/components/hero-section.tsx", import.meta.url), "utf8");

  assert.match(downloadsSource, new RegExp(installerUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(navbarSource, /ARCANE_INSTALLER_DOWNLOAD_URL/);
  assert.match(navbarSource, /download=\{ARCANE_INSTALLER_FILE_NAME\}/);
  assert.match(heroSource, /ARCANE_INSTALLER_DOWNLOAD_URL/);
  assert.match(heroSource, /download=\{ARCANE_INSTALLER_FILE_NAME\}/);
});
