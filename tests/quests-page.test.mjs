import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

test("main quest data is generated with level gates and display details", async () => {
  const quests = JSON.parse(await readFile(new URL("../src/data/main-quests.json", import.meta.url), "utf8"));

  assert.ok(Array.isArray(quests));
  assert.ok(quests.length >= 23);

  const opening = quests.find((chapter) => chapter.scriptId === 1);
  const firstGate = quests.find((chapter) => chapter.scriptId === 2);
  const lateGate = quests.find((chapter) => chapter.scriptId === 23);

  assert.equal(opening.requiredLevel, 1);
  assert.equal(opening.map.id, 1);
  assert.equal(opening.map.name, "NosVille");
  assert.equal(opening.map.previewUrl, "/assets/img/maps/1.png");
  await access(new URL("../public/assets/img/maps/1.png", import.meta.url));
  assert.equal(opening.npc.vnum, 300);
  assert.equal(opening.npc.name, "Mimi Mentor");
  assert.equal(opening.npc.imageVnum, 300);
  assert.equal(opening.npc.imageUrl, "/assets/img/npcs/300.png");
  await access(new URL("../public/assets/img/npcs/300.png", import.meta.url));
  assert.notEqual(opening.map.name, "Unknown map");
  assert.equal(firstGate.requiredLevel, 19);
  assert.equal(lateGate.requiredLevel, 81);
  assert.equal(quests.filter((chapter) => chapter.map.name === "Unknown map").length, 0);

  const catlotteChapter = quests.find((chapter) => chapter.npc.vnum === 455);
  assert.ok(catlotteChapter, "expected Catlotte chapter");
  assert.equal(catlotteChapter.npc.imageVnum, 323);
  assert.equal(catlotteChapter.npc.imageUrl, "/assets/img/npcs/323.png");
  await access(new URL("../public/assets/img/npcs/323.png", import.meta.url));

  for (const chapter of quests) {
    assert.equal(typeof chapter.title, "string");
    assert.equal(typeof chapter.requiredLevel, "number");
    assert.equal(typeof chapter.npc.name, "string");
    assert.ok(chapter.npc.vnum === null || typeof chapter.npc.vnum === "number");
    assert.ok(chapter.npc.imageVnum === null || typeof chapter.npc.imageVnum === "number");
    assert.ok(chapter.npc.imageUrl === null || typeof chapter.npc.imageUrl === "string");
    assert.ok(Array.isArray(chapter.quests));
    assert.ok(chapter.quests.length > 0);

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

  const openingQuest = opening.quests.find((quest) => quest.id === 1997);
  assert.ok(openingQuest, "expected first rookie quest");
  assert.equal(openingQuest.displayMap.id, 1);
  assert.equal(openingQuest.displayMap.name, "NosVille");
  assert.equal(openingQuest.displayMap.previewUrl, "/assets/img/maps/1.png");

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

  const levelExpReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.rawType === 3 && reward.rawData[0] === 10 && reward.rawData[1] === 19);

  assert.ok(levelExpReward, "expected percentage level EXP reward");
  assert.equal(levelExpReward.type, "Level EXP");
  assert.equal(levelExpReward.label, "10% Level EXP");
  assert.equal(levelExpReward.detail, "Base: Lv. 19 XP table");

  const jobExpReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.rawType === 5 && reward.rawData[0] === 10 && reward.rawData[1] === 2);

  assert.ok(jobExpReward, "expected percentage job EXP reward");
  assert.equal(jobExpReward.type, "Job EXP");
  assert.equal(jobExpReward.label, "10% Job EXP");
  assert.equal(jobExpReward.detail, "Base: Job Lv. 2 XP table");

  const afterLevelUpExpReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.rawType === 3 && reward.rawData[0] === 65 && reward.rawData[1] === 29);

  assert.ok(afterLevelUpExpReward, "expected post-level-up EXP reward");
  assert.equal(afterLevelUpExpReward.label, "65% Level EXP");
  assert.equal(afterLevelUpExpReward.detail, "Base: Lv. 29 XP table");

  const levelReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.rawType === 17 && reward.rawData[0] === 5);

  assert.ok(levelReward, "expected level-up reward");
  assert.equal(levelReward.type, "Level up");
  assert.equal(levelReward.label, "Level up to Lv. 5");

  const levelJobReward = quests
    .flatMap((chapter) => chapter.quests)
    .flatMap((quest) => quest.rewards)
    .find((reward) => reward.rawType === 18 && reward.rawData[0] === 20 && reward.rawData[1] === 5);

  assert.ok(levelJobReward, "expected level and job level reward");
  assert.equal(levelJobReward.type, "Level and job up");
  assert.equal(levelJobReward.label, "Level up to Lv. 20 / Job Lv. 5");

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
  const source = await readFile(new URL("../src/lib/quests.ts", import.meta.url), "utf8");

  assert.match(source, /export function isQuestChapterUnlocked/);
  assert.match(source, /characterLevel >= chapter\.requiredLevel/);
  assert.match(source, /export function getQuestAccessSummary/);
  assert.match(source, /locked/);
});

