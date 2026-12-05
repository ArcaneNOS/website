import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const enMessages = JSON.parse(await readFile(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8"));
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
  "sidebar.passives",
  "sidebar.arena",
  "sidebar.raidBoxes",
  "sidebar.sealMechanics",
  "sidebar.goldEater",
  "sidebar.accessories",
  "sidebar.jewels",
  "sidebar.act4Rework",
  "sidebar.levelBoxes",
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
  "guidesTitle",
  "guidesIntro",
  "callout",
  "whatIsTitle",
  "whatIsBody",
  "feedbackPrefix",
  "feedbackLink",
  "tocTitle",
  "toc.guides",
  "toc.whatIsArcane",
];

const removedWikiKeys = [
  "questsCard",
  "keyFeaturesTitle",
  "features",
  "gettingStartedTitle",
  "gettingStartedBody",
  "steps",
  "previous",
  "next",
  "toc.keyFeatures",
  "toc.whatCanArcaneDo",
  "toc.communitySupport",
];

const passivesGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "npcTitle",
  "npcBody",
  "mapCaption",
  "materialsTitle",
  "effectsTitle",
  "backLabel",
  "toc.npc",
];

const raidBoxesGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "normalBox",
  "legendaryBox",
  "rewardsTitle",
  "chanceLabel",
  "rollsLabel",
  "categoryLabel",
  "searchPlaceholder",
  "noSearchResults",
  "backLabel",
];

const sealMechanicsGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "sealBossesTitle",
  "bossLabel",
  "bossDescription",
  "mapLabel",
  "positionLabel",
  "killsLabel",
  "dropLabel",
  "chanceLabel",
  "guaranteedLabel",
  "mapPreviewLabel",
  "searchPlaceholder",
  "noSearchResults",
  "backLabel",
  "groups.early",
  "groups.kertos",
  "groups.valakus",
  "groups.grenigas",
  "toc.sealBosses",
];

const arenaGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "rulesTitle",
  "arenaTypeLabel",
  "cooldownLabel",
  "entryLabel",
  "petsLabel",
  "damageReductionLabel",
  "partyLabel",
  "familyLabel",
  "officialRulesLabel",
  "normalTitle",
  "normalSummary",
  "normalCooldown",
  "normalEntry",
  "normalPets",
  "normalDamageReduction",
  "gloryTitle",
  "glorySummary",
  "gloryOfficial",
  "gloryDamageReduction",
  "gloryParty",
  "familyTitle",
  "familySummary",
  "familyOfficial",
  "familyParty",
  "familyRestriction",
  "backLabel",
  "toc.arenaTypes",
];

const removedArenaGuideKeys = [
  "normalParty",
  "normalFamily",
  "gloryFamily",
  "familyDamageReduction",
];

const act4ReworkGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "craftingTitle",
  "npcLabel",
  "mapLabel",
  "positionLabel",
  "acquisitionLabel",
  "materialLabel",
  "outputLabel",
  "backLabel",
  "toc.crafting",
];

const levelBoxesGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "boxesTitle",
  "questTitle",
  "questObjectiveLabel",
  "questRewardLabel",
  "shellsTitle",
  "scalingTitle",
  "boxesBody",
  "scalingBody",
  "classLabel",
  "gearLabel",
  "shellLabel",
  "rateLabel",
  "backLabel",
  "toc.boxes",
  "toc.shells",
  "toc.scaling",
];

const goldEaterGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "wheelTitle",
  "rewardsTitle",
  "partnerTitle",
  "effectsTitle",
  "spinCostLabel",
  "jackpotChanceLabel",
  "normalRewardsLabel",
  "semiJackpotLabel",
  "jackpotLabel",
  "amountLabel",
  "chanceLabel",
  "partnerBody",
  "backLabel",
  "toc.wheel",
  "toc.rewards",
  "toc.partner",
];

const accessoriesGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "searchPlaceholder",
  "noSearchResults",
  "effectsTitle",
  "changesTitle",
  "bestForLabel",
  "buffLabel",
  "levelLabel",
  "acquisitionLabel",
  "itemsLabel",
  "backLabel",
];

const jewelsGuideKeys = [
  "eyebrow",
  "title",
  "subtitle",
  "searchPlaceholder",
  "noSearchResults",
  "itemsLabel",
  "levelLabel",
  "typeLabel",
  "dropsTitle",
  "effectsTitle",
  "notesTitle",
  "backLabel",
  "toc.ancient",
  "toc.kertos",
];

