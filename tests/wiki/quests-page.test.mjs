import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

test("main quest data is generated with level gates and display details", async () => {
  const quests = JSON.parse(await readFile(new URL("../../src/features/wiki/quests/data/main-quests.json", import.meta.url), "utf8"));

  assert.ok(Array.isArray(quests));
  assert.ok(quests.length >= 12);
  assert.equal(Math.min(...quests.map((chapter) => chapter.requiredLevel)), 56);
  assert.equal(quests.some((chapter) => chapter.requiredLevel <= 55), false);
  assert.equal(quests.some((chapter) => chapter.scriptId === 1), false);

  const firstVisibleChapter = quests.find((chapter) => chapter.scriptId === 12);
  const lateGate = quests.find((chapter) => chapter.scriptId === 23);

  assert.equal(firstVisibleChapter.requiredLevel, 56);
  assert.equal(firstVisibleChapter.map.id, 88);
  assert.equal(firstVisibleChapter.map.name, "NosCamp Cave");
  assert.equal(firstVisibleChapter.map.previewUrl, "/assets/img/maps/88.png");
  await access(new URL("../../public/assets/img/maps/88.png", import.meta.url));
  assert.equal(lateGate.requiredLevel, 81);
  assert.equal(quests.filter((chapter) => chapter.map.name === "Unknown map").length, 0);

  const catlotteChapter = quests.find((chapter) => chapter.npc.vnum === 455);
  assert.ok(catlotteChapter, "expected Catlotte chapter");
  assert.equal(catlotteChapter.npc.imageVnum, 323);
  assert.equal(catlotteChapter.npc.imageUrl, "/assets/img/npcs/323.png");
  await access(new URL("../../public/assets/img/npcs/323.png", import.meta.url));

  for (const chapter of quests) {
    assert.equal(typeof chapter.title, "string");
    assert.equal(typeof chapter.requiredLevel, "number");
    assert.equal(typeof chapter.npc.name, "string");
    assert.ok(chapter.npc.vnum === null || typeof chapter.npc.vnum === "number");
    assert.ok(chapter.npc.imageVnum === null || typeof chapter.npc.imageVnum === "number");
    assert.ok(chapter.npc.imageUrl === null || typeof chapter.npc.imageUrl === "string");
    assert.ok(Array.isArray(chapter.quests));
    assert.ok(chapter.quests.length > 0);
    if (chapter.npc.imageVnum !== null) {
      assert.equal(typeof chapter.npc.imageUrl, "string", `${chapter.npc.name} chapter image URL`);
      await access(new URL(`../../public${chapter.npc.imageUrl}`, import.meta.url));
    }

    for (const quest of chapter.quests) {
      assert.equal(typeof quest.id, "number");
      assert.equal(typeof quest.title, "string");
      assert.equal(typeof quest.description, "string");
      assert.equal(typeof quest.minLevel, "number");
      assert.equal(typeof quest.objective.label, "string");
      assert.equal(typeof quest.displayMap.name, "string");
      assert.ok(quest.displayMap.id === null || typeof quest.displayMap.id === "number");
      assert.ok(quest.displayMap.previewUrl === null || typeof quest.displayMap.previewUrl === "string");
      assert.ok(Array.isArray(quest.rewards));
      assert.ok(quest.rewards.length > 0);

      if (quest.objective.target?.imageVnum != null) {
        assert.equal(typeof quest.objective.target.imageUrl, "string", `${quest.objective.target.name} objective image URL`);
        await access(new URL(`../../public${quest.objective.target.imageUrl}`, import.meta.url));
      }

      for (const reward of quest.rewards) {
        if ("detail" in reward) {
          assert.equal(typeof reward.detail, "string");
        }
      }
    }
  }

  const itemRichReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.itemVnum && reward.itemIconUrl);

  assert.ok(itemRichReward, "expected at least one reward with item name and local icon URL");

  const mountainCaveQuest = quests
    .flatMap((chapter) => chapter.quests)
    .find((quest) => quest.id === 3004);

  assert.ok(mountainCaveQuest, "expected Mount Krem outpost quest");
  assert.equal(mountainCaveQuest.objective.map.id, 23);
  assert.equal(mountainCaveQuest.objective.map.name, "Mountain Cave 1");
  assert.equal(mountainCaveQuest.objective.map.previewUrl, "/assets/img/maps/23.png");
  assert.equal(mountainCaveQuest.displayMap.id, 23);
  assert.equal(mountainCaveQuest.displayMap.name, "Mountain Cave 1");
  assert.equal(mountainCaveQuest.displayMap.previewUrl, "/assets/img/maps/23.png");

  const goldReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.type === "Gold");

  assert.ok(goldReward, "expected at least one gold reward");
  assert.equal(goldReward.itemVnum ?? null, null);
  assert.equal(goldReward.itemName, "Gold");
  assert.equal(goldReward.itemIconUrl, "/assets/img/items/1046.webp");

  const glacernonBoxReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.itemVnum === 30020);

  assert.ok(glacernonBoxReward, "expected Glacernon Equipment Box reward");
  assert.equal(glacernonBoxReward.itemName, "Glacernon Equipment Box");
  assert.equal(glacernonBoxReward.itemIconUrl, "/assets/img/items/1744.webp");

  const flowerOilReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.itemVnum === 5916);

  assert.ok(flowerOilReward, "expected Strong Ice Flower Oil reward");
  assert.equal(flowerOilReward.itemName, "Strong Ice Flower Oil");
  assert.equal(flowerOilReward.itemIconUrl, "/assets/img/items/2456.webp");

  const johnQuest = quests
    .flatMap((chapter) => chapter.quests)
    .find((quest) => quest.id === 5478);

  assert.equal(johnQuest.objective.target.name, "John the Adventurer");
  assert.equal(johnQuest.objective.target.imageUrl, "/assets/img/npcs/1092.png");
  await access(new URL("../../public/assets/img/npcs/1092.png", import.meta.url));

  const afterLevelUpExpReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.rawType === 3 && reward.rawData[0] === 1 && reward.rawData[1] === 57);

  assert.ok(afterLevelUpExpReward, "expected visible percentage level EXP reward");
  assert.equal(afterLevelUpExpReward.type, "Level EXP");
  assert.equal(afterLevelUpExpReward.label, "1% Level EXP");
  assert.equal(afterLevelUpExpReward.detail, "Base: Lv. 57 XP table");

  const rewardLabels = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .map((reward) => reward.label);

  assert.equal(rewardLabels.some((label) => /^\d+ EXP$/.test(label)), false);
  assert.equal(rewardLabels.some((label) => /^\d+ Job EXP$/.test(label)), false);
  assert.equal(rewardLabels.some((label) => /Level EXP \(Lv\. /.test(label)), false);
  assert.equal(rewardLabels.some((label) => /Job EXP \(Job Lv\. /.test(label)), false);
  assert.equal(rewardLabels.some((label) => /^\d+ normal level$/.test(label)), false);
  assert.equal(rewardLabels.some((label) => /^\d+ normal\/job level$/.test(label)), false);
});

