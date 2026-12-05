import test from "node:test";
import assert from "node:assert/strict";
import { access, stat, readFile } from "node:fs/promises";

test("fortune wheel reward icons use one shared radial distance from center", async () => {
  const source = await readFile(new URL("../../src/features/wheel/components/fortune-wheel.tsx", import.meta.url), "utf8");

  assert.match(source, /const JACKPOT_POINTER_LEFT_PERCENT = 40\.26/);
  assert.match(source, /const JACKPOT_POINTER_TOP_PERCENT = -1\.41/);
  assert.match(source, /const JACKPOT_POINTER_WIDTH_PERCENT = 19\.91/);
  assert.match(source, /const JACKPOT_POINTER_HEIGHT_PERCENT = 29\.93/);
  assert.match(source, /const JACKPOT_ICON_TOP_PERCENT = 43/);
  assert.match(source, /const JACKPOT_ICON_SIZE_PERCENT = 34/);
  assert.match(source, /const REWARD_ICON_RADIUS_PERCENT = Math\.hypot/);
  assert.match(source, /const REWARD_ICON_SIZE_PERCENT = \(JACKPOT_POINTER_WIDTH_PERCENT \* JACKPOT_ICON_SIZE_PERCENT\) \/ 100/);
  assert.match(source, /function getRewardIconPosition\(index: number\)/);
  assert.match(source, /REWARD_ICON_RADIUS_PERCENT \* Math\.cos\(radians\)/);
  assert.match(source, /REWARD_ICON_RADIUS_PERCENT \* Math\.sin\(radians\)/);
  assert.match(source, /left: `\$\{position\.x\}%`/);
  assert.match(source, /top: `\$\{position\.y\}%`/);
  assert.match(source, /width: `\$\{REWARD_ICON_SIZE_PERCENT\}%`/);
  assert.match(source, /height: `\$\{REWARD_ICON_SIZE_PERCENT\}%`/);
  assert.match(source, /transform: "translate\(-50%, -50%\)"/);
  assert.doesNotMatch(source, /translateY\(clamp/);
});

test("fortune wheel ships Blue Iced Onyx item icons for vnum and client icon id", async () => {
  for (const iconId of [5553, 32609]) {
    const iconUrl = new URL(`../../public/assets/img/items/${iconId}.webp`, import.meta.url);
    await access(iconUrl);

    const icon = await stat(iconUrl);
    assert.ok(icon.size > 0, `expected non-empty icon ${iconId}`);
  }
});
