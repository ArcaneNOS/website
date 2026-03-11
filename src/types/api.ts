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

// Ranking
export interface RankingEntry {
  rank: number;
  characterName: string;
  level: number;
  class: string;
  reputation: number;
  familyName: string | null;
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

// Backend pagination shape (for mapping)
export interface BackendPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Auth
export interface User {
  accountId: number;
  accountName: string;
  email: string | null;
  authority: string;
  coins: number;
  characters: Character[];
}

export interface Character {
  id: number;
  name: string;
  level: number;
  class: string;
  gender: string | null;
  heroLevel: number;
  reputation: number;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user: User | null;
  error: string | null;
}

export interface LoginRequest {
  username: string;
  password: string;
  captchaToken?: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  captchaToken?: string;
}

// User settings
export interface ChangeEmailResponse {
  success: boolean;
  email?: string;
  error?: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  error?: string;
}
