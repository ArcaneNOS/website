import { apiGet } from "@/lib/api";
import type { NewsResponse } from "@/types/api";

export async function getArticles(limit = 2): Promise<NewsResponse> {
  return apiGet<NewsResponse>(`/api/news/articles?limit=${limit}`);
}
