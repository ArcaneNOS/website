import type { Character } from "@/features/characters/types";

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

export interface AuthResponse {
  success: boolean;
  token?: string;
  user: User | null;
  error: string | null;
  requiresTwoFactor?: boolean;
}
