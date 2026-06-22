import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("root metadata targets NosTale private server search and text-only embeds", async () => {
  const source = await readFile(new URL("../src/app/layout.tsx", import.meta.url), "utf8");

  assert.match(source, /const siteTitle = "Arcane - NosTale Private Server";/);
  assert.match(source, /const siteDescription = "Arcane is a fresh NosTale private server/);
  assert.match(source, /metadataBase: new URL\(siteUrl\)/);
  assert.match(source, /alternates:\s*\{\s*canonical: "\/"/);
  assert.match(source, /"NosTale private server"/);
  assert.match(source, /"NosTale server"/);
  assert.match(source, /"ArcaneGN"/);
  assert.match(source, /openGraph:/);
  assert.match(source, /twitter:/);
  assert.match(source, /card: "summary"/);
  assert.doesNotMatch(source, /sitePreviewImage/);
  assert.doesNotMatch(source, /\/assets\/elitepvpers-nostale\/01-arcane-nostale-hero\.png/);
  assert.doesNotMatch(source, /Arcane - Game Server/);
});
