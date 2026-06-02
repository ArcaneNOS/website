import type { DailyRewardClaimResponse, DailyRewardsStatusResponse } from "@/types/api";

export async function fetchDailyRewardsStatus(characterId: number): Promise<DailyRewardsStatusResponse> {
  const res = await fetch(`/api/daily-rewards/status?characterId=${characterId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch daily rewards status: ${res.status}`);
  }

  return res.json();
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
