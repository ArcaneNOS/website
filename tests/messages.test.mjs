import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const enMessages = JSON.parse(await readFile(new URL("../messages/en.json", import.meta.url), "utf8"));

test("English wheel spin cost label includes remaining spins", () => {
  assert.match(enMessages.wheel.spinsLeft, /\{cost\}/);
  assert.match(enMessages.wheel.spinsLeft, /\{remaining\}/);
});