test("quest gating is based on a character level", async () => {
  const source = await readFile(new URL("../../src/features/wiki/quests/quests.ts", import.meta.url), "utf8");

  assert.match(source, /export function isQuestChapterUnlocked/);
  assert.match(source, /characterLevel >= chapter\.requiredLevel/);
  assert.match(source, /export function getQuestAccessSummary/);
  assert.match(source, /locked/);
});

test("public quests page uses a chapter workbench with deep links", async () => {
  const source = await readFile(new URL("../../src/app/(wiki)/quests/page.tsx", import.meta.url), "utf8");
  const workbench = await readFile(new URL("../../src/features/wiki/quests/components/quest-workbench.tsx", import.meta.url), "utf8");
  const navbar = await readFile(new URL("../../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(source, /getTranslations\("quests"\)/);
  assert.match(source, /getTranslations\("wiki"\)/);
  assert.doesNotMatch(source, /requireServerAuth|getQuestAccessSummary|getHighestCharacterLevel/);
  assert.match(source, /requestedChapter/);
  assert.match(source, /requestedQuest/);
  assert.match(source, /MAIN_QUEST_CHAPTERS\[0\]/);
  assert.match(source, /<QuestWorkbench\b/);
  assert.doesNotMatch(source, /QuestSearchInput/);

  assert.doesNotMatch(workbench, /AuthGuardRedirect|highestLevel|chapterLocked/);
  assert.match(workbench, /<WikiSidebar\b/);
  assert.match(workbench, /aria-label="Quest chapters"/);
  assert.match(workbench, /selectedChapter\.quests\.map/);
  assert.match(workbench, /chapter=\$\{chapterId\}&quest=\$\{quest\.id\}/);
  assert.match(workbench, /id=\{`quest-\$\{quest\.id\}`\}/);
  assert.match(workbench, /Lv\. \{chapter\.requiredLevel\}/);
  assert.match(workbench, /reward\.itemIconUrl/);
  assert.match(workbench, /selectedChapter\.npc\.imageUrl/);
  assert.match(workbench, /target\.imageUrl/);
  assert.match(workbench, /quest\.displayMap\.previewUrl/);
  assert.doesNotMatch(workbench, /QuestCharacterPicker/);
  assert.doesNotMatch(workbench, /selectedCharacterId/);
  assert.doesNotMatch(navbar, /\{ key: "quests" as const, href: "\/quests", protected: true \}/);
});
