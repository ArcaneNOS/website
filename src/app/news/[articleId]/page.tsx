import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronLeft, PenSquare } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionTitle } from "@/components/shared/section-title";
import { ArcaneLinkButton } from "@/components/ui/arcane-button";
import {
  imgIcon4,
  imgRectangle,
  imgRectangle4,
} from "@/lib/assets";
import { getArticleContentBlocks } from "@/lib/article-content";
import { buildNewsHref } from "@/lib/news";
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  createArticleMetadata,
} from "@/lib/seo";
import { getArticleById, getArticlesWithFallback } from "@/services/news.service";
import type { Article } from "@/types/api";

type NewsArticlePageProps = {
  params: Promise<{
    articleId: string;
  }>;
};

function parsePublishedTime(value: string): string | undefined {
  const parts = value.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})(?:\D+(\d{1,2})\D+(\d{1,2}))?/);

  if (parts) {
    const [, year, month, day, hour = "0", minute = "0"] = parts;
    const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute)));

    if (!Number.isNaN(date.getTime())) {
      return date.toISOString();
    }
  }

  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? undefined : new Date(timestamp).toISOString();
}

export async function generateMetadata({ params }: NewsArticlePageProps) {
  const { articleId } = await params;
  const article = await getArticleById(articleId);

  if (!article) {
    return {
      title: "News article",
      robots: { index: false, follow: false },
    };
  }

  return createArticleMetadata({
    title: article.title,
    description: article.summary || DEFAULT_DESCRIPTION,
    path: buildNewsHref(article.id),
    image: article.image || undefined,
    author: article.author,
    tags: article.tags,
    publishedTime: parsePublishedTime(article.publishedAt),
  });
}

async function getRelatedArticles(currentArticleId: string) {
  const articles = await getArticlesWithFallback(6);

  return articles.filter((article) => article.id !== currentArticleId).slice(0, 2);
}

