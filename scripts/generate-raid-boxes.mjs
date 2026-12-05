import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseRaidBoxes } from "./lib/raid-boxes.mjs";
import { clientFilesRoot, repoRoot, readGameText, loadTranslations, translated, serverFilesRoot } from "./lib/game-files.mjs";

const raidBoxesPath = path.join(serverFilesRoot, "random_boxes", "raid_boxes", "official_raid_boxes.yaml");
const raidScriptsDir = path.join(serverFilesRoot, "scripts", "raids");
const datDir = path.join(clientFilesRoot, "dat");
const langDir = path.join(clientFilesRoot, "lang");
const itemAssetDir = path.join(repoRoot, "public", "assets", "img", "items");
const outputPath = path.join(repoRoot, "src", "features", "wiki", "data", "raid-boxes.json");

function readUtf8(filePath) {
  return readFileSync(filePath, "utf8");
}

function cleanText(value) {
  return String(value ?? "")
    .replace(/\[n\]/gi, " ")
    .replace(/\^/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseTranslations(fileName) {
  return loadTranslations(path.join(langDir, fileName), cleanText);
}

const itemText = parseTranslations("_code_uk_Item.txt");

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

function parseItems() {
  const items = new Map();
  let item = null;

  for (const rawLine of readGameText(path.join(datDir, "Item.dat")).split(/\r\n|\n|\r/)) {
    const line = rawLine.trim();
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

function humanizeRaidName(fileName) {
  const base = path.basename(fileName, ".lua");
  const specialNames = new Map([
    ["arma", "Arma"],
    ["pollutus", "Pollutus"],
    ["MotherCuby", "Mother Cuby"],
    ["Giantblackspider", "Giant Black Spider"],
    ["Lorddraco", "Lord Draco"],
    ["Robbergang", "Robber Gang"],
    ["OverlordPaimon", "Overlord Paimon"],
    ["RevenantPaimon", "Revenant Paimon"],
  ]);

  if (specialNames.has(base)) return specialNames.get(base);

  return base
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRaidScriptBoxMap() {
  const boxMap = new Map();

  for (const fileName of readdirSync(raidScriptsDir).filter((name) => name.toLowerCase().endsWith(".lua"))) {
    const filePath = path.join(raidScriptsDir, fileName);
    const source = readUtf8(filePath);
    const raidName = humanizeRaidName(fileName);
    const variableToVnum = new Map();

    for (const match of source.matchAll(/local\s+(\w+)\s*=\s*RaidBox\.Create\(\)([\s\S]*?)(?=\nlocal\s+\w+\s*=|\n-{5,}|$)/g)) {
      const [, variableName, block] = match;
      const vnumMatch = block.match(/\.WithVnum\((\d+)\)/);
      if (vnumMatch) {
        variableToVnum.set(variableName, Number(vnumMatch[1]));
      }
    }

    const normalMatch = source.match(/\.WithNormalRaidBox\((\w+)\)/);
    const legendaryMatch = source.match(/\.WithLegendaryRaidBox\((\w+)\)/);

    if (normalMatch && variableToVnum.has(normalMatch[1])) {
      boxMap.set(variableToVnum.get(normalMatch[1]), { raidName, boxType: "Normal" });
    }

    if (legendaryMatch && variableToVnum.has(legendaryMatch[1])) {
      boxMap.set(variableToVnum.get(legendaryMatch[1]), { raidName, boxType: "Legendary" });
    }
  }

  return boxMap;
}

function formatChance(chanceBasisPoints) {
  const percent = chanceBasisPoints / 100;
  return `${percent.toFixed(2)}%`;
}

function rewardKey(item) {
  return [
    item.item_vnum,
    item.quantity ?? 1,
    item.upgrade ?? 0,
    item.random_rarity ?? false,
    item.minimum_random_rarity ?? "",
    item.maximum_random_rarity ?? "",
  ].join(":");
}

function buildRewards(box, items) {
  const itemsByCategoryChance = new Map();

  for (const category of box.categories) {
    if (!itemsByCategoryChance.has(category.chance)) {
      itemsByCategoryChance.set(category.chance, []);
    }

    itemsByCategoryChance.get(category.chance).push(...category.items);
  }

  const totalCategoryWeight = [...itemsByCategoryChance.keys()].reduce((sum, chance) => sum + chance, 0) || 1;
  const rewardMap = new Map();

  for (const [categoryChance, categoryItems] of itemsByCategoryChance) {
    for (const item of categoryItems) {
      const itemInfo = items.get(item.item_vnum);
      const chance = categoryChance / totalCategoryWeight / categoryItems.length;
      const chanceBasisPoints = Math.round(chance * 10000);
      const key = rewardKey(item);
      const existing = rewardMap.get(key);

      if (existing) {
        existing.occurrences += 1;
        existing.chanceBasisPoints += chanceBasisPoints;
        existing.chancePercent = formatChance(existing.chanceBasisPoints);
        continue;
      }

      rewardMap.set(key, {
        itemVnum: item.item_vnum,
        itemName: itemInfo?.name ?? `Item #${item.item_vnum}`,
        quantity: item.quantity ?? 1,
        upgrade: item.upgrade ?? 0,
        randomRarity: Boolean(item.random_rarity),
        minimumRandomRarity: item.minimum_random_rarity ?? null,
        maximumRandomRarity: item.maximum_random_rarity ?? null,
        iconUrl: itemInfo?.iconUrl ?? getItemIconUrl(item.item_vnum, null),
        categoryChance,
        categorySize: categoryItems.length,
        occurrences: 1,
        chanceBasisPoints,
        chancePercent: formatChance(chanceBasisPoints),
      });
    }
  }

  return {
    totalCategoryWeight,
    rewards: [...rewardMap.values()].sort((left, right) => {
      if (right.chanceBasisPoints !== left.chanceBasisPoints) {
        return right.chanceBasisPoints - left.chanceBasisPoints;
      }

      return left.itemName.localeCompare(right.itemName);
    }),
  };
}

const items = parseItems();
const raidScriptBoxMap = parseRaidScriptBoxMap();
const boxes = parseRaidBoxes(readUtf8(raidBoxesPath));

const data = boxes
  .map((box) => {
    const itemInfo = items.get(box.item_vnum);
    const scriptInfo = raidScriptBoxMap.get(box.item_vnum);
    const { totalCategoryWeight, rewards } = buildRewards(box, items);
    const fallbackRaidName = cleanText(itemInfo?.name ?? `Raid Box #${box.item_vnum}`).replace(/\s*(?:\(Legendary\))?\s*Raid Box\s*$/i, "");

    return {
      raidName: scriptInfo?.raidName ?? fallbackRaidName,
      boxType: scriptInfo?.boxType ?? (box.minimum_equipment_rarity >= 7 ? "Legendary" : "Normal"),
      boxVnum: box.item_vnum,
      boxName: itemInfo?.name ?? `Raid Box #${box.item_vnum}`,
      iconUrl: itemInfo?.iconUrl ?? getItemIconUrl(box.item_vnum, null),
      minRewards: box.minimum_rewards ?? 1,
      maxRewards: box.maximum_rewards ?? box.minimum_rewards ?? 1,
      minimumEquipmentRarity: box.minimum_equipment_rarity ?? null,
      maximumEquipmentRarity: box.maximum_equipment_rarity ?? null,
      totalCategoryWeight,
      rewards,
    };
  })
  .sort((left, right) => {
    const raidCompare = left.raidName.localeCompare(right.raidName);
    if (raidCompare !== 0) return raidCompare;
    if (left.boxType !== right.boxType) return left.boxType === "Normal" ? -1 : 1;
    return left.boxVnum - right.boxVnum;
  });

mkdirSync(path.dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");

console.log(`Generated ${data.length} raid boxes at ${path.relative(repoRoot, outputPath)}`);
