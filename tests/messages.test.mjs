import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const enMessages = JSON.parse(await readFile(new URL("../messages/en.json", import.meta.url), "utf8"));
const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

const dailyRewardPageKeys = [
  "title",
  "subtitle",
  "streakLabel",
  "daysLabel",
  "continueStreak",
  "trackHeading",
  "resetTitle",
  "resetBody",
  "day",
  "rewardArcaneCoins",
  "rewardMysteryFeathers",
  "rewardUpgradeScrolls",
  "rewardRaidSupplies",
  "rewardPetTreats",
  "rewardCostumeDyes",
  "rewardRuneFragments",
  "rewardJackpotBundle",
  "claimButton",
  "selectCharacter",
  "noCharacters",
  "tierDaily",
  "tierWeekly",
  "tierMonthly",
  "claiming",
  "claimReady",
  "claimSuccess",
  "claimError",
  "loginToClaim",
  "loadingStatus",
];

const wikiKeys = [
  "searchPlaceholder",
  "searchShortcut",
  "sections.gettingStarted",
  "sections.features",
  "sections.developers",
  "sidebar.introduction",
  "sidebar.installation",
  "sidebar.basicUsage",
  "sidebar.configuration",
  "sidebar.faq",
  "sidebar.overview",
  "sidebar.quests",
  "sidebar.modules",
  "sidebar.commands",
  "sidebar.permissions",
  "sidebar.webDashboard",
  "sidebar.apiReference",
  "sidebar.events",
  "sidebar.hooks",
  "sidebar.scripting",
  "sidebar.database",
  "changelog.title",
  "changelog.subtitle",
  "breadcrumbLabel",
  "breadcrumbs.gettingStarted",
  "breadcrumbs.introduction",
  "title",
  "intro",
  "introStrong",
  "introSuffix",
  "callout",
  "whatIsTitle",
  "whatIsBody",
  "keyFeaturesTitle",
  "features.customizable.title",
  "features.customizable.body",
  "features.modular.title",
  "features.modular.body",
  "features.dashboard.title",
  "features.dashboard.body",
  "features.developer.title",
  "features.developer.body",
  "gettingStartedTitle",
  "gettingStartedBody",
  "steps.install.title",
  "steps.install.body",
  "steps.configure.title",
  "steps.configure.body",
  "steps.explore.title",
  "steps.explore.body",
  "previous",
  "next",
  "tocTitle",
  "toc.whatIsArcane",
  "toc.keyFeatures",
  "toc.whatCanArcaneDo",
  "toc.communitySupport",
  "questsCard.title",
  "questsCard.body",
  "questsCard.action",
];

const questKeys = [
  "title",
  "subtitle",
  "selectCharacter",
  "noCharacters",
  "selectedCharacter",
  "characterLevel",
  "unlockedCount",
  "lockedCount",
  "allUnlocked",
  "lockedNotice",
  "mainLine",
  "requiredLevel",
  "npc",
  "map",
  "objectives",
  "rewards",
  "lockedQuest",
  "lockedDescription",
  "noUnlocked",
  "unknownNpc",
  "unknownReward",
  "rawData",
];

function getNestedValue(source, path) {
  return path.split(".").reduce((current, key) => current?.[key], source);
}

function flattenStrings(source, prefix = "") {
  return Object.entries(source).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return flattenStrings(value, path);
    }
    return typeof value === "string" ? [[path, value]] : [];
  });
}

function hasReplacementQuestionMark(value) {
  return /\?{2,}/.test(value)
    || /(^|[^\s¿])\?(?=\p{L})/u.test(value)
    || /\p{L}\?(?=\s+\p{Ll})/u.test(value);
}

const allowedQuestionMarkPaths = new Set([
  "auth.noAccount",
  "auth.cantSignIn",
  "auth.hasAccount",
  "auth.cantSignUp",
  "buyCoins.needSupport",
  "wiki.whatIsTitle",
  "wiki.gettingStartedBody",
  "wiki.toc.whatIsArcane",
  "wiki.toc.whatCanArcaneDo",
]);

test("English wheel spin cost label includes spin cost", () => {
  assert.match(enMessages.wheel.spinsLeft, /\{cost\}/);
});

test("daily rewards and wiki messages exist for every supported locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.nav.quests, "string", `${locale} nav.quests`);

    for (const key of dailyRewardPageKeys) {
      assert.equal(typeof getNestedValue(messages.dailyRewards, key), "string", `${locale} dailyRewards.${key}`);
    }

    for (const key of wikiKeys) {
      assert.equal(typeof getNestedValue(messages.wiki, key), "string", `${locale} wiki.${key}`);
    }

    for (const key of questKeys) {
      assert.equal(typeof getNestedValue(messages.quests, key), "string", `${locale} quests.${key}`);
    }
  }
});

test("daily rewards claim copy uses claim language instead of login language", () => {
  assert.match(enMessages.dailyRewards.continueStreak, /^Claim\b/);
  assert.doesNotMatch(enMessages.dailyRewards.continueStreak, /Log in/i);
});

test("localized messages do not contain replacement question marks", async () => {
  for (const locale of locales.filter((entry) => entry !== "en")) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));
    const corrupted = flattenStrings(messages)
      .filter(([path, value]) => {
        if (!value.includes("?")) return false;
        return !allowedQuestionMarkPaths.has(path) || hasReplacementQuestionMark(value);
      })
      .map(([path, value]) => `${locale}.${path}: ${value}`);

    assert.deepEqual(corrupted, []);
  }
});
