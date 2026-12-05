import { useCallback } from "react";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import type { DailyRewardClaimResponse, DailyRewardsStatusResponse } from "@/features/daily-rewards/types";
import { claimDailyReward, fetchDailyRewardsStatus } from "@/features/daily-rewards/daily-rewards-api";

export function useDailyRewards(enabled: boolean, characterId: number | null) {
  const selectedCharacterId = characterId ?? 0;

  const { data, error, isLoading, mutate } = useSWR<DailyRewardsStatusResponse>(
    enabled && characterId ? ["daily-rewards", "status", characterId] : null,
    () => fetchDailyRewardsStatus(selectedCharacterId),
  );

  const { trigger, isMutating } = useSWRMutation<DailyRewardClaimResponse>(
    enabled && characterId ? ["daily-rewards", "claim", characterId] : null,
    () => claimDailyReward(selectedCharacterId),
  );

  const claim = useCallback(async () => {
    const result = await trigger();

    if (result.success && result.status) {
      await mutate(result.status, { revalidate: false });
    } else if (result.success) {
      await mutate();
    }

    return result;
  }, [mutate, trigger]);

  return {
    status: data ?? null,
    error,
    isLoading,
    claim,
    isClaiming: isMutating,
  };
}
