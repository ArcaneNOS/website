import { apiGet } from "@/lib/api";
import { dedupeArticles, fallbackArticles } from "@/lib/news";
import type { Article, NewsResponse } from "@/types/api";

export async function getArticles(limit = 2): Promise<NewsResponse> {
  return apiGet<NewsResponse>(`/api/news/articles?limit=${limit}`);
}

export async function getArticlesWithFallback(limit = 2): Promise<Article[]> {
  try {
    const data = await getArticles(limit);
    const uniqueArticles = dedupeArticles(data.articles);

    return uniqueArticles.length > 0
      ? uniqueArticles.slice(0, limit)
      : fallbackArticles.slice(0, limit);
  } catch {
    return fallbackArticles.slice(0, limit);
  }
}

export async function getArticleById(articleId: string, limit = 50) {
  const articles = await getArticlesWithFallback(limit);
  return articles.find((article) => article.id === articleId) ?? null;
}
