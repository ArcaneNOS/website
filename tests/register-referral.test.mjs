import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("register page ignores malformed referral codes instead of blocking account creation", async () => {
  const page = await readFile(new URL("../src/app/(auth)/register/page.tsx", import.meta.url), "utf8");

  assert.match(page, /function getReferralCodeForRegistration/);
  assert.match(page, /REFERRAL_CODE_PATTERN\.test\(trimmed\)/);
  assert.match(page, /getReferralCodeForRegistration\(data\.referralCode\)/);
  assert.doesNotMatch(page, /Referral code must be at most 20 characters/);
  assert.doesNotMatch(page, /Referral code can only contain/);
});

test("register api retries without invalid referral codes", async () => {
  const route = await readFile(new URL("../src/app/api/auth/register/route.ts", import.meta.url), "utf8");

  assert.match(route, /const INVALID_REFERRAL_ERROR = "Invalid referral code"/);
  assert.match(route, /function shouldRetryWithoutReferral/);
  assert.match(route, /data\?\.error === INVALID_REFERRAL_ERROR/);
  assert.match(route, /data === null && res\.status >= 500/);
  assert.match(route, /hasReferralCode\(body\)/);
  assert.match(route, /postRegistration\(withoutReferralCode\(body\)\)/);
  assert.match(route, /delete retryBody\.referralCode/);
});