const removedSealMechanicsGuideKeys = [
  "overviewTitle",
  "overviewBody",
  "counterTitle",
  "counterBody",
  "dropTitle",
  "dropBody",
  "visibilityTitle",
  "visibilityBody",
  "raidInsideTitle",
  "raidInsideBody",
  "oldDropsRemovedLabel",
  "overrideDropLabel",
  "toc.overview",
  "toc.raidInside",
  "searchButton",
];

const removedAct4ReworkGuideKeys = [
  "overviewTitle",
  "pointsTitle",
  "itemsTitle",
  "rankingTitle",
  "effectsTitle",
  "toc.overview",
  "toc.points",
  "toc.items",
  "toc.ranking",
  "toc.effects",
  "quantityLabel",
];

const questKeys = [
  "title",
  "subtitle",
  "searchPlaceholder",
  "noSearchResults",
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
  "wiki.toc.whatIsArcane",
]);

test("English wheel spin cost label includes spin cost", () => {
  assert.match(enMessages.wheel.spinsLeft, /\{cost\}/);
});

test("daily rewards and wiki messages exist for every supported locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.nav.quests, "string", `${locale} nav.quests`);

    for (const key of dailyRewardPageKeys) {
      assert.equal(typeof getNestedValue(messages.dailyRewards, key), "string", `${locale} dailyRewards.${key}`);
    }

    for (const key of wikiKeys) {
      assert.equal(typeof getNestedValue(messages.wiki, key), "string", `${locale} wiki.${key}`);
    }

    for (const key of removedWikiKeys) {
      assert.equal(getNestedValue(messages.wiki, key), undefined, `${locale} wiki.${key} should not be used`);
    }

    for (const key of passivesGuideKeys) {
      assert.equal(typeof getNestedValue(messages.passivesGuide, key), "string", `${locale} passivesGuide.${key}`);
    }

    for (const key of raidBoxesGuideKeys) {
      assert.equal(typeof getNestedValue(messages.raidBoxesGuide, key), "string", `${locale} raidBoxesGuide.${key}`);
    }

    assert.equal(messages.raidBoxesGuide.searchButton, undefined, `${locale} raidBoxesGuide.searchButton should not be used`);

    for (const key of arenaGuideKeys) {
      assert.equal(typeof getNestedValue(messages.arenaGuide, key), "string", `${locale} arenaGuide.${key}`);
    }

    for (const key of removedArenaGuideKeys) {
      assert.equal(getNestedValue(messages.arenaGuide, key), undefined, `${locale} arenaGuide.${key} should not be used`);
    }

    for (const key of sealMechanicsGuideKeys) {
      assert.equal(typeof getNestedValue(messages.sealMechanicsGuide, key), "string", `${locale} sealMechanicsGuide.${key}`);
    }

    for (const key of removedSealMechanicsGuideKeys) {
      assert.equal(getNestedValue(messages.sealMechanicsGuide, key), undefined, `${locale} sealMechanicsGuide.${key} should not be used`);
    }

    for (const key of act4ReworkGuideKeys) {
      assert.equal(typeof getNestedValue(messages.act4ReworkGuide, key), "string", `${locale} act4ReworkGuide.${key}`);
    }

    for (const key of removedAct4ReworkGuideKeys) {
      assert.equal(getNestedValue(messages.act4ReworkGuide, key), undefined, `${locale} act4ReworkGuide.${key} should not be used`);
    }

    for (const key of levelBoxesGuideKeys) {
      assert.equal(typeof getNestedValue(messages.levelBoxesGuide, key), "string", `${locale} levelBoxesGuide.${key}`);
    }

    for (const key of goldEaterGuideKeys) {
      assert.equal(typeof getNestedValue(messages.goldEaterGuide, key), "string", `${locale} goldEaterGuide.${key}`);
    }

    for (const key of accessoriesGuideKeys) {
      assert.equal(typeof getNestedValue(messages.accessoriesGuide, key), "string", `${locale} accessoriesGuide.${key}`);
    }

    for (const key of jewelsGuideKeys) {
      assert.equal(typeof getNestedValue(messages.jewelsGuide, key), "string", `${locale} jewelsGuide.${key}`);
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
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));
    const corrupted = flattenStrings(messages)
      .filter(([path, value]) => {
        if (!value.includes("?")) return false;
        return !allowedQuestionMarkPaths.has(path) || hasReplacementQuestionMark(value);
      })
      .map(([path, value]) => `${locale}.${path}: ${value}`);

    assert.deepEqual(corrupted, []);
  }
});
