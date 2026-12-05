export interface ReferralMissionProgress {
  id: string;
  title: string;
  description: string;
  rewardLabel: string;
  referrerRewardLabel: string;
  progress: number;
  target: number;
  progressLabel: string;
  targetLabel: string;
  completed: boolean;
  blocked: boolean;
}

export interface ReferralAccountProgress {
  accountId: number;
  accountName: string;
  referredAtUtc?: string | null;
  rewardsBlocked: boolean;
  rewardsBlockedReason?: string | null;
  bestCharacterName?: string | null;
  bestLevel: number;
  bestHeroLevel: number;
  totalMonstersKilled: number;
  totalRaidsWon: number;
  totalInstantBattleWon: number;
  totalTimeOnlineSeconds: number;
  completedMissions: number;
  totalMissions: number;
  missions: ReferralMissionProgress[];
}

export interface ReferralOverviewResponse {
  success: boolean;
  error?: string | null;
  referralCode?: string | null;
  totalReferred: number;
  eligibleReferred: number;
  blockedReferred: number;
  completedMissions: number;
  totalMissions: number;
  referrals: ReferralAccountProgress[];
}
