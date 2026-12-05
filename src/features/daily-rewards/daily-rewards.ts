import type { DailyRewardEntry, DailyRewardKey, DailyRewardsStatusResponse } from "@/features/daily-rewards/types";

export type DailyRewardTier = "daily" | "weekly" | "monthly";

const DAILY_REWARD_KEYS: DailyRewardKey[] = [
  "rewardArcaneCoins",
  "rewardPetTreats",
  "rewardRaidSupplies",
  "rewardCostumeDyes",
  "rewardRuneFragments",
  "rewardArcaneCoins",
];

const WEEKLY_REWARD_KEYS: DailyRewardKey[] = [
  "rewardMysteryFeathers",
  "rewardUpgradeScrolls",
  "rewardMysteryFeathers",
  "rewardUpgradeScrolls",
];

export function getDailyRewardTier(day: number): DailyRewardTier {
  if (day % 30 === 0) return "monthly";
  if (day % 7 === 0) return "weekly";
  return "daily";
}

export function getDailyRewardKey(day: number): DailyRewardKey {
  const tier = getDailyRewardTier(day);
  if (tier === "monthly") return "rewardJackpotBundle";
  if (tier === "weekly") return WEEKLY_REWARD_KEYS[Math.floor(day / 7 - 1) % WEEKLY_REWARD_KEYS.length];
  return DAILY_REWARD_KEYS[(day - 1) % DAILY_REWARD_KEYS.length];
}

export const defaultDailyRewardDefinitions = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1;

  return {
    day,
    tier: getDailyRewardTier(day),
    rewardKey: getDailyRewardKey(day),
  };
});

function toDay(value: unknown, fallback: number) {
  const day = Number(value);
  return Number.isInteger(day) && day >= 1 && day <= 30 ? day : fallback;
}

function toClaimedDays(value: unknown): number[] {
  if (!Array.isArray(value)) return [];

  return Array.from(
    new Set(
      value
        .map((entry) => Number(entry))
        .filter((day) => Number.isInteger(day) && day >= 1 && day <= 30),
    ),
  ).sort((a, b) => a - b);
}

function toRewardKey(value: unknown, day: number): DailyRewardKey {
  const keys = new Set<DailyRewardKey>([
    ...DAILY_REWARD_KEYS,
    ...WEEKLY_REWARD_KEYS,
    "rewardJackpotBundle",
  ]);

  return typeof value === "string" && keys.has(value as DailyRewardKey)
    ? (value as DailyRewardKey)
    : getDailyRewardKey(day);
}

function getEntryDay(entry: Record<string, unknown>, fallback: number) {
  return toDay(entry.day ?? entry.dayNumber ?? entry.index, fallback);
}

function normalizeRewardEntry(
  source: unknown,
  fallbackDay: number,
  status: Pick<DailyRewardsStatusResponse, "currentDay" | "claimedDays" | "canClaim">,
): DailyRewardEntry {
  const entry = source && typeof source === "object" ? (source as Record<string, unknown>) : {};
  const day = getEntryDay(entry, fallbackDay);
  const claimed = Boolean(entry.claimed) || status.claimedDays.includes(day);
  const claimable = Boolean(entry.claimable ?? entry.canClaim) || (status.canClaim && day === status.currentDay);
  const tier = typeof entry.tier === "string" ? (entry.tier as DailyRewardTier) : getDailyRewardTier(day);

  return {
    day,
    tier: tier === "weekly" || tier === "monthly" ? tier : getDailyRewardTier(day),
    rewardKey: toRewardKey(entry.rewardKey, day),
    rewardName: typeof entry.rewardName === "string" ? entry.rewardName : null,
    claimed,
    claimable: !claimed && claimable,
    claimedAt: typeof entry.claimedAt === "string" ? entry.claimedAt : null,
  };
}

export function createPreviewDailyRewardsStatus(): DailyRewardsStatusResponse {
  return normalizeDailyRewardsStatus({});
}

export function normalizeDailyRewardsStatus(source: Record<string, unknown>): DailyRewardsStatusResponse {
  const claimedDays = toClaimedDays(source.claimedDays);
  const currentDay = toDay(source.currentDay ?? source.day ?? claimedDays.length + 1, Math.min(claimedDays.length + 1, 30));
  const streak = Number(source.streak ?? source.currentStreak ?? claimedDays.length) || 0;
  const canClaim = Boolean(source.canClaim ?? source.claimAvailable ?? source.isClaimable);
  const baseStatus = { currentDay, claimedDays, canClaim };
  const sourceRewards = Array.isArray(source.rewards) ? source.rewards : defaultDailyRewardDefinitions;
  const rewards = defaultDailyRewardDefinitions.map((definition, index) => {
    const match = sourceRewards.find((entry) => {
      if (!entry || typeof entry !== "object") return false;
      return getEntryDay(entry as Record<string, unknown>, index + 1) === definition.day;
    });

    return normalizeRewardEntry(match ?? definition, definition.day, baseStatus);
  });

  return {
    success: typeof source.success === "boolean" ? source.success : undefined,
    currentDay,
    streak,
    claimedDays,
    canClaim,
    nextClaimAt: typeof source.nextClaimAt === "string" ? source.nextClaimAt : null,
    rewards,
    error: typeof source.error === "string" ? source.error : undefined,
  };
}
