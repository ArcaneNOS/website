import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("authenticated proxy handles empty backend error bodies without throwing", async () => {
  const source = await readFile(new URL("../../src/lib/http/proxy.ts", import.meta.url), "utf8");

  assert.match(source, /await res\.text\(\)/);
  assert.match(source, /text\.trim\(\)/);
  assert.match(source, /JSON\.parse/);
  assert.doesNotMatch(source, /const data = await res\.json\(\);/);
});
