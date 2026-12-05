import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("home news cards render the summary only", async () => {
  const source = await readFile(new URL("../../src/features/home/components/news-section.tsx", import.meta.url), "utf8");

  assert.match(source, /const previewText = article\.summary \?\? "";/);
  assert.match(source, /highlightKeywords\(previewText, article\.tags\)/);
  assert.doesNotMatch(source, /article\.content/);
  assert.doesNotMatch(source, /const fullText/);
});