function RelatedArticleCard({
  article,
  readMoreLabel,
}: {
  article: Article;
  readMoreLabel: string;
}) {
  return (
    <article
      className="group overflow-hidden rounded-[28px] border border-[rgba(123,155,236,0.24)] bg-[rgba(4,16,48,0.66)] shadow-[0_16px_48px_rgba(0,0,0,0.2)]"
      style={{ contentVisibility: "auto", containIntrinsicSize: "440px" }}
    >
      <Link href={buildNewsHref(article.id)} className="block">
        <div className="relative aspect-[16/9] overflow-hidden">
          {article.image ? (
            <Image
              src={article.image}
              alt={article.title}
              fill
              unoptimized
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 bg-[#09122d]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#040f2a] via-[rgba(4,15,42,0.22)] to-transparent" />
        </div>
      </Link>

      <div className="p-6">
        <div className="flex items-center gap-2 text-[#9cc7ff]">
          <Image src={imgIcon4} alt="" width={12} height={12} unoptimized className="shrink-0" />
          <span className="text-[13px] font-semibold tracking-[0.08em] uppercase">
            {article.publishedAt}
          </span>
        </div>

        <h2 className="mt-4 text-[24px] font-bold leading-tight text-white">
          {article.title}
        </h2>

        {article.summary ? (
          <p className="mt-4 text-[15px] leading-7 text-[rgba(255,255,255,0.78)]">
            {article.summary}
          </p>
        ) : null}

        <div className="mt-6 flex justify-start">
          <ArcaneLinkButton
            href={buildNewsHref(article.id)}
            variant="primary"
            size="sm"
          >
            {readMoreLabel}
          </ArcaneLinkButton>
        </div>
      </div>
    </article>
  );
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { articleId } = await params;
  const t = await getTranslations("news");
  const article = await getArticleById(articleId);

  if (!article) {
    notFound();
  }

  const relatedArticles = await getRelatedArticles(article.id);
  const contentBlocks = getArticleContentBlocks(article);
  const publishedTime = parsePublishedTime(article.publishedAt);
  const articleUrl = absoluteUrl(buildNewsHref(article.id));
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.summary || DEFAULT_DESCRIPTION,
    mainEntityOfPage: articleUrl,
    url: articleUrl,
    image: article.image ? [absoluteUrl(article.image)] : undefined,
    datePublished: publishedTime,
    dateModified: publishedTime,
    keywords: article.tags.join(", "),
    author: {
      "@type": "Organization",
      name: article.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/assets/main-logo.webp"),
      },
    },
  };

  return (
    <main className="min-h-screen bg-[#001030]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData).replace(/</g, "\\u003c") }}
      />
      <Navbar />

      <section className="relative overflow-hidden pt-[108px] lg:pt-[140px]">
        <div className="absolute inset-0">
          {article.image ? (
            <Image
              src={article.image}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover opacity-[0.18] scale-[1.03]"
            />
          ) : null}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,15,42,0.72)_0%,rgba(4,15,42,0.9)_42%,#001030_100%)]" />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-4 pb-20 lg:px-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(123,155,236,0.22)] bg-[rgba(224,231,242,0.08)] px-4 py-2 text-[13px] font-semibold text-[#d8e6ff] transition-colors hover:border-[rgba(123,155,236,0.38)] hover:bg-[rgba(224,231,242,0.14)]"
          >
            <ChevronLeft className="size-4" />
            {t("viewAll")}
          </Link>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:gap-14">
            <div>
              {article.tags.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[rgba(144,183,255,0.24)] bg-[rgba(168,198,255,0.08)] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9cc7ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              <h1 className="mt-6 max-w-[14ch] text-[42px] font-bold leading-[1.02] text-white sm:text-[54px] lg:text-[72px]">
                {article.title}
              </h1>

              {article.summary ? (
                <p className="mt-6 max-w-[680px] text-[17px] leading-8 text-[rgba(255,255,255,0.82)] lg:text-[19px]">
                  {article.summary}
                </p>
              ) : null}

              <div className="mt-8 flex flex-wrap items-center gap-6 text-[#dbe6fb]">
                <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(123,155,236,0.22)] bg-[rgba(11,25,65,0.32)] px-4 py-3">
                  <PenSquare className="size-4 text-[#9cc7ff]" />
                  <span className="text-[14px] font-semibold">{article.author}</span>
                </div>
                <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(123,155,236,0.22)] bg-[rgba(11,25,65,0.32)] px-4 py-3">
                  <CalendarDays className="size-4 text-[#9cc7ff]" />
                  <span className="text-[14px] font-semibold">{article.publishedAt}</span>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[30px] border border-[rgba(132,167,248,0.3)] bg-[rgba(255,255,255,0.05)] p-3 shadow-[0_30px_90px_rgba(1,7,25,0.42)]">
              <div className="relative aspect-[16/11] overflow-hidden rounded-[22px]">
                {article.image ? (
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[#0a1738]" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-cover bg-top bg-no-repeat py-20"
        style={{ backgroundImage: `url(${imgRectangle})` }}
      >
        <div className="mx-auto max-w-[1160px] px-4 lg:px-8">
          <div className="overflow-hidden rounded-[34px] border border-[rgba(123,155,236,0.18)] bg-[linear-gradient(180deg,rgba(255,255,255,0.94)_0%,rgba(239,244,255,0.92)_100%)] p-7 shadow-[0_26px_90px_rgba(0,0,0,0.25)] sm:p-10 lg:p-14">
            <div className="flex items-center gap-3">
              <Image src={imgIcon4} alt="" width={14} height={14} unoptimized />
              <span className="text-[14px] font-semibold uppercase tracking-[0.22em] text-[#6c7fb2]">
                {t("title")}
              </span>
            </div>

            <div className="mt-4 h-[11px] w-[90px] overflow-hidden">
              <Image src={imgRectangle4} alt="" width={90} height={11} unoptimized />
            </div>

            <div className="mx-auto mt-10 max-w-[820px] space-y-7">
              {contentBlocks.map((block, index) =>
                block.type === "heading" ? (
                  <h2
                    key={`${article.id}-${index}`}
                    className="mt-11 border-l-4 border-[#6ea8ff] pl-4 text-[24px] font-bold leading-tight text-[#071d55] first:mt-0 sm:text-[28px]"
                  >
                    {block.text}
                  </h2>
                ) : (
                  <p
                    key={`${article.id}-${index}`}
                    className="text-[16px] leading-8 text-[#24345f] sm:text-[17px] sm:leading-9"
                  >
                    {block.text}
                  </p>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {relatedArticles.length > 0 ? (
        <section className="pb-24 pt-8">
          <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
            <SectionTitle title={t("title")} />

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {relatedArticles.map((relatedArticle) => (
                <RelatedArticleCard
                  key={relatedArticle.id}
                  article={relatedArticle}
                  readMoreLabel={t("readMore")}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Footer />
    </main>
  );
}
