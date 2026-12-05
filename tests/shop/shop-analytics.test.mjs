import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("shop analytics service posts supported funnel events", async () => {
  const service = await readFile(new URL("../../src/features/shop/shop-api.ts", import.meta.url), "utf8");

  assert.match(service, /export type ShopAnalyticsEvent/);
  assert.match(service, /"shop_viewed"/);
  assert.match(service, /"buy_coins_clicked"/);
  assert.match(service, /trackShopEvent/);
  assert.match(service, /fetch\("\/api\/shop\/analytics"/);
  assert.match(service, /JSON\.stringify\(\{ eventType, metadata \}\)/);
});

test("shop analytics route proxies authenticated events to the backend", async () => {
  const route = await readFile(new URL("../../src/app/api/shop/analytics/route.ts", import.meta.url), "utf8");

  assert.match(route, /authenticatedProxy\("POST", "\/api\/shop\/analytics"/);
  assert.match(route, /allowedEvents/);
  assert.match(route, /shop_viewed/);
  assert.match(route, /buy_coins_clicked/);
});

test("shop page tracks a shop view once the authenticated user is available", async () => {
  const page = await readFile(new URL("../../src/features/shop/shop-page.tsx", import.meta.url), "utf8");

  assert.match(page, /trackShopEvent/);
  assert.match(page, /useEffect\(\(\) => \{[\s\S]*"shop_viewed"/);
  assert.match(page, /metadata:\s*\{[\s\S]*accountId,/);
});

test("buy coins page tracks Stripe checkout intent before creating checkout", async () => {
  const page = await readFile(new URL("../../src/features/billing/buy-coins-page.tsx", import.meta.url), "utf8");

  assert.match(page, /trackShopEvent/);
  assert.match(page, /"buy_coins_clicked"/);
  assert.match(page, /provider/);
  assert.match(page, /packageCount: checkoutItems\.length/);
});
