import assert from "node:assert/strict";
import test from "node:test";
import { buildLoginHref, buildRegisterHref, resolvePostLoginPath } from "../../src/features/auth/auth-redirect.ts";

test("sign-in and registration preserve the full local return path", () => {
  const path = "/shop?category=cards&page=2";
  assert.equal(buildLoginHref(path), `/login?next=${encodeURIComponent(path)}`);
  assert.equal(buildRegisterHref(path), `/register?next=${encodeURIComponent(path)}`);
  assert.equal(resolvePostLoginPath(path), path);
});

test("a missing or nonlocal return target uses the destination's default", () => {
  for (const value of [undefined, "", "https://example.test", "relative/path"]) {
    assert.equal(buildLoginHref(value), "/login");
    assert.equal(resolvePostLoginPath(value, "/account-settings"), "/account-settings");
  }
});
