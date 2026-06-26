import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("login route forwards two factor challenge state without setting auth cookie", async () => {
  const route = await readFile(new URL("../src/app/api/auth/login/route.ts", import.meta.url), "utf8");

  assert.match(route, /twoFactorCode\?: string/);
  assert.match(route, /requiresTwoFactor/);
  assert.match(route, /if \(data\.token\)/);
});

test("login page renders a two factor code step when backend requires it", async () => {
  const page = await readFile(new URL("../src/app/(auth)/login/page.tsx", import.meta.url), "utf8");

  assert.match(page, /needsTwoFactor/);
  assert.match(page, /twoFactorCode/);
  assert.match(page, /Enter the 6-digit code/);
});

test("account settings includes two factor management card", async () => {
  const page = await readFile(new URL("../src/app/(protected)/account-settings/page.tsx", import.meta.url), "utf8");
  const service = await readFile(new URL("../src/services/user.service.ts", import.meta.url), "utf8");

  assert.match(page, /TwoFactorCard/);
  assert.match(service, /getTwoFactorStatus/);
  assert.match(service, /beginTwoFactorSetup/);
  assert.match(service, /enableTwoFactor/);
  assert.match(service, /disableTwoFactor/);
});
