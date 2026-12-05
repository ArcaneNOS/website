import mainQuestData from "@/features/wiki/quests/data/main-quests.json";
import raidBoxData from "@/features/wiki/data/raid-boxes.json";
import {
  BATTLE_PASS_GUIDE,
  GOLD_AND_DROPS_GUIDE,
  INSTANT_COMBAT_GUIDE,
  LAND_OF_DEATH_GUIDE,
  PROGRESSION_GUIDE,
  RAIDS_GUIDE,
  SERVER_DIFFERENCES_GUIDE,
  SHOPS_AND_CRAFTING_GUIDE,
  SPECIALISTS_GUIDE,
  STARTER_PACKS_GUIDE,
} from "@/features/wiki/data/player-guide-pages";
import {
  A61_DAILY_QUESTS,
  ALL_LIVE_RECIPE_GROUPS,
  ARENA_TALENTS,
  COMPANION_CHANGES,
  WIKI_EVENTS,
} from "@/features/wiki/data/wiki-live-content";
import type { WikiPlayerGuideDefinition } from "@/features/wiki/components/wiki-player-guide";
import type { MainQuestChapter } from "@/features/wiki/quests/quest-types";
import type { RaidBoxGuide } from "@/features/wiki/raid-box-types";

export type WikiSearchResultType = "item" | "quest" | "guide" | "recipe" | "raid-box" | "event";

export type WikiSearchResult = {
  id: string;
  type: WikiSearchResultType;
  title: string;
  source: string;
  description: string;
  href: string;
  iconUrl?: string;
};

type IndexedResult = WikiSearchResult & { searchable: string };

const guideRoutes: Record<string, string> = {
  serverDifferences: "/server-differences",
  progression: "/progression",
  starterPacks: "/starter-packs",
  goldAndDrops: "/gold-and-drops",
  specialists: "/specialists",
  instantCombat: "/instant-combat",
  landOfDeath: "/land-of-death",
  battlePass: "/battle-pass",
  raids: "/raids",
  shopsCrafting: "/shops-and-crafting",
};

const guides: WikiPlayerGuideDefinition[] = [
  SERVER_DIFFERENCES_GUIDE,
  PROGRESSION_GUIDE,
  STARTER_PACKS_GUIDE,
  GOLD_AND_DROPS_GUIDE,
  SPECIALISTS_GUIDE,
  INSTANT_COMBAT_GUIDE,
  LAND_OF_DEATH_GUIDE,
  BATTLE_PASS_GUIDE,
  RAIDS_GUIDE,
  SHOPS_AND_CRAFTING_GUIDE,
];

