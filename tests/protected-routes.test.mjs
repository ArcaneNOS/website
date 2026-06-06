import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("wiki is protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/wiki\/:path\*"/);
});

test("quests is protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/quests"/);
});
