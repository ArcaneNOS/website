import { requestJson } from "@/lib/http/client";
import type { DailyRewardClaimResponse, DailyRewardsStatusResponse } from "@/features/daily-rewards/types";

export async function fetchDailyRewardsStatus(characterId: number): Promise<DailyRewardsStatusResponse> {
  return requestJson(`/api/daily-rewards/status?characterId=${characterId}`, { errorMessage: "Failed to fetch daily rewards status" });
}

export async function claimDailyReward(characterId: number): Promise<DailyRewardClaimResponse> {
  const res = await fetch("/api/daily-rewards/claim", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ characterId }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    return {
      success: false,
      error: typeof data?.error === "string" ? data.error : `Claim failed: ${res.status}`,
    };
  }

  return res.json();
}
