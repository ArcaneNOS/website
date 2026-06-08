export type RaidBoxReward = {
  itemVnum: number;
  itemName: string;
  quantity: number;
  upgrade: number;
  randomRarity: boolean;
  minimumRandomRarity: number | null;
  maximumRandomRarity: number | null;
  iconUrl: string;
  categoryChance: number;
  categorySize: number;
  occurrences: number;
  chanceBasisPoints: number;
  chancePercent: string;
};

export type RaidBoxGuide = {
  raidName: string;
  boxType: "Normal" | "Legendary";
  boxVnum: number;
  boxName: string;
  iconUrl: string;
  minRewards: number;
  maxRewards: number;
  minimumEquipmentRarity: number | null;
  maximumEquipmentRarity: number | null;
  totalCategoryWeight: number;
  rewards: RaidBoxReward[];
};
