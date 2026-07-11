import type { MetadataRoute } from "next";
import { buildNewsHref } from "@/lib/news";
import { absoluteUrl, SEO_PAGES } from "@/lib/seo";
import { getArticlesWithFallback } from "@/services/news.service";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = Object.entries(SEO_PAGES).map(([path, page]) => ({
    url: absoluteUrl(path),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const articles = await getArticlesWithFallback(100);
  const newsPages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(buildNewsHref(article.id)),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...newsPages];
}
