import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

test("referrals page is protected and fetches referral overview", async () => {
  const middleware = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const page = await readFile(new URL("../src/app/(protected)/referrals/page.tsx", import.meta.url), "utf8");
  const content = await readFile(new URL("../src/components/referrals/referrals-page-content.tsx", import.meta.url), "utf8");
  const service = await readFile(new URL("../src/services/referrals.service.ts", import.meta.url), "utf8");
  const route = await readFile(new URL("../src/app/api/referrals/overview/route.ts", import.meta.url), "utf8");
  const navbar = await readFile(new URL("../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(middleware, /"\/referrals"/);
  assert.match(page, /ReferralsPageContent/);
  assert.match(content, /useAuthGuard/);
  assert.match(content, /fetchReferralOverview/);
  assert.match(content, /mission\.completed/);
  assert.match(content, /mission\.referrerRewardLabel/);
  assert.match(content, /friendReward/);
  assert.match(content, /yourReward/);
  assert.match(service, /fetch\("\/api\/referrals\/overview"/);
  assert.match(route, /authenticatedProxy\("GET", "\/api\/referrals\/overview"\)/);
  assert.match(navbar, /\/referrals/);
});
