import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("production builds use the public API URL", async () => {
  const apiSource = await readFile(new URL("../src/lib/api.ts", import.meta.url), "utf8");
  const wranglerSource = await readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8");
  const deployScript = await readFile(new URL("../scripts/deploy.ps1", import.meta.url), "utf8");
  const workflowSource = await readFile(new URL("../.github/workflows/deploy.yml", import.meta.url), "utf8");

  assert.match(apiSource, /DEFAULT_API_URL = "https:\/\/api\.arcanegn\.com"/);
  assert.match(wranglerSource, /"API_URL": "https:\/\/api\.arcanegn\.com"/);
  assert.match(deployScript, /\$env:API_URL = "https:\/\/api\.arcanegn\.com"/);
  assert.match(workflowSource, /API_URL: https:\/\/api\.arcanegn\.com/);
});

test("ranking section fetches live data without fake player fallback", async () => {
  const rankingSource = await readFile(new URL("../src/components/home/ranking-section.tsx", import.meta.url), "utf8");
  const rankingServiceSource = await readFile(new URL("../src/services/ranking.service.ts", import.meta.url), "utf8");

  assert.doesNotMatch(rankingSource, /fallbackRankings|NewOdin|Kawka|Pixel/);
  assert.match(rankingSource, /rankings = \[\]/);
  assert.match(rankingServiceSource, /cache: "no-store"/);
});

test("home ranking links to the full leaderboard page", async () => {
  const rankingSource = await readFile(new URL("../src/components/home/ranking-section.tsx", import.meta.url), "utf8");
  const leaderboardPageSource = await readFile(new URL("../src/app/leaderboard/page.tsx", import.meta.url), "utf8");
  const leaderboardServiceSource = await readFile(new URL("../src/services/leaderboard.service.ts", import.meta.url), "utf8");

  assert.match(rankingSource, /href="\/leaderboard"/);
  assert.match(rankingSource, /getLeaderboardOverview/);
  assert.match(leaderboardPageSource, /getLeaderboardOverview/);
  assert.match(leaderboardServiceSource, /\/api\/leaderboard/);
  assert.match(leaderboardServiceSource, /cache: "no-store"/);
});

test("home hero keeps its offer readable and gives players a clear next step", async () => {
  const heroSource = await readFile(new URL("../src/components/home/hero-section.tsx", import.meta.url), "utf8");

  assert.match(heroSource, /data-hero-copy/);
  assert.match(heroSource, /absolute inset-0 bg-\[#001030\]\/50/);
  assert.doesNotMatch(heroSource, /clip-path/);
  assert.match(heroSource, /ArcaneLinkButton/);
  assert.match(heroSource, /variant="primary"/);
  assert.match(heroSource, /variant="accent"/);
  assert.match(heroSource, /ARCANE_INSTALLER_DOWNLOAD_URL/);
  assert.match(heroSource, /href="\/wiki"/);
  assert.match(heroSource, /Download/);
  assert.doesNotMatch(heroSource, /heroPills|heroBenefits|CircleCheck|border-l-2|bg-\[#fecc08\]/);
});

test("leaderboards use one responsive live-data layout with rank-aware rows", async () => {
  const rankingSource = await readFile(new URL("../src/components/home/ranking-section.tsx", import.meta.url), "utf8");
  const leaderboardPageSource = await readFile(new URL("../src/app/leaderboard/page.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(rankingSource, /imgRankingBoard/);
  assert.doesNotMatch(rankingSource, /mobile: boolean/);
  assert.match(rankingSource, /RANK_STYLES/);
  assert.match(leaderboardPageSource, /RANK_STYLES/);
  assert.match(leaderboardPageSource, /href={`#\$\{section\.id\}`}/);
});
