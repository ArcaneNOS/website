import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("ArcaneButton uses a pointer cursor while preserving disabled cursor state", async () => {
  const source = await readFile(new URL("../../src/components/ui/arcane-button.tsx", import.meta.url), "utf8");

  assert.match(source, /cursor-pointer/);
  assert.match(source, /disabled:cursor-default/);
});

test("ArcaneLinkButton preserves the same visual variant styles as ArcaneButton", async () => {
  const source = await readFile(new URL("../../src/components/ui/arcane-button.tsx", import.meta.url), "utf8");

  assert.match(source, /<ButtonPrimitive[\s\S]*?className=\{cn\(arcaneButtonVariants\(\{ variant, tone, size \}\), className\)\}/);
  assert.match(source, /<Link[\s\S]*?className=\{cn\(arcaneButtonVariants\(\{ variant, tone, size \}\), className\)\}/);
  assert.match(source, /<ArcaneButtonContent isDisabled=\{false\} tone=\{resolvedTone\} variant=\{resolvedVariant\}>/);
});

test("navbar desktop download CTA keeps the primary button styling while linking to the installer", async () => {
  const source = await readFile(new URL("../../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(
    source,
    /<ArcaneLinkButton[\s\S]*?href=\{ARCANE_INSTALLER_DOWNLOAD_URL\}[\s\S]*?download=\{ARCANE_INSTALLER_FILE_NAME\}[\s\S]*?variant="primary"[\s\S]*?size="default"[\s\S]*?>\s*\{t\("download"\)\}\s*<\/ArcaneLinkButton>/,
  );
});

test("navbar account menu download rows keep the original menu item styling", async () => {
  const source = await readFile(new URL("../../src/components/layout/navbar.tsx", import.meta.url), "utf8");
  const menuDownloadRows =
    source.match(
      /href=\{ARCANE_INSTALLER_DOWNLOAD_URL\}\s+download=\{ARCANE_INSTALLER_FILE_NAME\}\s+onClick=\{onNavigate\}\s+className="flex items-center gap-\[17px\] text-left hover:opacity-80 transition-opacity"/g,
    ) ?? [];

  assert.equal(menuDownloadRows.length, 2);
});

test("account dropdown has a visible fallback panel before the background image loads", async () => {
  const source = await readFile(new URL("../../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(source, /AccountDropdownContent/);
  assert.match(source, /bg-\[linear-gradient\(180deg,rgba\(9,24,58,0\.98\)_0%,rgba\(5,15,37,0\.98\)_100%\)\]/);
  assert.match(source, /border-\[rgba\(107,188,243,0\.28\)\]/);
  assert.match(source, /shadow-\[0_18px_45px_rgba\(0,0,0,0\.28\)\]/);
});

test("footer has a visible top separation from page content", async () => {
  const source = await readFile(new URL("../../src/components/layout/footer.tsx", import.meta.url), "utf8");

  assert.match(source, /border-t border-\[rgba\(129,149,196,0\.18\)\]/);
  assert.match(source, /shadow-\[0_-4px_14px_rgba\(0,0,0,0\.14\)\]/);
});

test("footer keeps partner links and exposes the official social profiles", async () => {
  const source = await readFile(new URL("../../src/components/layout/footer.tsx", import.meta.url), "utf8");

  assert.match(source, /DISCORD_INVITE_CODE/);
  assert.match(source, /DISCORD_INVITE_URL/);
  assert.match(source, /sub:\s*DISCORD_INVITE_CODE/);
  assert.match(source, /href:\s*DISCORD_INVITE_URL/);
  assert.match(source, /imgDiscordIcon/);
  assert.match(source, /imgIcon2/);
  assert.match(source, /ELITEPVPERS/);
  assert.match(source, /YOUTUBE_URL/);
  assert.match(source, /INSTAGRAM_URL/);
  assert.match(source, /icon: Video/);
  assert.match(source, /icon: Camera/);
  assert.match(source, /aria-label="Social media"/);
  assert.doesNotMatch(source, /#54775/);
  assert.doesNotMatch(source, /imgRectangle1/);
  assert.doesNotMatch(source, /CHEAT-GAM3/);
  assert.doesNotMatch(source, /RAGE ZONE/);
  assert.doesNotMatch(source, /cheat-gam3\.com/);
  assert.doesNotMatch(source, /forum\.ragezone\.com/);
});
