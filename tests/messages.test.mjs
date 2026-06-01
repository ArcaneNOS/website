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
];

function getNestedValue(source, path) {
  return path.split(".").reduce((current, key) => current?.[key], source);
}

test("English wheel spin cost label includes spin cost", () => {
  assert.match(enMessages.wheel.spinsLeft, /\{cost\}/);
});

test("daily rewards and wiki messages exist for every supported locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    for (const key of dailyRewardPageKeys) {
      assert.equal(typeof getNestedValue(messages.dailyRewards, key), "string", `${locale} dailyRewards.${key}`);
    }

    for (const key of wikiKeys) {
      assert.equal(typeof getNestedValue(messages.wiki, key), "string", `${locale} wiki.${key}`);
    }
  }
});

test("daily rewards claim copy uses claim language instead of login language", () => {
  assert.match(enMessages.dailyRewards.continueStreak, /^Claim\b/);
  assert.doesNotMatch(enMessages.dailyRewards.continueStreak, /Log in/i);
});
