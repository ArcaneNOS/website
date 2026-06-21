import { apiGet } from "@/lib/api";
import type { RankingEntry, BackendPagination, RankingResponse } from "@/types/api";

export async function getRankings(
  type = "level",
  limit = 6,
): Promise<RankingResponse> {
  const raw = await apiGet<{ rankings: RankingEntry[]; pagination: BackendPagination }>(
    `/api/ranking?type=${type}&limit=${limit}`,
    { cache: "no-store" },
  );
  return {
    rankings: raw.rankings,
    pagination: {
      page: raw.pagination.page,
      pageSize: raw.pagination.limit,
      totalPages: raw.pagination.totalPages,
      totalItems: raw.pagination.total,
    },
  };
}
