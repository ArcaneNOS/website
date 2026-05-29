import test from "node:test";
import assert from "node:assert/strict";

import { normalizeArticle } from "../src/lib/article-normalization.ts";

test("normalizes non-array article tags into a safe string array", () => {
  const article = normalizeArticle({
    id: 10,
    title: "Arcane Launch",
    summary: null,
    content: "Launch details",
    image: null,
    author: "Admin",
    publishedAt: "2026-05-29",
    tags: "launch, arcane, , release",
  });

  assert.deepEqual(article.tags, ["launch", "arcane", "release"]);
});

test("normalizes missing article tags into an empty array", () => {
  const article = normalizeArticle({
    id: "11",
    title: "Maintenance",
    summary: "Server maintenance",
    content: null,
    image: null,
    author: "Admin",
    publishedAt: "2026-05-29",
  });

  assert.deepEqual(article.tags, []);
});
