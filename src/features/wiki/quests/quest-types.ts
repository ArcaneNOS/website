export interface QuestNpc {
  vnum: number | null;
  name: string;
  level: number | null;
  imageVnum: number | null;
  imageUrl: string | null;
}

export interface QuestItem {
  vnum: number;
  name: string;
  iconUrl: string;
}

export interface QuestMap {
  id: number | null;
  name: string;
  previewUrl: string | null;
}

export interface QuestObjective {
  type: string;
  label: string;
  rawData: number[];
  target: QuestNpc | null;
  item: QuestItem | null;
  map: QuestMap | null;
  amount: number | null;
}

export interface QuestObjectiveLine {
  type: string;
  label: string;
  rawData: number[];
}

export interface QuestReward {
  type: string;
  label: string;
  detail?: string | null;
  itemVnum?: number | null;
  itemName?: string | null;
  itemIconUrl?: string | null;
  amount: number | null;
  rawType: number;
  rawData: number[];
}

export interface MainQuestStep {
  id: number;
  title: string;
  description: string;
  type: string;
  rawType: number;
  minLevel: number;
  maxLevel: number;
  objective: QuestObjective;
  displayMap: QuestMap;
  objectives: QuestObjectiveLine[];
  rewards: QuestReward[];
  prizeIds: number[];
  nextQuestId: number | null;
}

export interface MainQuestChapter {
  scriptId: number;
  title: string;
  requiredLevel: number;
  requiredCompletedScript: number | null;
  map: QuestMap;
  npc: QuestNpc;
  quests: MainQuestStep[];
}

export interface QuestAccessSummary {
  unlockedChapters: MainQuestChapter[];
  lockedChapters: MainQuestChapter[];
}
