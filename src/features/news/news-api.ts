import { apiGet } from "@/lib/http/backend";
import { normalizeArticles } from "@/features/news/article-normalization";
import { dedupeArticles, fallbackArticles } from "@/features/news/news";
import type { Article, NewsResponse } from "@/features/news/types";

export async function getArticles(limit = 2): Promise<NewsResponse> {
  const data = await apiGet<{ articles?: unknown }>(`/api/news/articles?limit=${limit}`);

  return {
    articles: normalizeArticles(data.articles),
  };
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
