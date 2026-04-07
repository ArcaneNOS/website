import { apiGet } from "@/lib/api";
import { fallbackArticles } from "@/lib/news";
import type { NewsResponse } from "@/types/api";

export async function getArticles(limit = 2): Promise<NewsResponse> {
  return apiGet<NewsResponse>(`/api/news/articles?limit=${limit}`);
}

export async function getArticleById(articleId: string, limit = 50) {
  try {
    const data = await getArticles(limit);
    return data.articles.find((article) => article.id === articleId) ?? null;
  } catch {
    return fallbackArticles.find((article) => article.id === articleId) ?? null;
  }
}
