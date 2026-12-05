import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

function parseWebpChunks(buffer) {
  assert.equal(buffer.subarray(0, 4).toString("ascii"), "RIFF");
  assert.equal(buffer.subarray(8, 12).toString("ascii"), "WEBP");

  const chunks = [];
  let offset = 12;
  while (offset + 8 <= buffer.length) {
    const type = buffer.subarray(offset, offset + 4).toString("ascii");
    const size = buffer.readUInt32LE(offset + 4);
    const dataOffset = offset + 8;
    chunks.push({ type, size, dataOffset });
    offset = dataOffset + size + (size % 2);
  }
  return chunks;
}

test("daily rewards page content matches the 30-day grid layout", async () => {
  const source = await readFile(
    new URL("../../src/features/daily-rewards/components/daily-rewards-page-content.tsx", import.meta.url),
    "utf8",
  );
  const css = await readFile(new URL("../../src/app/globals.css", import.meta.url), "utf8");

  assert.match(source, /useTranslations\("dailyRewards"\)/);
  assert.match(source, /useDailyRewards/);
  assert.match(source, /useAuthGuard/);
  assert.match(source, /ProtectedRouteFallback/);
  assert.match(source, /useAuth/);
  assert.match(source, /if \(!user\) return <ProtectedRouteFallback \/>;/);
  assert.doesNotMatch(source, /buildLoginHref/);
  assert.match(source, /t\("title"\)/);
  assert.match(source, /t\("streakLabel"\)/);
  assert.match(source, /t\("continueStreak"\)/);
  assert.match(source, /t\("trackHeading"\)/);
  assert.match(source, /t\("resetTitle"\)/);
  assert.match(source, /ArcaneButton/);
  assert.match(source, /claimLabel=\{isClaiming \? t\("claiming"\) : t\("claimButton"\)\}/);
  assert.match(source, /onClaim=\{handleClaim\}/);
  assert.doesNotMatch(source, /rewardLabel=\{/);
  assert.doesNotMatch(source, /\{rewardLabel\}/);
  assert.match(source, /state === "available" \? \(/);
  assert.match(source, /<Check size=\{16\}/);
  assert.match(source, /<Lock size=\{16\}/);
  assert.doesNotMatch(source, /Log in tomorrow/);
  assert.doesNotMatch(source, /Log in every day/);
  assert.match(source, /daily-rewards-grid/);
  assert.doesNotMatch(source, /Breadcrumbs/);
  assert.doesNotMatch(source, /aria-label="Breadcrumb"/);
  assert.match(css, /@media \(min-width: 900px\)[\s\S]*grid-template-columns: repeat\(5, minmax\(0, 1fr\)\);/);
  assert.doesNotMatch(css, /grid-template-columns: repeat\(10, minmax\(0, 1fr\)\);/);
});

test("daily rewards route is protected from unauthenticated navigation", async () => {
  const navbarSource = await readFile(new URL("../../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(
    navbarSource,
    /\{ key: "dailyRewards" as const, href: "\/daily-rewards", protected: true \}/,
  );
});

test("daily reward system wires status and claim APIs", async () => {
  const serviceSource = await readFile(new URL("../../src/features/daily-rewards/daily-rewards-api.ts", import.meta.url), "utf8");
  const hookSource = await readFile(new URL("../../src/features/daily-rewards/use-daily-rewards.ts", import.meta.url), "utf8");
  const statusRoute = await readFile(new URL("../../src/app/api/daily-rewards/status/route.ts", import.meta.url), "utf8");
  const claimRoute = await readFile(new URL("../../src/app/api/daily-rewards/claim/route.ts", import.meta.url), "utf8");
  const pageSource = await readFile(
    new URL("../../src/features/daily-rewards/components/daily-rewards-page-content.tsx", import.meta.url),
    "utf8",
  );

  assert.match(serviceSource, /fetchDailyRewardsStatus/);
  assert.match(serviceSource, /claimDailyReward/);
  assert.match(serviceSource, /characterId: number/);
  assert.match(serviceSource, /\/api\/daily-rewards\/status\?characterId=\$\{characterId\}/);
  assert.match(serviceSource, /JSON\.stringify\(\{ characterId \}\)/);
  assert.match(hookSource, /useSWR/);
  assert.match(hookSource, /useSWRMutation/);
  assert.match(hookSource, /characterId/);
  assert.match(statusRoute, /searchParams\.get\("characterId"\)/);
  assert.match(statusRoute, /\/api\/daily-rewards\/status\?characterId=\$\{characterId\}/);
  assert.match(claimRoute, /characterId/);
  assert.match(claimRoute, /authenticatedProxy\("POST", "\/api\/daily-rewards\/claim"/);
  assert.match(pageSource, /selectedCharacterId/);
  assert.match(pageSource, /setSelectedCharacterId/);
});

test("daily reward definitions keep chest images while separating reward tiers", async () => {
  const source = await readFile(new URL("../../src/features/daily-rewards/daily-rewards.ts", import.meta.url), "utf8");

  assert.match(source, /export type DailyRewardTier = "daily" \| "weekly" \| "monthly"/);
  assert.match(source, /day % 30 === 0/);
  assert.match(source, /day % 7 === 0/);
  assert.match(source, /rewardMysteryFeathers/);
  assert.match(source, /rewardJackpotBundle/);
});

test("daily reward cards use tier-specific chest art and color coding", async () => {
  const pageSource = await readFile(
    new URL("../../src/features/daily-rewards/components/daily-rewards-page-content.tsx", import.meta.url),
    "utf8",
  );
  const assetsSource = await readFile(new URL("../../src/lib/assets.ts", import.meta.url), "utf8");

  assert.match(assetsSource, /imgDailyRewardDailyChest/);
  assert.match(assetsSource, /imgDailyRewardWeeklyChest/);
  assert.match(assetsSource, /imgDailyRewardMonthlyChest/);
  assert.match(assetsSource, /chest-daily-transparent\.webp/);
  assert.match(assetsSource, /chest-weekly-transparent\.webp/);
  assert.match(assetsSource, /chest-monthly-transparent\.webp/);
  assert.doesNotMatch(assetsSource, /chest-daily\.webp/);
  assert.doesNotMatch(assetsSource, /chest-weekly\.webp/);
  assert.doesNotMatch(assetsSource, /chest-monthly\.webp/);
  assert.match(pageSource, /Record<DailyRewardTier, DailyRewardVisual>/);
  assert.match(pageSource, /rewardVisuals\[reward\.tier\]/);
  assert.match(pageSource, /border-\[var\(--reward-tier-border\)\]/);
  assert.match(pageSource, /text-\[var\(--reward-tier-text\)\]/);

  await access(new URL("../../public/assets/daily-rewards/chest-daily-transparent.webp", import.meta.url));
  await access(new URL("../../public/assets/daily-rewards/chest-weekly-transparent.webp", import.meta.url));
  await access(new URL("../../public/assets/daily-rewards/chest-monthly-transparent.webp", import.meta.url));
});

test("daily reward tier chest art keeps transparent backgrounds", async () => {
  const assetPaths = [
    "../../public/assets/daily-rewards/chest-daily-transparent.webp",
    "../../public/assets/daily-rewards/chest-weekly-transparent.webp",
    "../../public/assets/daily-rewards/chest-monthly-transparent.webp",
  ];

  for (const assetPath of assetPaths) {
    const asset = await readFile(new URL(assetPath, import.meta.url));
    const chunks = parseWebpChunks(asset);
    const vp8xChunk = chunks.find((chunk) => chunk.type === "VP8X");
    const vp8lChunk = chunks.find((chunk) => chunk.type === "VP8L");
    const hasExtendedAlpha = vp8xChunk ? Boolean(asset[vp8xChunk.dataOffset] & 0x10) : false;
    const hasLosslessAlpha = vp8lChunk ? Boolean((asset.readUInt32LE(vp8lChunk.dataOffset + 1) >>> 28) & 0x01) : false;

    assert.ok(hasExtendedAlpha || hasLosslessAlpha, `${assetPath} must preserve alpha transparency`);
  }
});

test("daily reward configured item icons exist for the claim dialog", async () => {
  const iconIds = [
    285,
    397,
    950,
    1011,
    1242,
    1243,
    1338,
    1362,
    1419,
    1420,
    1421,
    1422,
    1423,
    1424,
    1425,
    1744,
    1841,
    2560,
    2646,
    2647,
    2661,
    2736,
    4578,
    10119,
    10120,
    31100,
  ];

  for (const iconId of iconIds) {
    await access(new URL(`../../public/assets/img/items/${iconId}.webp`, import.meta.url));
  }
});
