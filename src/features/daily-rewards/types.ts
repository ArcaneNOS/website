export type DailyRewardTier = "daily" | "weekly" | "monthly";

export type DailyRewardState = "claimed" | "available" | "locked";

export type DailyRewardKey =
  | "rewardArcaneCoins"
  | "rewardMysteryFeathers"
  | "rewardUpgradeScrolls"
  | "rewardRaidSupplies"
  | "rewardPetTreats"
  | "rewardCostumeDyes"
  | "rewardRuneFragments"
  | "rewardJackpotBundle";

export interface DailyRewardEntry {
  day: number;
  tier: DailyRewardTier;
  rewardKey: DailyRewardKey;
  rewardName?: string | null;
  claimed: boolean;
  claimable: boolean;
  claimedAt?: string | null;
}

export interface DailyRewardsStatusResponse {
  success?: boolean;
  characterId?: number;
  currentDay: number;
  streak: number;
  claimedDays: number[];
  canClaim: boolean;
  nextClaimAt?: string | null;
  rewards: DailyRewardEntry[];
  error?: string;
}

export interface DailyRewardWonReward {
  prizeId: number;
  tier: DailyRewardTier;
  itemVNum: number;
  amount: number;
  name: string;
  icon?: string | null;
}

export interface DailyRewardClaimResponse {
  success: boolean;
  reward?: DailyRewardEntry | null;
  wonReward?: DailyRewardWonReward | null;
  status?: DailyRewardsStatusResponse | null;
  error?: string;
}
