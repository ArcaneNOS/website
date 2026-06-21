import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const wikiRoutes = [
  "/wiki",
  "/quests",
  "/passives",
  "/arena",
  "/raid-boxes",
  "/seal-mechanics",
  "/community-quests",
  "/akamur-coupons",
  "/gold-eater",
  "/accessories",
  "/jewels",
  "/act4-rework",
  "/level-boxes",
];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

test("all wiki routes have exact and wildcard auth middleware coverage", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  for (const route of wikiRoutes) {
    assert.match(source, new RegExp(`matcher:\\s*\\[[\\s\\S]*"${escapeRegExp(route)}"`), `${route} exact route is protected`);
    assert.match(source, new RegExp(`matcher:\\s*\\[[\\s\\S]*"${escapeRegExp(route)}/:path\\*"`), `${route} wildcard route is protected`);
  }
});

test("wiki is protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const pageSource = await readFile(new URL("../src/app/wiki/page.tsx", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/wiki"/);
  assert.match(source, /matcher:\s*\[[\s\S]*"\/wiki\/:path\*"/);
  assert.match(pageSource, /requireServerAuth\("\/wiki"\)/);
});

test("passives is protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const pageSource = await readFile(new URL("../src/app/passives/page.tsx", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/passives"/);
  assert.match(source, /matcher:\s*\[[\s\S]*"\/passives\/:path\*"/);
  assert.match(pageSource, /requireServerAuth\("\/passives"\)/);
});

test("arena is protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const pageSource = await readFile(new URL("../src/app/arena/page.tsx", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/arena"/);
  assert.match(source, /matcher:\s*\[[\s\S]*"\/arena\/:path\*"/);
  assert.match(pageSource, /requireServerAuth\("\/arena"\)/);
});

test("quests is protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/quests"/);
});

test("raid boxes are protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const pageSource = await readFile(new URL("../src/app/raid-boxes/page.tsx", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/raid-boxes"/);
  assert.match(source, /matcher:\s*\[[\s\S]*"\/raid-boxes\/:path\*"/);
  assert.match(pageSource, /requireServerAuth\("\/raid-boxes"\)/);
});

test("seal mechanics are protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const pageSource = await readFile(new URL("../src/app/seal-mechanics/page.tsx", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/seal-mechanics"/);
  assert.match(source, /matcher:\s*\[[\s\S]*"\/seal-mechanics\/:path\*"/);
  assert.match(pageSource, /requireServerAuth\("\/seal-mechanics"\)/);
});

test("Act 4 rework is protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const pageSource = await readFile(new URL("../src/app/act4-rework/page.tsx", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/act4-rework"/);
  assert.match(source, /matcher:\s*\[[\s\S]*"\/act4-rework\/:path\*"/);
  assert.match(pageSource, /requireServerAuth\("\/act4-rework"\)/);
});

test("level boxes are protected by the auth middleware", async () => {
  const source = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");
  const pageSource = await readFile(new URL("../src/app/level-boxes/page.tsx", import.meta.url), "utf8");

  assert.match(source, /matcher:\s*\[[\s\S]*"\/level-boxes"/);
  assert.match(source, /matcher:\s*\[[\s\S]*"\/level-boxes\/:path\*"/);
  assert.match(pageSource, /requireServerAuth\("\/level-boxes"\)/);
});
