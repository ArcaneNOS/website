import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";

test("root SEO defines the site entity without forcing every route to the homepage canonical", async () => {
  const layout = await readFile(new URL("../../src/app/layout.tsx", import.meta.url), "utf8");
  const seo = await readFile(new URL("../../src/lib/seo.ts", import.meta.url), "utf8");

  assert.match(seo, /DEFAULT_TITLE = "Arcane - NosTale Private Server"/);
  assert.match(seo, /DEFAULT_DESCRIPTION =/);
  assert.match(layout, /metadataBase: new URL\(SITE_URL\)/);
  assert.doesNotMatch(layout, /alternates:\s*\{\s*canonical: "\/"/);
  assert.match(layout, /"@type": "Organization"/);
  assert.match(layout, /"@type": "WebSite"/);
  assert.match(layout, /"@type": "VideoGame"/);
  assert.match(layout, /summary_large_image/);
  assert.match(layout, /max-image-preview/);
  assert.match(layout, /manifest: "\/manifest\.webmanifest"/);
});

test("every registered public route owns canonical and social metadata", async () => {
  const seo = await readFile(new URL("../../src/lib/seo.ts", import.meta.url), "utf8");
  const routes = [...seo.matchAll(/^  "(\/[^"\n]*)": \{$/gm)].map((match) => match[1]);

  assert.ok(routes.length >= 30, `expected a complete public SEO registry, found ${routes.length}`);
  assert.equal(new Set(routes).size, routes.length);
  assert.match(seo, /alternates: \{ canonical \}/);
  assert.match(seo, /type: "article"/);
  assert.match(seo, /images: \[\{ url: imageUrl/);

  for (const route of routes) {
    const pagePath = route === "/" ? "/page.tsx" : `${route}/page.tsx`;
    const pageUrl = ["../../src/app", "../../src/app/(wiki)"]
      .map((root) => new URL(root + pagePath, import.meta.url))
      .find((candidate) => existsSync(candidate));
    assert.ok(pageUrl, `Missing page for ${route}`);
    const page = await readFile(pageUrl, "utf8");
    assert.match(page, new RegExp(`getPageMetadata\\(\"${route.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\"\\)`));
  }
});

test("robots and sitemap expose public content while excluding private and API routes", async () => {
  const robots = await readFile(new URL("../../src/app/robots.ts", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../../src/app/sitemap.ts", import.meta.url), "utf8");
  const nextConfig = await readFile(new URL("../../next.config.ts", import.meta.url), "utf8");

  assert.match(robots, /"\/api\/"/);
  assert.match(robots, /"\/account-settings"/);
  assert.match(robots, /"\/shop\$"/);
  assert.match(robots, /"\/shop\/"/);
  assert.doesNotMatch(robots, /"\/shop",/);
  assert.match(robots, /sitemap: `\$\{SITE_URL\}\/sitemap\.xml`/);
  assert.match(sitemap, /Object\.entries\(SEO_PAGES\)/);
  assert.match(sitemap, /getArticlesWithFallback\(100\)/);
  assert.match(sitemap, /buildNewsHref\(article\.id\)/);
  assert.match(nextConfig, /source: "\/api\/:path\*"/);
  assert.match(nextConfig, /X-Robots-Tag/);
});

test("account, purchase, reward, and result pages are noindex", async () => {
  const seo = await readFile(new URL("../../src/lib/seo.ts", import.meta.url), "utf8");
  const privateFiles = [
    "../../src/app/(auth)/layout.tsx",
    "../../src/app/(protected)/layout.tsx",
    "../../src/app/daily-rewards/page.tsx",
    "../../src/app/shop/cancel/page.tsx",
    "../../src/app/shop/success/page.tsx",
  ];

  assert.match(seo, /NO_INDEX_METADATA/);
  assert.match(seo, /index: false/);
  assert.match(seo, /follow: false/);

  for (const file of privateFiles) {
    const source = await readFile(new URL(file, import.meta.url), "utf8");
    assert.match(source, /metadata = NO_INDEX_METADATA/);
  }
});

test("news articles publish article metadata and NewsArticle structured data", async () => {
  const article = await readFile(new URL("../../src/app/news/[articleId]/page.tsx", import.meta.url), "utf8");

  assert.match(article, /export async function generateMetadata/);
  assert.match(article, /createArticleMetadata/);
  assert.match(article, /"@type": "NewsArticle"/);
  assert.match(article, /datePublished: publishedTime/);
  assert.match(article, /mainEntityOfPage: articleUrl/);
});

test("wiki guides expose structured breadcrumbs without visible breadcrumb UI", async () => {
  const shell = await readFile(new URL("../../src/features/wiki/components/wiki-page-shell.tsx", import.meta.url), "utf8");

  assert.match(shell, /"@type": "BreadcrumbList"/);
  assert.match(shell, /itemListElement: breadcrumbItems\.map/);
  assert.match(shell, /activeGuideHref !== "\/wiki"/);
});