test("quests page uses protected wiki layout, search, and locked quest states without a picker", async () => {
  const source = await readFile(new URL("../src/app/(protected)/quests/page.tsx", import.meta.url), "utf8");
  const searchInput = await readFile(new URL("../src/components/quests/quest-search-input.tsx", import.meta.url), "utf8");
  const navbar = await readFile(new URL("../src/components/layout/navbar.tsx", import.meta.url), "utf8");

  assert.match(source, /getTranslations\("quests"\)/);
  assert.match(source, /getTranslations\("wiki"\)/);
  assert.match(source, /requireServerAuth\("\/quests"\)/);
  assert.match(source, /AuthGuardRedirect/);
  assert.match(source, /imgWheelBg/);
  assert.match(source, /WikiSidebar/);
  assert.match(source, /buildWikiSidebarSections\(wikiT, "quests"\)/);
  assert.doesNotMatch(source, /changelogTitle=\{wikiT\("changelog\.title"\)\}/);
  assert.match(source, /lg:grid-cols-\[260px_minmax\(0,1fr\)\]/);
  assert.match(source, /text-\[color:var\(--wiki-text\)\]/);
  assert.match(source, /border-\[color:var\(--wiki-border/);
  assert.match(source, /bg-\[color:var\(--wiki-panel/);
  assert.match(source, /MAIN_QUEST_CHAPTERS/);
  assert.match(source, /chapter\.npc\.imageUrl/);
  assert.match(source, /overflow-hidden/);
  assert.match(source, /h-\[64px\]/);
  assert.match(source, /max-w-\[58px\]/);
  assert.match(source, /drop-shadow-\[0_10px_14px_rgba\(0,0,0,0\.35\)\]/);
  assert.doesNotMatch(source, /overflow-visible/);
  assert.doesNotMatch(source, /h-\[82px\]/);
  assert.doesNotMatch(source, /max-w-\[70px\]/);
  assert.match(source, /highestCharacterLevel/);
  assert.match(source, /getQuestAccessSummary/);
  assert.match(source, /lockedChapters/);
  assert.match(source, /QuestSearchInput/);
  assert.match(searchInput, /type="search"/);
  assert.match(searchInput, /router\.replace/);
  assert.match(source, /searchQuery/);
  assert.match(source, /filteredUnlockedChapters/);
  assert.match(source, /filteredLockedChapters/);
  assert.match(source, /quest\.title/);
  assert.match(source, /quest\.description/);
  assert.match(source, /chapter\.title/);
  assert.match(source, /t\("searchPlaceholder"\)/);
  assert.match(source, /t\("noSearchResults"\)/);
  assert.match(source, /t\("lockedQuest"\)/);
  assert.match(source, /t\("requiredLevel"/);
  assert.doesNotMatch(source, /t\("allUnlocked"\)/);
  assert.doesNotMatch(source, /emerald-400\/25/);
  assert.match(source, /getRewardDisplayTitle/);
  assert.match(source, /getRewardDisplaySubtitle/);
  assert.match(source, /getRewardFallbackIcon/);
  assert.match(source, /getQuestTitleWithMap/);
  assert.match(source, /\$`?\{quest\.title\} \(\$`?\{mapName\}\)/);
  assert.match(source, /MapPreview/);
  assert.match(source, /quest\.displayMap/);
  assert.match(source, /displayMap\.previewUrl/);
  assert.match(source, /alt=\{displayMap\.name\}/);
  assert.match(source, /max-w-\[180px\]/);
  assert.match(source, /max-h-\[112px\]/);
  assert.doesNotMatch(source, /max-h-\[220px\]/);
  assert.match(source, /minmax\(220px,1fr\)/);
  assert.match(source, /itemIconUrl/);
  assert.match(source, /reward\.itemName/);
  assert.match(source, /whitespace-normal/);
  assert.doesNotMatch(source, /QuestCharacterPicker/);
  assert.doesNotMatch(source, /selectedCharacterId/);
  assert.doesNotMatch(source, /selectedCharacter\?\.level/);
  assert.doesNotMatch(source, /setSelectedCharacterId/);
  assert.doesNotMatch(source, /t\("selectCharacter"\)/);
  assert.doesNotMatch(source, /t\("noCharacters"\)/);
  assert.doesNotMatch(source, /t\("selectedCharacter"\)/);
  assert.doesNotMatch(source, /t\("unlockedCount"\)/);
  assert.doesNotMatch(source, /t\("lockedCount"\)/);
  assert.doesNotMatch(source, /rawData: string/);
  assert.doesNotMatch(source, /labels\.rawData/);
  assert.doesNotMatch(source, /quest\.objective\.rawData\.join/);
  assert.doesNotMatch(source, /\{reward\.label \|\| unknownReward\}/);
  assert.doesNotMatch(source, /xl:grid-cols-3/);
  assert.doesNotMatch(source, /mt-0\.5 truncate/);
  assert.doesNotMatch(source, /buildLoginHref/);
  assert.doesNotMatch(source, /CharacterSelector/);
  assert.doesNotMatch(source, /bg-\[#0d285f\]/);

  assert.doesNotMatch(navbar, /\{ key: "quests" as const, href: "\/quests", protected: true \}/);
});
