export type ArticleContentBlock = {
  type: "heading" | "paragraph";
  text: string;
};

type ArticleContentInput = {
  summary?: string | null;
  content?: string | null;
};

function isSectionHeading(text: string) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    text.length <= 80 &&
    words.length >= 2 &&
    words.length <= 8 &&
    !/[.!?;:]/.test(text)
  );
}

export function getArticleContentBlocks(article: ArticleContentInput): ArticleContentBlock[] {
  const text = article.content ?? article.summary ?? "";

  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => ({
      type: isSectionHeading(block) ? "heading" : "paragraph",
      text: block,
    }));
}
