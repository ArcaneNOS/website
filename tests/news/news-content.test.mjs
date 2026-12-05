import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { getArticleContentBlocks } from "../../src/features/news/article-content.ts";
import { normalizeArticle } from "../../src/features/news/article-normalization.ts";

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
  assert.equal(article.publishedAt, "2026-06-23T14:30:00Z");
});

test("article detail content splits Windows newlines and promotes section labels", () => {
  const blocks = getArticleContentBlocks({
    summary: "Short launcher summary",
    content:
      "Launch week brought a large update focused on making Arcane smoother.\r\n\r\nProgression and gold\r\n\r\nSP3 and SP4 quest gold requirements were reduced to 100,000 gold each.\r\n\r\nWebsite, launcher, and rewards\r\n\r\nThe launcher now handles second account creation correctly.",
  });

  assert.deepEqual(blocks, [
    {
      type: "paragraph",
      text: "Launch week brought a large update focused on making Arcane smoother.",
    },
    {
      type: "heading",
      text: "Progression and gold",
    },
    {
      type: "paragraph",
      text: "SP3 and SP4 quest gold requirements were reduced to 100,000 gold each.",
    },
    {
      type: "heading",
      text: "Website, launcher, and rewards",
    },
    {
      type: "paragraph",
      text: "The launcher now handles second account creation correctly.",
    },
  ]);
});

test("article detail renders structured content blocks", async () => {
  const source = await readFile(new URL("../../src/features/news/news.ts", import.meta.url), "utf8");
  const pageSource = await readFile(new URL("../../src/app/news/[articleId]/page.tsx", import.meta.url), "utf8");

  assert.match(source, /const text = article\.content \?\? article\.summary \?\? "";/);
  assert.doesNotMatch(source, /\[article\.summary,\s*article\.content\]/);
  assert.match(pageSource, /getArticleContentBlocks\(article\)/);
  assert.match(pageSource, /block\.type === "heading"/);
  assert.match(pageSource, /<h2/);
});
