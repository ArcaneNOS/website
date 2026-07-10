import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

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
  const middleware = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  for (const [route, directory] of wikiRoutes) {
    const page = await readFile(new URL(`../src/app/${directory}/page.tsx`, import.meta.url), "utf8");
    assert.equal(middleware.includes(`"${route}"`), false, `${route} exact route must be public`);
    assert.equal(middleware.includes(`"${route}/:path*"`), false, `${route} wildcard route must be public`);
    assert.doesNotMatch(page, /requireServerAuth|AuthGuardRedirect/, `${route} must not have a page-level auth guard`);
  }
});

test("wiki search is public", async () => {
  const middleware = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const route = await readFile(new URL("../src/app/api/wiki/search/route.ts", import.meta.url), "utf8");

  assert.doesNotMatch(middleware, /"\/api\/wiki\/search"/);
  assert.doesNotMatch(route, /requireServerAuth|AUTH_COOKIE_NAME/);
});

test("account-bound routes remain protected", async () => {
  const middleware = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  for (const route of ["/account-settings", "/buy-coins", "/invoices", "/referrals", "/shop", "/wheel"]) {
    assert.equal(middleware.includes(`"${route}"`), true, `${route} exact route is protected`);
    assert.equal(middleware.includes(`"${route}/:path*"`), true, `${route} wildcard route is protected`);
  }
});
