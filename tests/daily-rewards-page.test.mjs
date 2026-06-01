import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("daily rewards page content matches the 30-day grid layout", async () => {
  const source = await readFile(
    new URL("../src/components/daily-rewards/daily-rewards-page-content.tsx", import.meta.url),
    "utf8",
  );
  const css = await readFile(new URL("../src/app/globals.css", import.meta.url), "utf8");

  assert.match(source, /useTranslations\("dailyRewards"\)/);
  assert.match(source, /t\("title"\)/);
  assert.match(source, /t\("streakLabel"\)/);
  assert.match(source, /t\("continueStreak"\)/);
  assert.match(source, /t\("trackHeading"\)/);
  assert.match(source, /t\("resetTitle"\)/);
  assert.match(source, /ArcaneButton/);
  assert.match(source, /claimLabel=\{t\("claimButton"\)\}/);
  assert.match(source, /isActive \? \(/);
  assert.match(source, /<Lock size=\{16\}/);
  assert.doesNotMatch(source, /Log in tomorrow/);
  assert.doesNotMatch(source, /Log in every day/);
  assert.match(source, /Array\.from\(\{ length: 30 \}/);
  assert.match(source, /daily-rewards-grid/);
  assert.doesNotMatch(source, /Breadcrumbs/);
  assert.doesNotMatch(source, /aria-label="Breadcrumb"/);
  assert.match(css, /@media \(min-width: 900px\)[\s\S]*grid-template-columns: repeat\(5, minmax\(0, 1fr\)\);/);
  assert.doesNotMatch(css, /grid-template-columns: repeat\(10, minmax\(0, 1fr\)\);/);
});
