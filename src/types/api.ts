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

export interface LeaderboardEntry {
  rank: number;
  characterName: string;
  level: number;
  heroLevel: number;
  class: string;
  value: number;
  displayValue: string;
  secondaryDisplayValue?: string | null;
  raidType?: string | null;
  clearTimeSeconds?: number | null;
  completedAtUtc?: string | null;
  memberNames: string[];
}

export interface LeaderboardSection {
  id: string;
  title: string;
  metricLabel: string;
  entries: LeaderboardEntry[];
}

export interface LeaderboardOverviewResponse {
  sections: LeaderboardSection[];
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
  twoFactorEnabled: boolean;
  referralCode?: string | null;
  referredByAccountId?: number | null;
  referrerAccountName?: string | null;
  referredAtUtc?: string | null;
  referralRewardsBlocked?: boolean;
  referralRewardsBlockedReason?: string | null;
  referralRewardsCheckedAtUtc?: string | null;
  characters: Character[];
}

export interface Character {
  id: number;
  accountId: number;
  accountName: string;
  isLinkedAccount: boolean;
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
  requiresTwoFactor?: boolean;
}

export interface ReferralMissionProgress {
  id: string;
  title: string;
  description: string;
  rewardLabel: string;
  referrerRewardLabel: string;
  progress: number;
  target: number;
  progressLabel: string;
  targetLabel: string;
  completed: boolean;
  blocked: boolean;
}

export interface ReferralAccountProgress {
  accountId: number;
  accountName: string;
  referredAtUtc?: string | null;
  rewardsBlocked: boolean;
  rewardsBlockedReason?: string | null;
  bestCharacterName?: string | null;
  bestLevel: number;
  bestHeroLevel: number;
  totalMonstersKilled: number;
  totalRaidsWon: number;
  totalInstantBattleWon: number;
  totalTimeOnlineSeconds: number;
  completedMissions: number;
  totalMissions: number;
  missions: ReferralMissionProgress[];
}

export interface ReferralOverviewResponse {
  success: boolean;
  error?: string | null;
  referralCode?: string | null;
  totalReferred: number;
  eligibleReferred: number;
  blockedReferred: number;
  completedMissions: number;
  totalMissions: number;
  referrals: ReferralAccountProgress[];
}

export interface LoginRequest {
  username: string;
  password: string;
  captchaToken?: string;
  rememberMe?: boolean;
  twoFactorCode?: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  captchaToken?: string;
  referralCode?: string;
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

export interface TwoFactorStatusResponse {
  success: boolean;
  enabled: boolean;
  error?: string;
}

export interface TwoFactorSetupResponse {
  success: boolean;
  secret?: string;
  provisioningUri?: string;
  error?: string;
}

// Wheel
export type WheelPrizeType = "Coins" | "Gold" | "Item" | "Jackpot";

export interface WheelPrize {
  id: number;
  prizeType: WheelPrizeType;
  amount: number;
  itemVNum?: number;
  chance: number;
  name?: string;
  icon?: string;
}

export interface WheelSlice {
  index: number;
  isJackpot: boolean;
  prize: WheelPrize;
}

export interface WheelConfigResponse {
  prizes: WheelPrize[];
  slices?: WheelSlice[];
  spinCost: number;
  userSpinsRemaining: number;
  freeSpinAvailable: boolean;
  maxDailySpins: number;
  pityCount: number;
  pityThreshold: number;
}

export interface WonPrize {
  id: number;
  prizeType: WheelPrizeType;
  amount: number;
  itemVNum?: number;
  name?: string;
  icon?: string;
}

export interface SpinResponse {
  success: boolean;
  prize?: WonPrize;
  slices: WheelSlice[];
  landingSliceIndex: number;
  isJackpot: boolean;
  newBalance: number;
  spinsRemaining: number;
  pityCount: number;
  error?: string;
}

// Shop / Buy Coins
export type CheckoutProvider = "stripe" | "paypal";

export interface CoinPackage {
  id: number;
  baseCoins?: number;
  bonusCoins?: number;
  coins: number;
  priceCents: number;
}

export interface ShopPackagesResponse {
  packages: CoinPackage[];
}

export interface CheckoutItem {
  packageId: number;
  quantity: number;
}

export interface CheckoutResponse {
  success: boolean;
  provider?: CheckoutProvider;
  sessionId?: string;
  url?: string;
  error?: string;
}

// Invoices (coin purchase history)
export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPriceCents: number;
  totalPriceCents: number;
  coins: number;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  createdAt: string;
  provider: string;
  currency: string;
  totalCents: number;
  totalCoins: number;
  items: InvoiceLineItem[];
}

export interface InvoicesResponse {
  success: boolean;
  invoices: Invoice[];
  total: number;
  page: number;
  totalPages: number;
  error?: string;
}

// Shop Categories
export interface ShopCategory {
  id: number;
  slug: string;
  name: string;
  icon: string | null;
}

export interface ShopCategoriesResponse {
  categories: ShopCategory[];
}

// Shop Items
export interface ShopItem {
  id: number;
  vnum: number;
  price: number;
  categoryId: number;
  quantity: number;
  sortOrder: number;
  isFeatured: boolean;
  discountPercent: number | null;
  name?: string | null;
  description?: string | null;
  iconId?: number | null;
  iconUrl?: string | null;
}

export interface ShopItemsResponse {
  items: ShopItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Item Info (translated name/description/icon)
export interface ItemInfo {
  vnum: number;
  name: string;
  description: string | null;
  iconId: number;
}

export interface ItemInfoResponse {
  success: boolean;
  error: string | null;
  item: ItemInfo | null;
}

// Purchase
export interface PurchaseResponse {
  success: boolean;
  error: string | null;
  itemName: string | null;
  quantity: number;
  totalCost: number;
  newBalance: number;
}

// Daily rewards
export type DailyRewardTier = "daily" | "weekly" | "monthly";
export type DailyRewardState = "claimed" | "available" | "locked";

export type DailyRewardKey =
  | "rewardArcaneCoins"
  | "rewardMysteryFeathers"
  | "rewardUpgradeScrolls"
  | "rewardRaidSupplies"
  | "rewardPetTreats"
  | "rewardCostumeDyes"
  | "rewardRuneFragments"
  | "rewardJackpotBundle";

export interface DailyRewardEntry {
  day: number;
  tier: DailyRewardTier;
  rewardKey: DailyRewardKey;
  rewardName?: string | null;
  claimed: boolean;
  claimable: boolean;
  claimedAt?: string | null;
}

export interface DailyRewardsStatusResponse {
  success?: boolean;
  characterId?: number;
  currentDay: number;
  streak: number;
  claimedDays: number[];
  canClaim: boolean;
  nextClaimAt?: string | null;
  rewards: DailyRewardEntry[];
  error?: string;
}

export interface DailyRewardWonReward {
  prizeId: number;
  tier: DailyRewardTier;
  itemVNum: number;
  amount: number;
  name: string;
  icon?: string | null;
}

export interface DailyRewardClaimResponse {
  success: boolean;
  reward?: DailyRewardEntry | null;
  wonReward?: DailyRewardWonReward | null;
  status?: DailyRewardsStatusResponse | null;
  error?: string;
}
