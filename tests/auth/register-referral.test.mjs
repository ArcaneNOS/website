import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("register page ignores malformed referral codes instead of blocking account creation", async () => {
  const page = await readFile(new URL("../../src/features/auth/register-form.tsx", import.meta.url), "utf8");

  assert.match(page, /function getReferralCodeForRegistration/);
  assert.match(page, /REFERRAL_CODE_PATTERN\.test\(trimmed\)/);
  assert.match(page, /getReferralCodeForRegistration\(data\.referralCode\)/);
  assert.doesNotMatch(page, /Referral code must be at most 20 characters/);
  assert.doesNotMatch(page, /Referral code can only contain/);
});

test("register api forwards client identity without retrying consumed captcha tokens", async () => {
  const route = await readFile(new URL("../../src/app/api/auth/register/route.ts", import.meta.url), "utf8");

  assert.match(route, /function buildBackendHeaders/);
  assert.match(route, /headers\.set\("CF-Connecting-IP", clientIp\)/);
  assert.match(route, /headers\.set\("X-Forwarded-For", clientIp\)/);
  assert.match(route, /headers\.set\("X-ClientId", clientIp\)/);
  assert.doesNotMatch(route, /Invalid referral code/);
  assert.doesNotMatch(route, /shouldRetryWithoutReferral/);
  assert.doesNotMatch(route, /withoutReferralCode/);
  assert.match(route, /Too many registration attempts\. Please wait a minute and try again\./);
});
