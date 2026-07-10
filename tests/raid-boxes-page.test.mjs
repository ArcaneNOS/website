import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const localeFiles = ["cs", "de", "en", "es", "fr", "it", "pl", "ru"];
const officialRaidBoxesYamlPath = "C:/Users/Erwann/Documents/server-files/random_boxes/raid_boxes/official_raid_boxes.yaml";

function extractYamlBoxBlock(yaml, boxVnum) {
  const match = yaml.match(new RegExp(`(?:^|\\r?\\n)- item_vnum: ${boxVnum}\\r?\\n[\\s\\S]*?(?=\\r?\\n- item_vnum: |$)`));
  assert.ok(match, `expected YAML box ${boxVnum}`);
  return match[0];
}

test("raid box data is generated from server reward boxes with item-level chances", async () => {
  const data = JSON.parse(await readFile(new URL("../src/data/raid-boxes.json", import.meta.url), "utf8"));

  assert.ok(Array.isArray(data));
  assert.ok(data.length >= 40, "expected the official raid box list");

  const chickenBox = data.find((box) => box.boxVnum === 9864);
  assert.ok(chickenBox, "expected Chicken King raid box");
  assert.equal(chickenBox.raidName, "Chicken King");
  assert.equal(chickenBox.boxType, "Normal");
  assert.equal(chickenBox.boxName, "Raid Box of Chicken King");
  assert.equal(chickenBox.minRewards, 1);
  assert.equal(chickenBox.maxRewards, 1);
  assert.equal(chickenBox.totalCategoryWeight, 10000);
  assert.equal(chickenBox.iconUrl, "/assets/img/items/4746.webp");
  await access(new URL("../public/assets/img/items/4746.webp", import.meta.url));

  const littleChickenKing = chickenBox.rewards.find((reward) => reward.itemVnum === 31000);
  assert.ok(littleChickenKing, "expected Little Chicken King reward");
  assert.equal(littleChickenKing.itemName, "Little Chicken King");
  assert.equal(littleChickenKing.quantity, 1);
  assert.equal(littleChickenKing.chanceBasisPoints, 50);
  assert.equal(littleChickenKing.chancePercent, "0.50%");
  assert.equal(littleChickenKing.categoryChance, 50);
  assert.equal(littleChickenKing.categorySize, 1);
  assert.equal(littleChickenKing.iconUrl, "/assets/img/items/31041.webp");
  await access(new URL("../public/assets/img/items/31041.webp", import.meta.url));

  const cubyBox = data.find((box) => box.boxVnum === 9833);
  assert.ok(cubyBox, "expected Cuby raid box");
  assert.equal(cubyBox.raidName, "Mother Cuby");
  assert.equal(cubyBox.boxType, "Normal");
  assert.equal(cubyBox.boxName, "Simple Raid Box of Mother Cuby");
  assert.ok(cubyBox.rewards.some((reward) => reward.itemName === "Little Cuby" && reward.chancePercent === "0.50%"));
  assert.ok(cubyBox.rewards.some((reward) => reward.itemName === "Flame Gloves" && reward.chanceBasisPoints === 1106));

  for (const box of data) {
    assert.equal(typeof box.raidName, "string");
    assert.equal(typeof box.boxName, "string");
    assert.ok(["Normal", "Legendary"].includes(box.boxType));
    assert.ok(Array.isArray(box.rewards));
    assert.ok(box.rewards.length > 0);

    const totalChance = box.rewards.reduce((sum, reward) => sum + reward.chanceBasisPoints, 0);
    assert.ok(totalChance >= 9900 && totalChance <= 10100, `${box.boxName} chances should total close to 100%`);

    for (const reward of box.rewards) {
      assert.equal(typeof reward.itemName, "string");
      assert.equal(typeof reward.chancePercent, "string");
      assert.match(reward.chancePercent, /^\d+(?:\.\d{2})?%$/);
      assert.ok(reward.chanceBasisPoints > 0);
      assert.match(reward.iconUrl, /^\/assets\/img\/items\/\d+\.webp$/);
    }
  }
});

