export interface Article {
  id: string;
  title: string;
  summary: string | null;
  content: string | null;
  image: string | null;
  author: string;
  publishedAt: string;
  tags: string[];
}

export interface NewsResponse {
  articles: Article[];
}
