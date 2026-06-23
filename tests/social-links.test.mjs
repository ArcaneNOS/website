import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { DISCORD_INVITE_CODE, DISCORD_INVITE_URL, SUPPORT_URL } from "../src/lib/social-links.ts";

test("Discord invite points to the current Arcane server", async () => {
  const source = await readFile(new URL("../src/lib/social-links.ts", import.meta.url), "utf8");

  assert.equal(DISCORD_INVITE_CODE, "UDcFeQgQHa");
  assert.equal(DISCORD_INVITE_URL, "https://discord.gg/UDcFeQgQHa");
  assert.equal(SUPPORT_URL, DISCORD_INVITE_URL);
  assert.doesNotMatch(source, /QCv5nhAN2k/);
});
