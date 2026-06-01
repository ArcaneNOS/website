import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("mobile navbar sheet scrolls and preserves bottom safe-area padding", async () => {
  const source = await readFile(new URL("../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(source, /overflow-y-auto/);
  assert.match(source, /overscroll-contain/);
  assert.match(source, /pb-\[calc\(1\.5rem\+env\(safe-area-inset-bottom\)\)\]/);
});
