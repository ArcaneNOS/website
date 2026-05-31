import {
  imgImage,
  imgNewsArcaneLaunching,
  imgRectangle,
} from "@/lib/assets";
import type { Article } from "@/types/api";

export const fallbackArticles: Article[] = [
  {
    id: "1",
    title: "News from YaY !",
    summary:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    content:
      "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing.\n\nSince then, the same structure has been used to preview layouts, test readability, and showcase longer editorial content inside promotional websites.",
    image: imgImage,
    author: "Admin",
    publishedAt: "2025 - 09 - 07   16:18",
    tags: ["standard", "essentially", "release"],
  },
  {
    id: "2",
    title: "Arcane is launching now",
    summary:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    content:
      "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing.\n\nOur team is now using this placeholder content to validate the news experience before final production articles are published by the backend.",
    image: imgNewsArcaneLaunching,
    author: "Admin",
    publishedAt: "2025 - 09 - 07   16:18",
    tags: ["launch", "arcane", "release"],
  },
  {
    id: "3",
    title: "Behind the scenes of the website update",
    summary:
      "A short look at the art direction, interface refresh, and news presentation improvements currently being rolled out.",
    content:
      "This preview article exists as fallback content so the news detail page can still be tested even when the backend is unavailable.\n\nIt covers the same kind of longer editorial formatting expected from real announcements: multiple paragraphs, supporting summaries, and highlighted metadata.",
    image: imgRectangle,
    author: "Arcane Team",
    publishedAt: "2025 - 09 - 10   11:00",
    tags: ["website", "design", "update"],
  },
];

function normalizeArticleField(value: string | null) {
  return value?.trim().toLowerCase() ?? "";
}

function getArticleFingerprint(article: Article) {
  return [
    normalizeArticleField(article.title),
    normalizeArticleField(article.author),
    normalizeArticleField(article.publishedAt),
    normalizeArticleField(article.summary),
  ].join("::");
}

export function dedupeArticles(articles: Article[]) {
  const seenIds = new Set<string>();
  const seenFingerprints = new Set<string>();

  return articles.filter((article) => {
    const normalizedId = normalizeArticleField(article.id);
    const fingerprint = getArticleFingerprint(article);

    if (normalizedId && seenIds.has(normalizedId)) {
      return false;
    }

    if (seenFingerprints.has(fingerprint)) {
      return false;
    }

    if (normalizedId) {
      seenIds.add(normalizedId);
    }

    seenFingerprints.add(fingerprint);
    return true;
  });
}

export function buildNewsHref(articleId: string) {
  return `/news/${articleId}`;
}

export function getArticleParagraphs(article: Article) {
  const text = [article.summary, article.content].filter(Boolean).join("\n\n");

  return text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