function normalize(value: string) {
  return value.toLocaleLowerCase().replace(/[\u2019']/g, "'").replace(/[^a-z0-9+#'.-]+/g, " ").trim();
}

function makeResult(result: WikiSearchResult, keywords = ""): IndexedResult {
  return { ...result, searchable: normalize(`${result.title} ${result.source} ${result.description} ${keywords}`) };
}

function buildIndex(): IndexedResult[] {
  const index: IndexedResult[] = [];

  for (const guide of guides) {
    const route = guideRoutes[guide.activeItem];
    if (!route) continue;

    index.push(makeResult({ id: `guide-${guide.activeItem}`, type: "guide", title: guide.title, source: "Arcane Wiki", description: guide.subtitle, href: route }));
    for (const section of guide.sections) {
      const sectionText = [
        ...(section.intro ?? []),
        ...(section.bullets ?? []).flatMap((entry) => [entry.title ?? "", entry.body]),
        ...(section.steps ?? []).flatMap((entry) => [entry.title, entry.body]),
        ...(section.stats ?? []).flatMap((entry) => [entry.label, entry.value, entry.detail ?? ""]),
        ...(section.tables ?? []).flatMap((table) => table.rows.flat()),
      ].join(" ");
      index.push(makeResult({ id: `guide-${guide.activeItem}-${section.id}`, type: "guide", title: section.title, source: guide.title, description: section.intro?.[0] ?? `Open ${guide.title} at ${section.title}.`, href: `${route}#${section.id}` }, sectionText));
    }
  }

  for (const group of ALL_LIVE_RECIPE_GROUPS) {
    const href = group.id === "fairy-powder" ? "/act4-rework#crafting" : group.id === "changed-masks" ? "/act-6-1#changed-masks" : group.id.endsWith("-sigils") ? `/${group.id.replace("-sigils", "")}#sigil-crafting` : `/act-6-1#${group.id}`;
    for (const entry of group.recipes) {
      const materials = entry.materials.map((ingredient) => `${ingredient.item.name} x${ingredient.amount}`).join("; ");
      const additionalOutputs = entry.additionalOutputs?.map((output) => `${output.item.name} x${output.amount}`).join("; ");
      index.push(makeResult({
        id: `recipe-${group.id}-${entry.output.vnum}`,
        type: "recipe",
        title: entry.output.name,
        source: group.title,
        description: `${materials}.${additionalOutputs ? ` Also produces ${additionalOutputs}.` : ""} ${group.note}`,
        href,
        iconUrl: entry.output.iconId ? `/assets/img/items/${entry.output.iconId}.webp` : undefined,
      }, `${group.source} item ${entry.output.vnum}`));

      for (const ingredient of entry.materials) {
        index.push(makeResult({
          id: `material-${group.id}-${entry.output.vnum}-${ingredient.item.vnum}`,
          type: "item",
          title: ingredient.item.name,
          source: `Used for ${entry.output.name}`,
          description: `${ingredient.amount} required. ${group.source}.`,
          href,
          iconUrl: ingredient.item.iconId ? `/assets/img/items/${ingredient.item.iconId}.webp` : undefined,
        }));
      }
    }
  }

  for (const event of WIKI_EVENTS) {
    index.push(makeResult({ id: `event-${event.slug}`, type: "event", title: event.title, source: "Raids & Activities", description: event.subtitle, href: `/${event.slug}` }, `${event.sigil.name} ${event.focusOptions.join(" ")}`));
    for (const box of event.boxes) {
      index.push(makeResult({ id: `event-box-${box.item.vnum}`, type: "item", title: box.item.name, source: event.title, description: `${box.guaranteed.map((drop) => `${drop.item.name} x${drop.amount}`).join("; ")}; ${box.random}`, href: `/${event.slug}#chest-contents` }));
      for (const drop of box.guaranteed) {
        index.push(makeResult({ id: `event-drop-${box.item.vnum}-${drop.item.vnum}`, type: "item", title: drop.item.name, source: box.item.name, description: `Guaranteed x${drop.amount} from ${box.item.name}.`, href: `/${event.slug}#chest-contents`, iconUrl: drop.item.iconId ? `/assets/img/items/${drop.item.iconId}.webp` : undefined }));
      }
    }
  }

  for (const daily of A61_DAILY_QUESTS) {
    index.push(makeResult({ id: `a61-daily-${daily.id}`, type: "quest", title: daily.title, source: `Act 6.1 daily - ${daily.npc}`, description: `${daily.objective} Rewards: ${daily.rewards.join("; ")}.`, href: `/act-6-1#daily-quests` }));
  }

  for (const chapter of mainQuestData as MainQuestChapter[]) {
    for (const quest of chapter.quests) {
      const items = [quest.objective.item?.name, ...quest.rewards.map((reward) => reward.itemName)].filter(Boolean).join(" ");
      index.push(makeResult({ id: `main-quest-${quest.id}`, type: "quest", title: quest.title, source: `${chapter.title} - ${quest.displayMap.name}`, description: quest.objective.label || quest.description, href: `/quests?chapter=${chapter.scriptId}&quest=${quest.id}#quest-${quest.id}` }, items));
    }
  }

  for (const box of raidBoxData as RaidBoxGuide[]) {
    index.push(makeResult({ id: `raid-box-${box.boxVnum}`, type: "raid-box", title: box.boxName, source: `${box.raidName} ${box.boxType} raid box`, description: `${box.minRewards}-${box.maxRewards} reward slots.`, href: `/raid-boxes?search=${encodeURIComponent(box.raidName)}`, iconUrl: box.iconUrl }));
    for (const reward of box.rewards) {
      index.push(makeResult({ id: `raid-reward-${box.boxVnum}-${reward.itemVnum}`, type: "item", title: reward.itemName, source: box.boxName, description: `${reward.chancePercent} chance; quantity ${reward.quantity}.`, href: `/raid-boxes?search=${encodeURIComponent(reward.itemName)}`, iconUrl: reward.iconUrl }, box.raidName));
    }
  }

  for (const change of COMPANION_CHANGES) {
    index.push(makeResult({ id: `companion-${normalize(change.title)}`, type: "guide", title: change.title, source: "Pets & partners", description: change.body, href: "/companions" }));
  }

  for (const [cost, output] of ARENA_TALENTS.crafts) {
    index.push(makeResult({ id: `arena-craft-${normalize(output)}`, type: "recipe", title: output, source: "Arena of Talents crafting", description: `Costs ${cost}.`, href: "/arena#talent-crafting" }));
  }

  return index;
}

const WIKI_SEARCH_INDEX = buildIndex();

export function searchWiki(query: string, limit = 12): WikiSearchResult[] {
  const normalized = normalize(query);
  if (normalized.length < 2) return [];
  const terms = normalized.split(/\s+/).filter(Boolean);

  return WIKI_SEARCH_INDEX
    .filter((result) => terms.every((term) => result.searchable.includes(term)))
    .map((result) => {
      const title = normalize(result.title);
      const score = title === normalized ? 0 : title.startsWith(normalized) ? 1 : title.includes(normalized) ? 2 : result.type === "item" ? 3 : 4;
      return { result, score };
    })
    .sort((left, right) => left.score - right.score || left.result.title.localeCompare(right.result.title))
    .filter(({ result }, index, all) => all.findIndex((candidate) => candidate.result.title === result.title && candidate.result.source === result.source && candidate.result.href === result.href) === index)
    .slice(0, limit)
    .map(({ result }) => ({
      id: result.id,
      type: result.type,
      title: result.title,
      source: result.source,
      description: result.description,
      href: result.href,
      iconUrl: result.iconUrl,
    }));
}
