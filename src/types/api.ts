// Server Status
export interface Server {
  name: string;
  status: "online" | "offline";
}

export interface StatusResponse {
  servers: Server[];
}

// News
export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  author: string;
  publishedAt: string;
  tags: string[];
}

export interface NewsResponse {
  articles: Article[];
}

// Ranking
export interface RankingEntry {
  rank: number;
  characterName: string;
  level: number;
  class: string;
  reputation: number;
  familyName: string;
  heroLevel: number;
}

export interface RankingPagination {
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
}

export interface RankingResponse {
  rankings: RankingEntry[];
  pagination: RankingPagination;
}

// Auth
export interface User {
  accountId: number;
  accountName: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  token: string | null;
  user: User | null;
  error: string | null;
}
