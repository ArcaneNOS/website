import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("wheel config response does not expose selected slices before a spin", async () => {
  const source = await readFile(new URL("../../src/app/api/wheel/config/route.ts", import.meta.url), "utf8");

  assert.doesNotMatch(source, /normalizeWheelSlices/);
  assert.match(source, /delete data\.slices/);
});

test("wheel page renders spin-selected slices only after the spin response", async () => {
  const source = await readFile(new URL("../../src/app/(protected)/wheel/page.tsx", import.meta.url), "utf8");

  assert.match(source, /setSpinSlices\(\[\]\)/);
  assert.match(source, /slices=\{spinSlices\}/);
  assert.doesNotMatch(source, /config\.slices/);
});

test("wheel page never requests a free spin", async () => {
  const source = await readFile(new URL("../../src/app/(protected)/wheel/page.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(source, /config\.freeSpinAvailable/);
  assert.match(source, /useFreeSpin:\s*false/);
});

test("wheel spin updates the shared auth coin balance from the spin response", async () => {
  const source = await readFile(new URL("../../src/app/(protected)/wheel/page.tsx", import.meta.url), "utf8");
  const authProviderSource = await readFile(new URL("../../src/features/auth/auth-provider.tsx", import.meta.url), "utf8");

  assert.match(authProviderSource, /updateUserCoins: \(coins: number\) => void/);
  assert.match(authProviderSource, /setUser\(\(current\) =>/);
  assert.match(source, /useAuth/);
  assert.match(source, /updateUserCoins/);
  assert.match(source, /updateUserCoins\(result\.newBalance\)/);
});

test("wheel errors render above the wheel", async () => {
  const source = await readFile(new URL("../../src/app/(protected)/wheel/page.tsx", import.meta.url), "utf8");

  const errorIndex = source.indexOf("{error && (");
  const wheelIndex = source.indexOf("<FortuneWheel");

  assert.notEqual(errorIndex, -1);
  assert.notEqual(wheelIndex, -1);
  assert.ok(errorIndex < wheelIndex);
});

test("wheel error reserves mobile layout space instead of overlapping header copy", async () => {
  const source = await readFile(new URL("../../src/app/(protected)/wheel/page.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(source, /absolute bottom-\[calc\(100%\+12px\)\]/);
  assert.match(source, /max-w-\[min\(100%,462px\)\]/);
});

test("wheel spins progress uses responsive widths on mobile", async () => {
  const source = await readFile(new URL("../../src/features/wheel/components/spins-progress.tsx", import.meta.url), "utf8");

  assert.match(source, /w-full max-w-\[348px\]/);
  assert.match(source, /left-\[22px\] right-\[22px\]/);
  assert.doesNotMatch(source, /h-\[131px\] w-\[348px\]/);
  assert.doesNotMatch(source, /flex w-\[304px\]/);
});
