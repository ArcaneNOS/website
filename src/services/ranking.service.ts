import { apiGet } from "@/lib/api";
import type { RankingResponse } from "@/types/api";

export async function getRankings(
  type = "level",
  limit = 6,
): Promise<RankingResponse> {
  return apiGet<RankingResponse>(
    `/api/ranking?type=${type}&limit=${limit}`,
  );
}
