import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const fallbackSiteKey = "0x4AAAAAADnWqYBs3gJvQ_mb";
const oldDummySiteKey = "1x00000000000000000000AA";

test("auth pages use the configured Turnstile fallback site key", async () => {
  const pages = [
    "../src/app/(auth)/login/page.tsx",
    "../src/app/(auth)/register/page.tsx",
  ];

  for (const page of pages) {
    const source = await readFile(new URL(page, import.meta.url), "utf8");

    assert.match(source, new RegExp(`\\|\\| "${fallbackSiteKey}"`), page);
    assert.doesNotMatch(source, new RegExp(oldDummySiteKey), page);
  }
});
