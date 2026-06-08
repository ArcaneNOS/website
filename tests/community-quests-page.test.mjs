import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];
const buttonImageSha256 = "b9f99344f7ac1511cc4ba0dd944715c410360568cdc0bb28cf63a9ebfd1bfdf7";

test("community quests wiki page presents every PDF requirement", async () => {
  const source = await readFile(new URL("../src/app/community-quests/page.tsx", import.meta.url), "utf8");

  assert.match(source, /<Navbar \/>/);
  assert.match(source, /<Footer \/>/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /requireServerAuth\("\/community-quests"\)/);
  assert.match(source, /getTranslations\("communityQuestsGuide"\)/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "communityQuests"\)/);
  assert.match(source, /communityQuestGoals/);
  assert.match(source, /Kill Monsters/);
  assert.match(source, /target: "10,000"/);
  assert.match(source, /10% EXP boost/);
  assert.match(source, /Complete Quests/);
  assert.match(source, /Global 5% chance of double drop/);
  assert.match(source, /Complete Raids/);
  assert.match(source, /Global 5% chance of double box/);
  assert.match(source, /\/assets\/wiki\/community-quests-button\.png/);
  assert.match(source, /at least 3% of the total target/);
  assert.match(source, /contributors receive the buff the next day/);
  assert.match(source, /quest is already complete/);
  assert.match(source, /Players who do not contribute never receive the buff/);
  assert.doesNotMatch(source, /source/i);
  assert.doesNotMatch(source, /Raw data/);

  const buttonImage = await readFile(new URL("../public/assets/wiki/community-quests-button.png", import.meta.url));
  assert.equal(createHash("sha256").update(buttonImage).digest("hex"), buttonImageSha256);
});

test("community quests are linked from the wiki sidebar, protected, and translated", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /WikiSidebarActiveItem = "introduction" \| "quests" \| "passives" \| "raidBoxes" \| "sealMechanics" \| "communityQuests"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.communityQuests"\)/);
  assert.match(sidebarSectionsSource, /href: "\/community-quests"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "communityQuests"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/community-quests"/);
  assert.match(middlewareSource, /matcher:\s*\[[\s\S]*"\/community-quests\/:path\*"/);

  await access(new URL("../public/assets/wiki/community-quests-button.png", import.meta.url));

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.communityQuests, "string", `${locale} wiki.sidebar.communityQuests`);
    assert.ok(messages.wiki.sidebar.communityQuests.length > 0, `${locale} wiki.sidebar.communityQuests is empty`);
    assert.equal(typeof messages.communityQuestsGuide.title, "string", `${locale} communityQuestsGuide.title`);
    assert.equal(typeof messages.communityQuestsGuide.subtitle, "string", `${locale} communityQuestsGuide.subtitle`);
    assert.equal(typeof messages.communityQuestsGuide.goalsTitle, "string", `${locale} communityQuestsGuide.goalsTitle`);
    assert.equal(typeof messages.communityQuestsGuide.targetLabel, "string", `${locale} communityQuestsGuide.targetLabel`);
    assert.equal(typeof messages.communityQuestsGuide.rewardLabel, "string", `${locale} communityQuestsGuide.rewardLabel`);
    assert.equal(typeof messages.communityQuestsGuide.interfaceTitle, "string", `${locale} communityQuestsGuide.interfaceTitle`);
    assert.equal(typeof messages.communityQuestsGuide.contributionTitle, "string", `${locale} communityQuestsGuide.contributionTitle`);
    assert.equal(typeof messages.communityQuestsGuide.backLabel, "string", `${locale} communityQuestsGuide.backLabel`);
  }
});