test("Act 4 dungeon boxes keep shells but do not include equipment drops", async () => {
  const data = JSON.parse(await readFile(new URL("../src/data/raid-boxes.json", import.meta.url), "utf8"));
  const yaml = await readFile(officialRaidBoxesYamlPath, "utf8");
  const dungeonBoxVnums = [9877, 9878, 9879, 9880, 13758, 13759, 13760, 13761];
  const shellVnums = [565, 568, 571, 574, 577, 580, 583, 586];
  const equipmentDropVnums = [4762, 4978, 4979, 4984, 4986];

  for (const boxVnum of dungeonBoxVnums) {
    const box = data.find((entry) => entry.boxVnum === boxVnum);
    assert.ok(box, `expected generated dungeon box ${boxVnum}`);
    const yamlBlock = extractYamlBoxBlock(yaml, boxVnum);

    for (const itemVnum of shellVnums) {
      assert.equal(
        box.rewards.some((reward) => reward.itemVnum === itemVnum),
        true,
        `${box.boxName} should keep shell reward ${itemVnum}`
      );
      assert.match(yamlBlock, new RegExp(`item_vnum: ${itemVnum}\\b`), `YAML box ${boxVnum} should keep shell reward ${itemVnum}`);
    }

    for (const itemVnum of equipmentDropVnums) {
      assert.equal(
        box.rewards.some((reward) => reward.itemVnum === itemVnum),
        false,
        `${box.boxName} should not include equipment drop ${itemVnum}`
      );
      assert.doesNotMatch(yamlBlock, new RegExp(`item_vnum: ${itemVnum}\\b`), `YAML box ${boxVnum} should not include equipment drop ${itemVnum}`);
    }
  }

  assert.equal(
    data
      .filter((box) => dungeonBoxVnums.includes(box.boxVnum))
      .some((box) => box.rewards.some((reward) => ["Two-Horse Silver Token", "Abyssal Lorten's Spell Gun", "Luminiel's Shining Crossbow", "Brave Shares' Heavy Armour", "Leather Armour of Silver Soul Glacernon"].includes(reward.itemName))),
    false
  );
  assert.equal(data.some((box) => box.rewards.some((reward) => reward.itemName === "Abyssal Lorten's Spell Gun")), false);
  assert.equal(data.some((box) => box.rewards.some((reward) => reward.itemName === "Luminiel's Shining Crossbow")), false);
});

