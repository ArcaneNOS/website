import {
  imgImage,
  imgNewsArcaneLaunching,
  imgRectangle,
} from "@/lib/assets";
import type { Article } from "@/types/api";

export const fallbackArticles: Article[] = [
  {
    id: "1",
    title: "Arcane is open",
    summary:
      "The server is online. Download the launcher, create your account, and start your first character.",
    content:
      "Arcane is built around a faster early game, clearer progression, and daily systems that give you a reason to keep playing.\n\nStart with the launcher, check the wiki when you need drop or quest details, and follow news posts for patch notes and event updates.",
    image: imgImage,
    author: "Arcane Team",
    publishedAt: "2026 - 06 - 22   12:00",
    tags: ["launch", "download", "progression"],
  },
  {
    id: "2",
    title: "Progression without the old walls",
    summary:
      "Early specialist progression has been tuned so players spend less time stuck on gold walls and more time playing.",
    content:
      "SP3 and SP4 costs were reduced, quest drop descriptions are being cleaned up, and shop packs are being adjusted around useful quantities.\n\nThe goal is simple: progression should be readable, farmable, and fair for new players joining after launch.",
    image: imgNewsArcaneLaunching,
    author: "Arcane Team",
    publishedAt: "2026 - 06 - 22   12:00",
    tags: ["specialist", "quest", "shop"],
  },
  {
    id: "3",
    title: "Daily goals and live systems",
    summary:
      "Rewards, wheel spins, arena ranks, raids, and server status are connected directly to the website.",
    content:
      "The website is not only a download page. It exposes live account features, shop purchases, rewards, rankings, wiki pages, and news.\n\nThose systems are meant to make the server easier to understand before players commit time to it.",
    image: imgRectangle,
    author: "Arcane Team",
    publishedAt: "2026 - 06 - 22   12:00",
    tags: ["rewards", "ranking", "wiki"],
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
