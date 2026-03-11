import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SectionTitle } from "@/components/shared/section-title";
import { ArcaneButton } from "@/components/ui/arcane-button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import {
  imgIcon4,
  imgRectangle4,
  imgLayer1,
  imgImage,
  imgRectangle5,
} from "@/lib/assets";
import { getArticles } from "@/services/news.service";
import type { Article } from "@/types/api";

const fallbackArticles: Article[] = [
  {
    id: "1",
    title: "News from YaY !",
    summary:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    content:
      "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing",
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
      "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing",
    image: imgRectangle5,
    author: "Admin",
    publishedAt: "2025 - 09 - 07   16:18",
    tags: ["standard", "essentially", "release"],
  },
];

function highlightKeywords(text: string, keywords: string[]) {
  const parts: { text: string; highlighted: boolean }[] = [];
  let remaining = text;

  while (remaining.length > 0) {
    let earliestIndex = remaining.length;
    let foundKeyword = "";

    for (const kw of keywords) {
      const idx = remaining.toLowerCase().indexOf(kw.toLowerCase());
      if (idx !== -1 && idx < earliestIndex) {
        earliestIndex = idx;
        foundKeyword = kw;
      }
    }

    if (foundKeyword && earliestIndex < remaining.length) {
      if (earliestIndex > 0) {
        parts.push({ text: remaining.slice(0, earliestIndex), highlighted: false });
      }
      parts.push({
        text: remaining.slice(earliestIndex, earliestIndex + foundKeyword.length),
        highlighted: true,
      });
      remaining = remaining.slice(earliestIndex + foundKeyword.length);
    } else {
      parts.push({ text: remaining, highlighted: false });
      break;
    }
  }

  return parts;
}

function NewsArticle({
  article,
  reversed = false,
  readMoreLabel,
}: {
  article: Article;
  reversed?: boolean;
  readMoreLabel: string;
}) {
  const fullText = `${article.summary ?? ""} \n\n${article.content ?? ""}`;
  const parts = highlightKeywords(fullText, article.tags);

  return (
    <Card className="relative w-full max-w-[1277px] mx-auto px-4 lg:px-0 bg-transparent border-none ring-0 shadow-none rounded-none p-0 gap-0">
      {/* Decorative borders — thin accent lines on the left edge */}
      <div className="hidden lg:block absolute left-0 top-0 z-10 pointer-events-none">
        <div className="bg-[#6bbcf3] w-[4px] h-[60px] rounded-full" />
      </div>
      <div className="hidden lg:block absolute left-0 top-[60px] z-10 pointer-events-none">
        <div className="bg-gradient-to-b from-[#6bbcf3] to-[rgba(62,109,141,0)] w-[3px] h-[200px]" />
      </div>

      {/* Article content row */}
      <div className={`flex flex-col lg:flex-row items-start ${reversed ? "lg:flex-row-reverse" : ""}`}>
        {/* Image */}
        <div className="w-full lg:w-[562px] h-[200px] sm:h-[260px] lg:h-[317px] relative shrink-0 overflow-hidden">
          {article.image ? (
            <Image
              src={article.image}
              alt={article.title}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-[#0a1a3a] flex items-center justify-center">
              <span className="text-[#a4b4cb] text-sm">No image</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-3 px-4 sm:px-6 lg:px-[60px] py-4 lg:py-2 justify-center min-w-0 overflow-hidden">
          <CardHeader className="p-0 gap-0">
            {/* Title */}
            <div className="flex items-center gap-2">
              <Image src={imgIcon4} alt="" width={14} height={14} unoptimized className="shrink-0" />
              <h3
                className="font-semibold text-[22px] sm:text-[26px] lg:text-[32px] text-white whitespace-normal lg:whitespace-nowrap leading-tight"
                      >
                {article.title}
              </h3>
            </div>

            {/* Date */}
            <p
              className="font-semibold text-[15px] text-[#a4b4cb] mt-3"
                  >
              {article.publishedAt}
            </p>
          </CardHeader>

          {/* Separator */}
          <div className="w-[90px] h-[11px] overflow-hidden">
            <Image src={imgRectangle4} alt="" width={90} height={11} unoptimized />
          </div>

          <CardContent className="p-0">
            {/* Text */}
            <div
              className="font-semibold text-[14px] text-white leading-[1.6] break-words"
                  >
              {parts.map((part, i) =>
                part.highlighted ? (
                  <span key={i} className="text-[#9cc7ff]">
                    {part.text}
                  </span>
                ) : (
                  <span key={i}>{part.text}</span>
                ),
              )}
            </div>
          </CardContent>

          {/* Bottom: Info + Read More */}
          <CardFooter className="p-0 border-none bg-transparent gap-4 mt-1 flex-wrap lg:flex-nowrap">
            <div className="flex items-center min-w-0">
              <div className="w-[20px] h-[20px] overflow-hidden relative mr-[6px] shrink-0">
                <Image src={imgLayer1} alt="" fill unoptimized />
              </div>
              <p
                className="font-bold text-[14px] text-[#9cc7ff] truncate lg:whitespace-nowrap"
                      >
                Lorem ipsum , consectetur adipiscing elit.
              </p>
            </div>
            <ArcaneButton variant="primary" size="sm" className="shrink-0 ml-auto">
              {readMoreLabel}
            </ArcaneButton>
          </CardFooter>
        </div>
      </div>
    </Card>
  );
}

export async function NewsSection() {
  const t = await getTranslations("news");

  let articles: Article[];
  try {
    const data = await getArticles(2);
    articles = data.articles;
  } catch {
    articles = fallbackArticles;
  }

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Title */}
      <div className="mb-16">
        <SectionTitle title={t("title")} />
      </div>

      {/* Articles */}
      <div className="flex flex-col gap-10 lg:gap-16">
        {articles.map((article, index) => (
          <NewsArticle
            key={article.id}
            article={article}
            reversed={index % 2 !== 0}
            readMoreLabel={t("readMore")}
          />
        ))}
      </div>

      {/* View All News Button */}
      <div className="flex justify-center mt-16">
        <ArcaneButton variant="accent" size="xl">
          {t("viewAll")}
        </ArcaneButton>
      </div>
    </section>
  );
}