test("Erenia and Zenas raid boxes include Antique Mask at one percent", async () => {
  const data = JSON.parse(await readFile(new URL("../src/data/raid-boxes.json", import.meta.url), "utf8"));
  const yaml = await readFile(officialRaidBoxesYamlPath, "utf8");
  const ereniaAndZenasBoxVnums = [9845, 13709, 9844, 13708];

  for (const boxVnum of ereniaAndZenasBoxVnums) {
    const box = data.find((entry) => entry.boxVnum === boxVnum);
    assert.ok(box, `expected generated Erenia/Zenas box ${boxVnum}`);

    const antiqueMask = box.rewards.find((reward) => reward.itemVnum === 4927);
    assert.ok(antiqueMask, `${box.boxName} should include Antique Mask`);
    assert.equal(antiqueMask.itemName, "Antique Mask");
    assert.equal(antiqueMask.quantity, 1);
    assert.equal(antiqueMask.chanceBasisPoints, 100);
    assert.equal(antiqueMask.chancePercent, "1.00%");
    assert.equal(antiqueMask.categoryChance, 100);
    assert.equal(antiqueMask.categorySize, 1);
    assert.equal(antiqueMask.iconUrl, "/assets/img/items/2427.webp");

    const yamlBlock = extractYamlBoxBlock(yaml, boxVnum);
    assert.match(yamlBlock, /- chance: 100\r?\n    items:\r?\n    - item_vnum: 4927 # Antique Mask\r?\n      quantity: 1/);
  }
});

test("raid boxes wiki page uses the wiki layout and renders generated rewards", async () => {
  const source = await readFile(new URL("../src/app/raid-boxes/page.tsx", import.meta.url), "utf8");
  const liveSearchSource = await readFile(new URL("../src/components/wiki/wiki-live-search-input.tsx", import.meta.url), "utf8");

  assert.match(source, /<WikiPageShell\b/);
  assert.doesNotMatch(source, /<WikiToc\b/);
  assert.doesNotMatch(source, /requireServerAuth/);
  assert.match(source, /getTranslations\("raidBoxesGuide"\)/);
  assert.match(source, /activeItem="raidBoxes"/);
  assert.match(source, /RAID_BOXES/);
  assert.match(source, /chancePercent/);
  assert.match(source, /itemName/);
  assert.match(source, /boxName/);
  assert.match(source, /raidName/);
  assert.match(source, /minRewards/);
  assert.match(source, /maxRewards/);
  assert.match(source, /grid-cols-\[repeat\(auto-fit,minmax\(220px,1fr\)\)\]/);
  assert.doesNotMatch(source, /function TableOfContents/);
  assert.match(source, /RAID_BOX_CONTENT_GROUPS/);
  assert.match(source, /filterRaidBoxGroups/);
  assert.match(source, /reward\.itemName\.toLocaleLowerCase\(\)\.includes\(normalizedQuery\)/);
  assert.match(source, /resolveSearchQuery/);
  assert.match(source, /WikiLiveSearchInput/);
  assert.match(source, /initialValue=\{searchQuery\}/);
  assert.match(source, /t\("searchPlaceholder"\)/);
  assert.match(source, /t\("noSearchResults"\)/);
  assert.match(source, /HIDDEN_RAID_BOX_VNUMS/);
  assert.match(source, /RAID_NAME_OVERRIDES/);
  assert.match(source, /RAID_BOXES\.filter\(\(box\) => !HIDDEN_RAID_BOX_VNUMS\.has\(box\.boxVnum\)\)/);
  assert.match(source, /visibleGroups\.map\(\(group\) =>/);
  assert.match(source, /const selectedGroup =/);
  assert.match(source, /const selectedBox =/);
  assert.match(source, /buildRaidBoxHref/);
  assert.match(source, /<RaidBoxCard box=\{selectedBox\} labels=\{labels\} \/>/);
  assert.equal((source.match(/<RaidBoxCard\b/g) ?? []).length, 1, "only the selected raid box should render");
  assert.doesNotMatch(source, /t\("searchButton"\)/);
  assert.doesNotMatch(source, /type="submit"/);
  assert.match(liveSearchSource, /"use client"/);
  assert.match(liveSearchSource, /useRouter/);
  assert.match(liveSearchSource, /useSearchParams/);
  assert.match(liveSearchSource, /router\.replace/);
  assert.match(liveSearchSource, /onChange=\{handleChange\}/);
  assert.match(liveSearchSource, /type="search"/);
  assert.match(liveSearchSource, /name=\{paramName\}/);
  assert.doesNotMatch(liveSearchSource, /<button/);
  assert.doesNotMatch(source, /group\.boxes\.map\(\(box\) => \(\s*<RaidBoxCard/);
  assert.doesNotMatch(source, /RAID_BOX_CONTENT_COUNT/);
  assert.doesNotMatch(source, /overviewTitle/);
  assert.doesNotMatch(source, /overviewBody/);
  assert.doesNotMatch(source, /categoryLabel/);
  assert.doesNotMatch(source, /reward\.categoryChance/);
  assert.doesNotMatch(source, /reward\.categorySize/);
  for (const hiddenBoxVnum of [9932, 13721, 9850, 13714, 9849, 13713, 9848, 13712, 9854, 13718, 9853, 13717, 9851, 13715, 1112, 13720, 9852, 13716]) {
    assert.match(source, new RegExp(`\\b${hiddenBoxVnum}\\b`));
  }
  assert.doesNotMatch(source, /Raw data/);
  assert.doesNotMatch(source, /source/i);
});

test("raid boxes are linked from the public wiki sidebar and translated", async () => {
  const sidebarSectionsSource = await readFile(new URL("../src/lib/wiki-sidebar-sections.ts", import.meta.url), "utf8");
  const middlewareSource = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(sidebarSectionsSource, /WikiSidebarActiveItem = [^\n]*"raidBoxes"/);
  assert.match(sidebarSectionsSource, /label: t\("sidebar\.raidBoxes"\)/);
  assert.match(sidebarSectionsSource, /href: "\/raid-boxes"/);
  assert.match(sidebarSectionsSource, /active: activeItem === "raidBoxes"/);
  assert.doesNotMatch(middlewareSource, /"\/raid-boxes"/);
  assert.doesNotMatch(middlewareSource, /"\/raid-boxes\/:path\*"/);

  for (const locale of localeFiles) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.wiki.sidebar.raidBoxes, "string", `${locale} wiki.sidebar.raidBoxes`);
    assert.ok(messages.wiki.sidebar.raidBoxes.length > 0, `${locale} wiki.sidebar.raidBoxes is empty`);
    assert.equal(typeof messages.raidBoxesGuide.title, "string", `${locale} raidBoxesGuide.title`);
    assert.equal(typeof messages.raidBoxesGuide.subtitle, "string", `${locale} raidBoxesGuide.subtitle`);
    assert.equal(typeof messages.raidBoxesGuide.browseLabel, "string", `${locale} raidBoxesGuide.browseLabel`);
    assert.equal(typeof messages.raidBoxesGuide.raidsLabel, "string", `${locale} raidBoxesGuide.raidsLabel`);
    assert.equal(typeof messages.raidBoxesGuide.boxesLabel, "string", `${locale} raidBoxesGuide.boxesLabel`);
    assert.equal(typeof messages.raidBoxesGuide.boxCountLabel, "string", `${locale} raidBoxesGuide.boxCountLabel`);
    assert.equal(typeof messages.raidBoxesGuide.chooseRaidLabel, "string", `${locale} raidBoxesGuide.chooseRaidLabel`);
    assert.equal(typeof messages.raidBoxesGuide.chooseBoxLabel, "string", `${locale} raidBoxesGuide.chooseBoxLabel`);
    assert.equal(typeof messages.raidBoxesGuide.normalBox, "string", `${locale} raidBoxesGuide.normalBox`);
    assert.equal(typeof messages.raidBoxesGuide.legendaryBox, "string", `${locale} raidBoxesGuide.legendaryBox`);
    assert.equal(typeof messages.raidBoxesGuide.chanceLabel, "string", `${locale} raidBoxesGuide.chanceLabel`);
    assert.equal(typeof messages.raidBoxesGuide.rollsLabel, "string", `${locale} raidBoxesGuide.rollsLabel`);
    assert.equal(typeof messages.raidBoxesGuide.searchPlaceholder, "string", `${locale} raidBoxesGuide.searchPlaceholder`);
    assert.equal(messages.raidBoxesGuide.searchButton, undefined, `${locale} raidBoxesGuide.searchButton should not be used`);
    assert.equal(typeof messages.raidBoxesGuide.noSearchResults, "string", `${locale} raidBoxesGuide.noSearchResults`);
    assert.equal(typeof messages.raidBoxesGuide.backLabel, "string", `${locale} raidBoxesGuide.backLabel`);
  }
});
