import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { formatNewsDate, getNewsPublishedTime } from "../../src/features/news/news-date.ts";

test("news dates render as localized calendar dates while preserving ISO metadata", () => {
  const value = "2026-06-23T16:30:00Z";

  assert.equal(formatNewsDate(value, "en-US"), "June 23, 2026");
  assert.equal(getNewsPublishedTime(value), "2026-06-23T16:30:00.000Z");
});

test("legacy fallback article dates use deterministic UTC parsing", () => {
  assert.equal(formatNewsDate("2026 - 06 - 22   12:00", "en-US"), "June 22, 2026");
  assert.equal(getNewsPublishedTime("2026 - 06 - 22   12:00"), "2026-06-22T12:00:00.000Z");
});

test("invalid news dates remain readable instead of throwing", () => {
  assert.equal(formatNewsDate("Date unavailable", "en-US"), "Date unavailable");
  assert.equal(getNewsPublishedTime("Date unavailable"), undefined);
});

test("every news surface uses semantic time elements and the shared formatter", async () => {
  const files = [
    "../../src/features/home/components/news-section.tsx",
    "../../src/app/news/page.tsx",
    "../../src/app/news/[articleId]/page.tsx",
  ];

  for (const file of files) {
    const source = await readFile(new URL(file, import.meta.url), "utf8");
    assert.match(source, /<time/);
    assert.match(source, /formatNewsDate\(/);
    assert.match(source, /getNewsPublishedTime\(/);
  }
});
