import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const decoder = new TextDecoder("windows-1252");
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientFilesRoot = process.env.ARCANE_CLIENT_FILES ?? "C:/Users/Erwann/Documents/client-files";
const datDir = path.join(clientFilesRoot, "dat");
const langDir = path.join(clientFilesRoot, "lang");
const itemAssetDir = path.join(repoRoot, "public", "assets", "img", "items");
const npcAssetDir = path.join(repoRoot, "public", "assets", "img", "npcs");
const mapAssetDir = path.join(repoRoot, "public", "assets", "img", "maps");
const outputPath = path.join(repoRoot, "src", "data", "main-quests.json");
const minimumVisibleQuestLevel = 56;

function readText(filePath) {
  return decoder.decode(readFileSync(filePath));
}

function linesOf(filePath) {
  return readText(filePath)
    .split(/\r\n|\n|\r/)
    .map((line) => line.trim());
}

function cleanText(value) {
  return String(value ?? "")
    .replace(/\[n\]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseTranslations(fileName) {
  const translations = new Map();

  for (const line of linesOf(path.join(langDir, fileName))) {
    if (!line || line.startsWith("#")) continue;

    const match = line.match(/^(\S+)\s+(.+)$/);
    if (!match) continue;

    translations.set(match[1], cleanText(match[2]));
  }

  return translations;
}

const questText = parseTranslations("_code_uk_quest.txt");
const itemText = parseTranslations("_code_uk_Item.txt");
const monsterText = parseTranslations("_code_uk_monster.txt");
const mapText = parseTranslations("_code_uk_MapIDData.txt");

function translated(translations, key, fallback) {
  if (!key || key === "-1") return fallback;
  return translations.get(key) ?? fallback;
}

function parseItems() {
  const items = new Map();
  let item = null;

  for (const line of linesOf(path.join(datDir, "Item.dat"))) {
    if (!line || line.startsWith("#")) continue;

    const parts = line.split(/\s+/);
    switch (parts[0]) {
      case "VNUM":
        item = {
          vnum: Number(parts[1]),
          nameKey: null,
          imageVnum: null,
        };
        items.set(item.vnum, item);
        break;
      case "NAME":
        if (item) item.nameKey = parts[1];
        break;
      case "INDEX":
        if (item) item.imageVnum = Number(parts[5]);
        break;
      case "END":
        item = null;
        break;
    }
  }

  for (const itemValue of items.values()) {
    itemValue.name = translated(itemText, itemValue.nameKey, `Item #${itemValue.vnum}`);
    itemValue.iconUrl = getItemIconUrl(itemValue.vnum, itemValue.imageVnum);
  }

  return items;
}

function parseMonsters() {
  const monsters = new Map();
  let monster = null;

  for (const line of linesOf(path.join(datDir, "monster.dat"))) {
    if (!line || line.startsWith("#")) continue;

    const parts = line.split(/\s+/);
    switch (parts[0]) {
      case "VNUM":
        monster = {
          vnum: Number(parts[1]),
          nameKey: null,
          level: null,
          imageVnum: null,
        };
        monsters.set(monster.vnum, monster);
        break;
      case "NAME":
        if (monster) monster.nameKey = parts[1];
        break;
      case "LEVEL":
        if (monster) monster.level = Number(parts[1]);
        break;
      case "SETTING":
        if (monster) monster.imageVnum = Number(parts[1]);
        break;
    }
  }

  for (const monsterValue of monsters.values()) {
    monsterValue.name = translated(monsterText, monsterValue.nameKey, `NPC #${monsterValue.vnum}`);
  }

  return monsters;
}

function parseMaps() {
  const maps = new Map();

  for (const line of linesOf(path.join(datDir, "MapIDData.dat"))) {
    if (!line || line.startsWith("#") || line.startsWith("DATA")) continue;

    const parts = line.split(/\s+/);
    const mapId = Number(parts[0]);
    const nameKey = parts[4];
    if (!Number.isFinite(mapId) || !nameKey) continue;

    maps.set(mapId, {
      id: mapId,
      name: translated(mapText, nameKey, `Map #${mapId}`),
      previewUrl: getMapPreviewUrl(mapId),
    });
  }

  return maps;
}

function parsePrizes() {
  const prizes = new Map();
  let prize = null;

  for (const line of linesOf(path.join(datDir, "qstprize.dat"))) {
    if (!line || line.startsWith("#") || line === "BEGIN") continue;

    const parts = line.split(/\s+/);
    switch (parts[0]) {
      case "VNUM":
        prize = {
          id: Number(parts[1]),
          rewardType: Number(parts[2]),
          data: [],
        };
        prizes.set(prize.id, prize);
        break;
      case "DATA":
        if (prize) prize.data = parts.slice(1).map(Number);
        break;
      case "END":
        prize = null;
        break;
    }
  }

  return prizes;
}

function parseQuests() {
  const quests = new Map();
  let quest = null;

  for (const line of linesOf(path.join(datDir, "quest.dat"))) {
    if (!line || line.startsWith("#")) continue;

    const parts = line.split(/\s+/);
    switch (parts[0]) {
      case "VNUM":
        quest = {
          id: Number(parts[1]),
          type: Number(parts[2]),
          titleKey: null,
          descriptionKey: null,
          minLevel: 1,
          maxLevel: 99,
          talk: [-1, -1, -1, -1],
          target: [-1, -1, -1],
          data: [],
          prizeIds: [],
          nextQuestId: null,
        };
        quests.set(quest.id, quest);
        break;
      case "LEVEL":
        if (quest) {
          quest.minLevel = Number(parts[1]);
          quest.maxLevel = Number(parts[2]);
        }
        break;
      case "TITLE":
        if (quest) quest.titleKey = parts[1];
        break;
      case "DESC":
        if (quest) quest.descriptionKey = parts[1];
        break;
      case "TALK":
        if (quest) quest.talk = parts.slice(1).map(Number);
        break;
      case "TARGET":
        if (quest) quest.target = parts.slice(1).map(Number);
        break;
      case "DATA":
        if (quest) quest.data.push(parts.slice(1).map(Number));
        break;
      case "PRIZE":
        if (quest) quest.prizeIds = parts.slice(1).map(Number).filter((id) => id >= 0);
        break;
      case "LINK":
        if (quest) quest.nextQuestId = Number(parts[1]);
        break;
      case "END":
        quest = null;
        break;
    }
  }

  return quests;
}

function parseQuestNpcGates() {
  const gates = new Map();

  for (const line of linesOf(path.join(datDir, "qstnpc.dat"))) {
    if (!line || line.startsWith("#")) continue;

    const parts = line.split(/\s+/);
    if (parts.length < 6 || parts[1] !== "0") continue;

    const scriptId = Number(parts[2]);
    gates.set(scriptId, {
      npcVnum: Number(parts[0]),
      scriptId,
      requiredCompletedScript: Number(parts[3]),
      requiredLevel: Number(parts[4]),
      mapId: Number(parts[5]),
    });
  }

  return gates;
}

function parseTutorialScripts() {
  const scripts = new Map();
  let current = null;

  for (const line of linesOf(path.join(datDir, "tutorial.dat"))) {
    if (!line || line.startsWith("#")) continue;

    const parts = line.split(/\s+/);
    if (parts[0] === "script") {
      current = {
        id: Number(parts[1]),
        questIds: [],
      };
      scripts.set(current.id, current);
      continue;
    }

    if (parts[0] === "end") {
      current = null;
      continue;
    }

    if (current && parts[1] === "quest") {
      const questId = Number(parts[2]);
      if (!current.questIds.includes(questId)) {
        current.questIds.push(questId);
      }
    }
  }

  return scripts;
}

const questTypeLabels = new Map([
  [1, "Defeat monsters"],
  [2, "Collect quest item"],
  [3, "Collect dropped item"],
  [4, "Deliver item"],
  [5, "Capture target"],
  [6, "Capture target"],
  [7, "Complete Time-Space"],
  [8, "Craft item"],
  [9, "Survive challenge"],
  [10, "Earn reputation"],
  [11, "Complete scored Time-Space"],
  [12, "Talk to NPC"],
  [13, "Collect Time-Space drop"],
  [14, "Bring item to NPC"],
  [15, "Talk while equipped"],
  [16, "Talk with required item"],
  [17, "Collect dropped item"],
  [18, "Pay gold"],
  [19, "Go to map"],
  [20, "Collect objects"],
  [21, "Use item on target"],
  [22, "Talk to NPC"],
  [23, "Continue"],
  [24, "Bring item to NPC"],
  [25, "Win raid and talk"],
  [26, "Defeat monsters"],
  [27, "Defeat players"],
]);

const rewardTypeLabels = new Map([
  [1, "Gold"],
  [2, "Scaled Gold"],
  [3, "Level EXP"],
  [4, "Base EXP"],
  [5, "Job EXP"],
  [7, "Random item"],
  [8, "Item"],
  [9, "Reputation"],
  [10, "Scaled Gold"],
  [11, "Scaled Level EXP"],
  [12, "Scaled Job EXP"],
  [13, "Class item"],
  [14, "Class item"],
  [15, "Champion EXP"],
  [17, "Level up"],
  [18, "Level and job up"],
]);

const classNames = ["Swordman", "Archer", "Magician", "Martial Artist"];
const goldImageVnum = 1046;

function formatXpTableDetail(kind, level) {
  if (!Number.isFinite(level) || level <= 0) return null;
  if (kind === "job") return `Base: Job Lv. ${level} XP table`;
  if (kind === "hero") return `Base: Hero Lv. ${level} XP table`;
  return `Base: Lv. ${level} XP table`;
}

function getItemIconUrl(vnum, imageVnum) {
  if (Number.isFinite(imageVnum) && imageVnum >= 0) {
    const imagePath = path.join(itemAssetDir, `${imageVnum}.webp`);
    if (existsSync(imagePath)) return `/assets/img/items/${imageVnum}.webp`;
  }

  if (Number.isFinite(vnum) && vnum >= 0) {
    const vnumPath = path.join(itemAssetDir, `${vnum}.webp`);
    if (existsSync(vnumPath)) return `/assets/img/items/${vnum}.webp`;
  }

  return "/assets/img/items/0.webp";
}

function getNpcImageUrl(imageVnum) {
  if (!Number.isFinite(imageVnum) || imageVnum < 0) return null;

  for (const extension of ["png", "webp"]) {
    const imagePath = path.join(npcAssetDir, `${imageVnum}.${extension}`);
    if (existsSync(imagePath)) return `/assets/img/npcs/${imageVnum}.${extension}`;
  }

  return null;
}

function getMapPreviewUrl(mapId) {
  if (!Number.isFinite(mapId) || mapId < 0) return null;

  for (const extension of ["png", "webp"]) {
    const imagePath = path.join(mapAssetDir, `${mapId}.${extension}`);
    if (existsSync(imagePath)) return `/assets/img/maps/${mapId}.${extension}`;
  }

  return null;
}

function getMap(maps, mapId, fallbackName = null) {
  if (!Number.isFinite(mapId) || mapId < 0) {
    return {
      id: null,
      name: fallbackName ?? "Unknown map",
      previewUrl: null,
    };
  }

  const map = maps.get(mapId);
  return map
    ? { id: map.id, name: map.name, previewUrl: map.previewUrl }
    : { id: mapId, name: fallbackName ?? `Map #${mapId}`, previewUrl: getMapPreviewUrl(mapId) };
}

function findMentionedMap(text, maps) {
  const normalizedText = cleanText(text).toLowerCase();
  if (!normalizedText) return null;

  const seenNames = new Set();
  const candidates = [...maps.values()]
    .filter((map) => {
      const normalizedName = map.name.toLowerCase();
      if (!normalizedName || seenNames.has(normalizedName)) return false;
      seenNames.add(normalizedName);
      return true;
    })
    .sort((a, b) => b.name.length - a.name.length);

  const match = candidates.find((map) => normalizedText.includes(map.name.toLowerCase()));
  return match ? getMap(maps, match.id) : null;
}

function getNpc(monsters, vnum) {
  if (!Number.isFinite(vnum) || vnum < 0) {
    return {
      vnum: null,
      name: "Unknown NPC",
      level: null,
      imageVnum: null,
      imageUrl: null,
    };
  }

  const monster = monsters.get(vnum);
  const imageVnum = monster?.imageVnum ?? null;
  return {
    vnum,
    name: monster?.name ?? `NPC #${vnum}`,
    level: monster?.level ?? null,
    imageVnum,
    imageUrl: getNpcImageUrl(imageVnum),
  };
}

function getItem(items, vnum) {
  if (!Number.isFinite(vnum) || vnum < 0) return null;

  const item = items.get(vnum);
  return {
    vnum,
    name: item?.name ?? `Item #${vnum}`,
    iconUrl: item?.iconUrl ?? getItemIconUrl(vnum, null),
  };
}

function firstPositive(values, fallback = 1) {
  const value = values.find((entry) => Number.isFinite(entry) && entry > 0);
  return value ?? fallback;
}

function describeObjective(quest, items, monsters, maps) {
  const type = questTypeLabels.get(quest.type) ?? `Quest type ${quest.type}`;
  const data = quest.data[0] ?? [-1, -1, -1, -1];
  const description = translated(questText, quest.descriptionKey, type);
  const objective = {
    type,
    label: description,
    rawData: data,
    target: null,
    item: null,
    map: null,
    amount: null,
  };

  if ([1, 5, 6, 12, 15, 16, 22, 25, 26].includes(quest.type)) {
    objective.target = getNpc(monsters, data[0]);
    objective.amount = [1, 5, 6, 26].includes(quest.type) ? firstPositive([data[2], data[1]], 1) : null;
  }

  if ([2, 3, 8, 13, 17, 20].includes(quest.type)) {
    objective.item = getItem(items, data[0]);
    objective.amount = firstPositive([data[2], data[1], data[3]], 1);
  }

  if ([4, 14, 21, 24].includes(quest.type)) {
    objective.target = getNpc(monsters, data[0]);
    objective.item = getItem(items, data[1]);
    objective.amount = firstPositive([data[2]], 1);
  }

  if (quest.type === 18) {
    objective.target = getNpc(monsters, data[0]);
    objective.amount = firstPositive([data[1]], 1);
  }

  if (quest.type === 19) {
    const map = maps.get(data[0]) ?? maps.get(quest.target[2]);
    objective.map = map ? getMap(maps, map.id) : getMap(maps, data[0]);
  }

  if (quest.type === 7 || quest.type === 11) {
    objective.amount = firstPositive([data[1], data[2]], 1);
  }

  if (!objective.map) {
    objective.map = findMentionedMap(description, maps);
  }

  return objective;
}

function appendItemReward(rewards, labelPrefix, item, amount, prize) {
  if (!item) return;

  rewards.push({
    type: labelPrefix,
    label: `${labelPrefix}: ${item.name} x${amount}`,
    itemVnum: item.vnum,
    itemName: item.name,
    itemIconUrl: item.iconUrl,
    amount,
    rawType: prize.rewardType,
    rawData: prize.data,
  });
}

function describePrize(prize, items) {
  const type = rewardTypeLabels.get(prize.rewardType) ?? `Reward type ${prize.rewardType}`;
  const data = prize.data;
  const rewards = [];

  switch (prize.rewardType) {
    case 1:
      rewards.push({
        type,
        label: `${data[0]} Gold`,
        itemVnum: null,
        itemName: "Gold",
        itemIconUrl: `/assets/img/items/${goldImageVnum}.webp`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 2:
      rewards.push({
        type,
        label: `${data[0]} x base gold`,
        itemVnum: null,
        itemName: "Gold",
        itemIconUrl: `/assets/img/items/${goldImageVnum}.webp`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 10:
      rewards.push({
        type,
        label: `${data[0]} x objective amount x character level Gold`,
        itemVnum: null,
        itemName: "Gold",
        itemIconUrl: `/assets/img/items/${goldImageVnum}.webp`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 3:
      rewards.push({
        type,
        label: `${data[0]}% Level EXP`,
        detail: formatXpTableDetail("level", data[1]),
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 4:
      rewards.push({
        type,
        label: `${data[0]} x base EXP`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 11:
      rewards.push({
        type,
        label: `${data[0]} x objective amount x character level EXP`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 5:
      rewards.push({
        type,
        label: `${data[0]}% Job EXP`,
        detail: formatXpTableDetail("job", data[1]),
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 12:
      rewards.push({
        type,
        label: `${data[0]} x objective amount x character level Job EXP`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 7:
      appendItemReward(rewards, type, getItem(items, data[0]), firstPositive([data[4], data[2], data[1]], 1), prize);
      break;
    case 8:
      for (const vnum of data.slice(0, 4).filter((value) => value >= 0)) {
        appendItemReward(rewards, type, getItem(items, vnum), 1, prize);
      }
      break;
    case 9:
      rewards.push({
        type,
        label: `${data[0]} Reputation points`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 13:
    case 14:
      for (const [index, vnum] of data.slice(0, 4).entries()) {
        if (vnum < 0) continue;
        const item = getItem(items, vnum);
        appendItemReward(rewards, `${type} (${classNames[index]})`, item, firstPositive([data[4]], 1), prize);
      }
      break;
    case 15:
      rewards.push({
        type,
        label: `${data[0]}% Champion EXP`,
        detail: formatXpTableDetail("hero", data[1]),
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 17:
      rewards.push({
        type,
        label: `Level up to Lv. ${data[0]}`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
    case 18:
      rewards.push({
        type,
        label: `Level up to Lv. ${data[0]} / Job Lv. ${data[1]}`,
        amount: data[0],
        rawType: prize.rewardType,
        rawData: data,
      });
      break;
  }

  return rewards;
}

function buildRewards(quest, prizes, items) {
  const rewards = quest.prizeIds.flatMap((id) => {
    const prize = prizes.get(id);
    return prize ? describePrize(prize, items) : [];
  });

  if (rewards.length > 0) return rewards;

  return [
    {
      type: "No direct reward",
      label: "No direct reward",
      itemVnum: null,
      itemName: null,
      itemIconUrl: null,
      amount: null,
      rawType: 0,
      rawData: [],
    },
  ];
}

function findOpeningNpc(script, quests, monsters) {
  for (const questId of script.questIds) {
    const quest = quests.get(questId);
    if (!quest) continue;

    const talker = quest.talk.find((value) => value >= 0 && monsters.has(value));
    if (Number.isFinite(talker)) return talker;
  }

  for (const questId of script.questIds) {
    const quest = quests.get(questId);
    if (!quest || [19, 2, 3, 8, 13, 17, 20].includes(quest.type)) continue;

    for (const data of quest.data) {
      const npcVnum = data.find((value) => value >= 0 && monsters.has(value));
      if (Number.isFinite(npcVnum)) return npcVnum;
    }
  }

  return null;
}

function findScriptMap(script, quests, maps) {
  for (const questId of script.questIds) {
    const quest = quests.get(questId);
    if (!quest || quest.type !== 19) continue;

    for (const data of quest.data) {
      const candidateMapIds = [data[0], quest.target[2]];
      const mapId = candidateMapIds.find((value) => Number.isFinite(value) && value > 0 && maps.has(value));
      if (Number.isFinite(mapId)) return maps.get(mapId);
    }
  }

  return null;
}

function buildMainQuests() {
  const items = parseItems();
  const monsters = parseMonsters();
  const maps = parseMaps();
  const prizes = parsePrizes();
  const quests = parseQuests();
  const gates = parseQuestNpcGates();
  const scripts = parseTutorialScripts();

  const chapters = [...scripts.values()]
    .sort((a, b) => a.id - b.id)
    .map((script) => {
      const gate = gates.get(script.id);
      const openingNpcVnum = gate?.npcVnum ?? findOpeningNpc(script, quests, monsters);
      const map = maps.get(gate?.mapId ?? -1) ?? findScriptMap(script, quests, maps);
      const chapterMap = map ? getMap(maps, map.id) : getMap(maps, gate?.mapId ?? -1);
      const chapterQuests = script.questIds
        .map((questId) => quests.get(questId))
        .filter(Boolean)
        .map((quest) => {
          const title = translated(questText, quest.titleKey, `Quest #${quest.id}`);
          const description = translated(questText, quest.descriptionKey, title);
          const objective = describeObjective(quest, items, monsters, maps);

          return {
            id: quest.id,
            title,
            description,
            type: questTypeLabels.get(quest.type) ?? `Quest type ${quest.type}`,
            rawType: quest.type,
            minLevel: quest.minLevel,
            maxLevel: quest.maxLevel,
            objective,
            displayMap: objective.map ?? chapterMap,
            objectives: quest.data.map((data) => ({
              type: questTypeLabels.get(quest.type) ?? `Quest type ${quest.type}`,
              label: translated(questText, quest.descriptionKey, questTypeLabels.get(quest.type) ?? `Quest #${quest.id}`),
              rawData: data,
            })),
            rewards: buildRewards(quest, prizes, items),
            prizeIds: quest.prizeIds,
            nextQuestId: quest.nextQuestId,
          };
        });

      const firstQuest = chapterQuests[0];
      const requiredLevel = gate?.requiredLevel ?? Math.max(1, firstQuest?.minLevel ?? 1);

      return {
        scriptId: script.id,
        title: firstQuest?.title ?? `Main Quest Script ${script.id}`,
        requiredLevel,
        requiredCompletedScript: gate?.requiredCompletedScript ?? null,
        map: chapterMap,
        npc: getNpc(monsters, openingNpcVnum),
        quests: chapterQuests,
      };
    })
    .filter((chapter) => chapter.quests.length > 0)
    .filter((chapter) => chapter.requiredLevel >= minimumVisibleQuestLevel);

  return chapters;
}

const chapters = buildMainQuests();

mkdirSync(path.dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(chapters, null, 2)}\n`, "utf8");
console.log(`Generated ${chapters.length} main quest chapters at ${path.relative(repoRoot, outputPath)}`);
