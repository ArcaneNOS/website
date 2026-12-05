import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/news");

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronLeft, PenSquare } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionTitle } from "@/components/shared/section-title";
import { ArcaneLinkButton } from "@/components/ui/arcane-button";
import {
  imgIcon4,
  imgRectangle,
  imgRectangle4,
} from "@/lib/assets";
import { buildNewsHref } from "@/features/news/news";
import { formatNewsDate, getNewsPublishedTime } from "@/features/news/news-date";
import { getArticlesWithFallback } from "@/features/news/news-api";
import type { Article } from "@/features/news/types";

function NewsListCard({
  article,
  readMoreLabel,
  locale,
}: {
  article: Article;
  readMoreLabel: string;
  locale: string;
}) {
  return (
    <article
      className="group overflow-hidden rounded-[30px] border border-[rgba(120,154,235,0.22)] bg-[rgba(3,15,45,0.86)] shadow-[0_16px_42px_rgba(0,0,0,0.18)]"
      style={{ contentVisibility: "auto", containIntrinsicSize: "540px" }}
    >
      <Link href={buildNewsHref(article.id)} className="block">
        <div className="relative aspect-[16/9] overflow-hidden">
          {article.image ? (
            <Image
              src={article.image}
              alt={article.title}
              fill
              unoptimized
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 bg-[#0a1738]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#030d28] via-[rgba(3,13,40,0.2)] to-transparent" />
        </div>
      </Link>

      <div className="p-6 lg:p-8">
        <div className="flex flex-wrap items-center gap-4 text-[#dbe6fb]">
          <div className="inline-flex items-center gap-2 text-[#9cc7ff]">
            <PenSquare className="size-4" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.12em]">
              {article.author}
            </span>
          </div>
          <div className="inline-flex items-center gap-2 text-[rgba(255,255,255,0.72)]">
            <CalendarDays className="size-4 text-[#9cc7ff]" />
            <time
              dateTime={getNewsPublishedTime(article.publishedAt) ?? article.publishedAt}
              className="text-[13px] font-semibold uppercase tracking-[0.08em]"
            >
              {formatNewsDate(article.publishedAt, locale)}
            </time>
          </div>
        </div>

        <h2 className="mt-5 text-[28px] font-bold leading-tight text-white lg:text-[34px]">
          {article.title}
        </h2>

        {article.summary ? (
          <p className="mt-5 text-[15px] leading-8 text-[rgba(255,255,255,0.78)] lg:text-[16px]">
            {article.summary}
          </p>
        ) : null}

        {article.tags.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {article.tags.map((tag) => (
              <span
                key={`${article.id}-${tag}`}
                className="rounded-full border border-[rgba(144,183,255,0.2)] bg-[rgba(156,199,255,0.08)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9cc7ff]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-8 flex justify-start">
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

export default async function NewsIndexPage() {
  const [t, locale] = await Promise.all([getTranslations("news"), getLocale()]);
  const articles = await getArticlesWithFallback(50);
  const featuredArticle = articles[0] ?? null;
  const remainingArticles = featuredArticle
    ? articles.filter((article) => article.id !== featuredArticle.id)
    : articles;

  return (
    <main className="min-h-screen bg-[#001030]">
      <Navbar />

      <section className="relative overflow-hidden pt-[110px] lg:pt-[145px]">
        <div className="absolute inset-0">
          {featuredArticle?.image ? (
            <Image
              src={featuredArticle.image}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover opacity-[0.18] scale-[1.03]"
            />
          ) : null}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,18,50,0.72)_0%,rgba(5,18,50,0.92)_42%,#001030_100%)]" />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-4 pb-20 lg:px-8">
          <Link
            href="/#news"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(123,155,236,0.22)] bg-[rgba(224,231,242,0.08)] px-4 py-2 text-[13px] font-semibold text-[#d8e6ff] transition-colors hover:border-[rgba(123,155,236,0.38)] hover:bg-[rgba(224,231,242,0.14)]"
          >
            <ChevronLeft className="size-4" />
            {t("title")}
          </Link>

          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:gap-14">
            <div>
              <div className="flex items-center gap-3">
                <Image src={imgIcon4} alt="" width={14} height={14} unoptimized />
                <span className="text-[14px] font-semibold uppercase tracking-[0.22em] text-[#9cc7ff]">
                  {t("viewAll")}
                </span>
              </div>

              <h1 className="mt-6 max-w-[12ch] text-[44px] font-bold leading-[1.02] text-white sm:text-[56px] lg:text-[78px]">
                {featuredArticle ? featuredArticle.title : t("viewAll")}
              </h1>

              <div className="mt-5 h-[11px] w-[90px] overflow-hidden">
                <Image src={imgRectangle4} alt="" width={90} height={11} unoptimized />
              </div>

              {featuredArticle ? (
                <div className="mt-7 flex flex-wrap items-center gap-4 text-[#dbe6fb]">
                  <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(123,155,236,0.22)] bg-[rgba(11,25,65,0.32)] px-4 py-3">
                    <PenSquare className="size-4 text-[#9cc7ff]" />
                    <span className="text-[14px] font-semibold">{featuredArticle.author}</span>
                  </div>
                  <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(123,155,236,0.22)] bg-[rgba(11,25,65,0.32)] px-4 py-3">
                    <CalendarDays className="size-4 text-[#9cc7ff]" />
                    <time
                      dateTime={getNewsPublishedTime(featuredArticle.publishedAt) ?? featuredArticle.publishedAt}
                      className="text-[14px] font-semibold"
                    >
                      {formatNewsDate(featuredArticle.publishedAt, locale)}
                    </time>
                  </div>
                </div>
              ) : null}

              {featuredArticle?.summary ? (
                <p className="mt-6 max-w-[700px] text-[17px] leading-8 text-[rgba(255,255,255,0.8)] lg:text-[19px]">
                  {featuredArticle.summary}
                </p>
              ) : null}

              {featuredArticle?.tags.length ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {featuredArticle.tags.map((tag) => (
                    <span
                      key={`featured-${tag}`}
                      className="rounded-full border border-[rgba(144,183,255,0.24)] bg-[rgba(168,198,255,0.08)] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9cc7ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              {featuredArticle ? (
                <div className="mt-8 flex justify-start">
                  <ArcaneLinkButton
                    href={buildNewsHref(featuredArticle.id)}
                    variant="primary"
                    size="default"
                  >
                    {t("readMore")}
                  </ArcaneLinkButton>
                </div>
              ) : null}
            </div>

            {featuredArticle ? (
              <Link
                href={buildNewsHref(featuredArticle.id)}
                className="block overflow-hidden rounded-[30px] border border-[rgba(132,167,248,0.3)] bg-[rgba(255,255,255,0.05)] p-3 shadow-[0_24px_70px_rgba(1,7,25,0.34)] transition-transform duration-300 hover:scale-[1.01]"
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-[22px]">
                  {featuredArticle.image ? (
                    <Image
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 36rem, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[#0a1738]" />
                  )}
                </div>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {remainingArticles.length > 0 ? (
        <section
          className="relative overflow-hidden bg-cover bg-top bg-no-repeat py-20"
          style={{ backgroundImage: `url(${imgRectangle})` }}
        >
          <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
            <SectionTitle title={t("title")} />

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {remainingArticles.map((article) => (
                <NewsListCard
                  key={article.id}
                  article={article}
                  readMoreLabel={t("readMore")}
                  locale={locale}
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
