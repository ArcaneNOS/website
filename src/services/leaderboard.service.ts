import { apiGet } from "@/lib/api";
import type { LeaderboardOverviewResponse } from "@/types/api";

export async function getLeaderboardOverview(limit = 10): Promise<LeaderboardOverviewResponse> {
  return await apiGet<LeaderboardOverviewResponse>(
    `/api/leaderboard?limit=${limit}`,
    { cache: "no-store" },
  );
}
