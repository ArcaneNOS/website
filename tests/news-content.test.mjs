import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { normalizeArticle } from "../src/lib/article-normalization.ts";

test("normalizes backend text as article content", () => {
  const article = normalizeArticle({
    id: "b4e46227-4598-40b2-a2bb-d5c4e9f2ef7b",
    title: "Launch Week Improvements",
    summary: "Short launcher summary",
    text: "Full article body\n\nSecond body paragraph",
    image: null,
    author: "Arcane Team",
    uploadDate: "2026-06-23T14:30:00Z",
  });

  assert.equal(article.content, "Full article body\n\nSecond body paragraph");
});

test("article detail paragraphs prefer content over summary", async () => {
  const source = await readFile(new URL("../src/lib/news.ts", import.meta.url), "utf8");

  assert.match(source, /const text = article\.content \?\? article\.summary \?\? "";/);
  assert.doesNotMatch(source, /\[article\.summary,\s*article\.content\]/);
});
