import type { Article } from "@/features/news/types";

type ArticleInput = Partial<Record<keyof Article | "text" | "publishAt" | "uploadDate", unknown>>;

function normalizeNullableString(value: unknown): string | null {
  if (value == null) {
    return null;
  }

  return String(value);
}

function normalizeRequiredString(value: unknown): string {
  if (value == null) {
    return "";
  }

  return String(value);
}

function normalizeTags(value: unknown): string[] {
  const values = Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : [];

  return values
    .map((tag) => String(tag).trim())
    .filter(Boolean);
}

export function normalizeArticle(value: unknown): Article {
  const article = (value ?? {}) as ArticleInput;

  return {
    id: normalizeRequiredString(article.id),
    title: normalizeRequiredString(article.title),
    summary: normalizeNullableString(article.summary),
    content: normalizeNullableString(article.content ?? article.text),
    image: normalizeNullableString(article.image),
    author: normalizeRequiredString(article.author),
    publishedAt: normalizeRequiredString(article.publishedAt ?? article.publishAt ?? article.uploadDate),
    tags: normalizeTags(article.tags),
  };
}

export function normalizeArticles(value: unknown): Article[] {
  return Array.isArray(value) ? value.map(normalizeArticle) : [];
}
