import { apiGet } from "@/lib/http/backend";
import type { LeaderboardOverviewResponse } from "@/features/leaderboards/types";

export async function getLeaderboardOverview(limit = 10): Promise<LeaderboardOverviewResponse> {
  return await apiGet<LeaderboardOverviewResponse>(
    `/api/leaderboard?limit=${limit}`,
    { cache: "no-store" },
  );
}
