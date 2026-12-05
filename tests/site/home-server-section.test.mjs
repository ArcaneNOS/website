import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("home server time login buttons are hidden for authenticated users", async () => {
  const source = await readFile(
    new URL("../../src/features/home/components/server-section.tsx", import.meta.url),
    "utf8",
  );

  assert.match(source, /useAuth/);
  assert.match(source, /const\s+\{\s*user\s*\}\s*=\s*useAuth\(\)/);

  const loginButtons = source.match(/<ArcaneLinkButton\s+href="\/login"/g) ?? [];
  assert.equal(loginButtons.length, 2);

  const authGuards = source.match(/\{!user && \(/g) ?? [];
  assert.ok(authGuards.length >= 2);
});
