import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = (relativePath) => readFile(new URL(relativePath, import.meta.url), "utf8");

for (const name of ["login", "register"]) {
  test(`${name} uses the deployment's verification widget and requires a fresh token`, async () => {
    const page = await source(`../../src/app/(auth)/${name}/page.tsx`);
    const form = await source(`../../src/features/auth/${name}-form.tsx`);
    assert.match(page, /siteKey=\{readRuntimeSetting\("NEXT_PUBLIC_TURNSTILE_SITE_KEY"\)\}/);
    assert.match(form, /<AuthCaptcha siteKey=\{siteKey\}/);
    assert.match(form, /disabled=\{form\.formState\.isSubmitting \|\| !captchaToken\}/);
    assert.match(form, /resetCaptcha\(\)/);
  });
}

test("resetting or expiring verification clears the previous token", async () => {
  const widget = await source("../../src/features/auth/components/auth-captcha.tsx");
  assert.match(widget, /setToken\(null\);\s*ref\.current\?\.reset\(\)/);
  assert.match(widget, /onExpire=\{\(\) => onTokenChange\(null\)\}/);
  assert.match(widget, /onError=\{\(\) => onTokenChange\(null\)\}/);
  assert.match(widget, /role="status">\{t\("verificationUnavailable"\)\}/);
});
