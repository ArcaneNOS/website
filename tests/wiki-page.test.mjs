import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("wiki route includes the reference documentation layout sections", async () => {
  const source = await readFile(new URL("../src/app/wiki/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /backgroundImage: `url\(\$\{imgWheelBg\}\)`/);
  assert.match(source, /getTranslations\("wiki"\)/);
  assert.match(source, /t\("title"\)/);
  assert.match(source, /t\("intro"\)/);
  assert.match(source, /t\("whatIsTitle"\)/);
  assert.match(source, /t\("keyFeaturesTitle"\)/);
  assert.doesNotMatch(source, />Introduction</);
  assert.doesNotMatch(source, /Welcome to the/);
  assert.doesNotMatch(source, /wiki-purple-glow/);
});
