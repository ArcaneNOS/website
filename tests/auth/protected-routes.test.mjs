import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { unstable_doesMiddlewareMatch } = require("next/experimental/testing/server");
const middleware = await readFile(new URL("../../src/middleware.ts", import.meta.url), "utf8");
const matcherBlock = middleware.match(/matcher:\s*\[([^\]]+)\]/)?.[1];
assert.ok(matcherBlock, "middleware must declare its matcher");
const config = { matcher: [...matcherBlock.matchAll(/"([^"]+)"/g)].map((match) => match[1]) };
const matches = (url) => unstable_doesMiddlewareMatch({ config, url, nextConfig: {} });

const wikiRoutes = [
  ["/wiki", "wiki"],
  ["/server-differences", "server-differences"],
  ["/progression", "progression"],
  ["/starter-packs", "starter-packs"],
  ["/gold-and-drops", "gold-and-drops"],
  ["/specialists", "specialists"],
  ["/land-of-death", "land-of-death"],
  ["/battle-pass", "battle-pass"],
  ["/quests", "quests"],
  ["/instant-combat", "instant-combat"],
  ["/eclipse", "eclipse"],
  ["/sunrise", "sunrise"],
  ["/raids", "raids"],
  ["/raid-boxes", "raid-boxes"],
  ["/seal-mechanics", "seal-mechanics"],
  ["/arena", "arena"],
  ["/community-quests", "community-quests"],
  ["/act4-rework", "act4-rework"],
  ["/shops-and-crafting", "shops-and-crafting"],
  ["/level-boxes", "level-boxes"],
  ["/accessories", "accessories"],
  ["/jewels", "jewels"],
  ["/passives", "passives"],
  ["/act-6-1", "act-6-1"],
  ["/companions", "companions"],
  ["/akamur-coupons", "akamur-coupons"],
  ["/gold-eater", "gold-eater"],
];

test("all wiki pages are outside the auth middleware and contain no server auth guard", async () => {
  for (const [route, directory] of wikiRoutes) {
    const page = await readFile(new URL(`../../src/app/(wiki)/${directory}/page.tsx`, import.meta.url), "utf8");
    assert.equal(matches(route), false, `${route} must be public`);
    assert.doesNotMatch(page, /requireServerAuth|AuthGuardRedirect/, `${route} must not have a page-level auth guard`);
  }
});

test("wiki search is public", async () => {
  const route = await readFile(new URL("../../src/app/api/wiki/search/route.ts", import.meta.url), "utf8");

  assert.equal(matches("/api/wiki/search"), false);
  assert.doesNotMatch(route, /requireServerAuth|AUTH_COOKIE_NAME/);
});

test("account-bound routes and checkout return paths remain protected", () => {
  for (const route of ["/account-settings", "/buy-coins", "/invoices", "/referrals", "/shop", "/wheel"]) {
    assert.equal(matches(route), true, route);
    assert.equal(matches(`${route}/details`), true, route);
  }
  assert.equal(matches("/shop/success"), true);
  assert.equal(matches("/shop/cancel"), true);
});
